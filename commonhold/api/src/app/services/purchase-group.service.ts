import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseGroup } from '../models/purchase-group.entity';

export interface CreatePurchaseGroupDto {
  projectId: string;
  brokerId: string;
  name?: string;
  minParticipants: number;
  terms?: string;
  deadline?: Date;
}

@Injectable()
export class PurchaseGroupService {
  constructor(
    @InjectRepository(PurchaseGroup)
    private readonly groupRepository: Repository<PurchaseGroup>
  ) {}

  findAll(): Promise<PurchaseGroup[]> {
    return this.groupRepository.find({
      relations: ['project', 'broker', 'memberships', 'memberships.buyer'],
      order: { createdAt: 'DESC' }
    });
  }

  findOne(id: string): Promise<PurchaseGroup> {
    return this.groupRepository.findOne({
      where: { id },
      relations: ['project', 'broker', 'memberships', 'memberships.buyer', 'memberships.approvedBy']
    });
  }

  async findByProject(projectId: string): Promise<PurchaseGroup[]> {
    return this.groupRepository.find({
      where: { project: { id: projectId } },
      relations: ['broker', 'memberships'],
      order: { createdAt: 'DESC' }
    });
  }

  async findByBroker(brokerId: string): Promise<PurchaseGroup[]> {
    return this.groupRepository.find({
      where: { broker: { id: brokerId } },
      relations: ['project', 'memberships', 'memberships.buyer'],
      order: { createdAt: 'DESC' }
    });
  }

  async create(createDto: CreatePurchaseGroupDto): Promise<PurchaseGroup> {
    const group = this.groupRepository.create({
      project: { id: createDto.projectId },
      broker: { id: createDto.brokerId },
      name: createDto.name || 'Untitled Group',
      minParticipants: createDto.minParticipants,
      terms: createDto.terms,
      deadline: createDto.deadline,
      status: 'active'
    });

    return this.groupRepository.save(group);
  }

  async update(id: string, updates: Partial<PurchaseGroup>): Promise<PurchaseGroup> {
    const group = await this.findOne(id);
    if (!group) {
      throw new NotFoundException('Purchase group not found');
    }

    Object.assign(group, updates);
    return this.groupRepository.save(group);
  }

  async delete(id: string): Promise<void> {
    const result = await this.groupRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Purchase group not found');
    }
  }
}
