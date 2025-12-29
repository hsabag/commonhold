import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { GroupMembership, MembershipStatus } from '../models/group-membership.entity';
import { PurchaseGroup } from '../models/purchase-group.entity';
import { User } from '../models/user.entity';

export interface CreateMembershipDto {
  groupId: string;
  buyerId: string;
  applicationMessage?: string;
}

export interface UpdateMembershipDto {
  status: MembershipStatus;
  rejectionReason?: string;
}

@Injectable()
export class GroupMembershipService {
  constructor(
    @InjectRepository(GroupMembership)
    private readonly membershipRepository: Repository<GroupMembership>,
    @InjectRepository(PurchaseGroup)
    private readonly groupRepository: Repository<PurchaseGroup>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>
  ) {}

  async findByGroup(groupId: string): Promise<GroupMembership[]> {
    return this.membershipRepository.find({
      where: { group: { id: groupId } },
      relations: ['buyer', 'approvedBy'],
      order: { appliedAt: 'DESC' }
    });
  }

  async findByBuyer(buyerId: string): Promise<GroupMembership[]> {
    return this.membershipRepository.find({
      where: { buyer: { id: buyerId } },
      relations: ['group', 'group.project', 'approvedBy'],
      order: { appliedAt: 'DESC' }
    });
  }

  async findPendingByBroker(brokerId: string): Promise<GroupMembership[]> {
    return this.membershipRepository
      .createQueryBuilder('membership')
      .leftJoinAndSelect('membership.group', 'group')
      .leftJoinAndSelect('membership.buyer', 'buyer')
      .leftJoinAndSelect('group.project', 'project')
      .where('group.brokerId = :brokerId', { brokerId })
      .andWhere('membership.status = :status', { status: MembershipStatus.PENDING })
      .orderBy('membership.appliedAt', 'DESC')
      .getMany();
  }

  async apply(createMembershipDto: CreateMembershipDto): Promise<GroupMembership> {
    const { groupId, buyerId, applicationMessage } = createMembershipDto;

    // Check if group exists
    const group = await this.groupRepository.findOne({ where: { id: groupId } });
    if (!group) {
      throw new NotFoundException('Purchase group not found');
    }

    // Check if buyer exists
    const buyer = await this.userRepository.findOne({ where: { id: buyerId } });
    if (!buyer) {
      throw new NotFoundException('Buyer not found');
    }

    // Check if buyer already applied to this group
    const existingMembership = await this.membershipRepository.findOne({
      where: { 
        group: { id: groupId },
        buyer: { id: buyerId }
      }
    });

    if (existingMembership) {
      throw new BadRequestException('You have already applied to this purchase group');
    }

    const membership = this.membershipRepository.create({
      group,
      buyer,
      applicationMessage,
      status: MembershipStatus.PENDING
    });

    return this.membershipRepository.save(membership);
  }

  async updateStatus(
    membershipId: string, 
    brokerId: string, 
    updateDto: UpdateMembershipDto
  ): Promise<GroupMembership> {
    const membership = await this.membershipRepository.findOne({
      where: { id: membershipId },
      relations: ['group', 'group.broker', 'buyer', 'approvedBy']
    });

    if (!membership) {
      throw new NotFoundException('Membership application not found');
    }

    // Check if the broker has permission to update this membership
    if (membership.group.broker.id !== brokerId) {
      throw new BadRequestException('You do not have permission to update this membership');
    }

    const broker = await this.userRepository.findOne({ where: { id: brokerId } });
    
    membership.status = updateDto.status;
    membership.rejectionReason = updateDto.rejectionReason;
    
    if (updateDto.status === MembershipStatus.APPROVED) {
      membership.approvedAt = new Date();
      membership.approvedBy = broker;
    }

    return this.membershipRepository.save(membership);
  }

  async withdraw(membershipId: string, buyerId: string): Promise<GroupMembership> {
    const membership = await this.membershipRepository.findOne({
      where: { 
        id: membershipId,
        buyer: { id: buyerId }
      },
      relations: ['buyer']
    });

    if (!membership) {
      throw new NotFoundException('Membership application not found');
    }

    if (membership.status === MembershipStatus.APPROVED) {
      throw new BadRequestException('Cannot withdraw from an approved membership');
    }

    membership.status = MembershipStatus.WITHDRAWN;
    return this.membershipRepository.save(membership);
  }

  async getGroupStats(groupId: string) {
    const memberships = await this.findByGroup(groupId);
    
    return {
      total: memberships.length,
      pending: memberships.filter(m => m.status === MembershipStatus.PENDING).length,
      approved: memberships.filter(m => m.status === MembershipStatus.APPROVED).length,
      rejected: memberships.filter(m => m.status === MembershipStatus.REJECTED).length,
      withdrawn: memberships.filter(m => m.status === MembershipStatus.WITHDRAWN).length
    };
  }
}