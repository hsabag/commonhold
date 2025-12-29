import { Controller, Get, Post, Put, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { GroupMembershipService, CreateMembershipDto, UpdateMembershipDto } from '../services/group-membership.service';
import { GroupMembership } from '../models/group-membership.entity';

@ApiTags('group-memberships')
@Controller('group-memberships')
export class GroupMembershipController {
  constructor(private readonly membershipService: GroupMembershipService) {}

    @Get()
  @ApiOperation({ summary: 'Get group memberships with optional filtering' })
  @ApiResponse({ status: 200, description: 'Group memberships retrieved successfully' })
  findMemberships(
    @Query('groupId') groupId?: string,
    @Query('buyerId') buyerId?: string,
    @Query('brokerId') brokerId?: string
  ): Promise<GroupMembership[]> {
    if (groupId) {
      return this.membershipService.findByGroup(groupId);
    }
    if (buyerId) {
      return this.membershipService.findByBuyer(buyerId);
    }
    if (brokerId) {
      return this.membershipService.findPendingByBroker(brokerId);
    }
    // Return empty array if no filter specified - we don't want to return ALL memberships without filter
    return Promise.resolve([]);
  }

  @Get('by-buyer/:buyerId')
  @ApiOperation({ summary: 'Get all memberships for a specific buyer' })
  @ApiParam({ name: 'buyerId', description: 'Buyer User ID' })
  @ApiResponse({ status: 200, description: 'Memberships retrieved successfully' })
  async getMembershipsByBuyer(@Param('buyerId') buyerId: string): Promise<GroupMembership[]> {
    return this.membershipService.findByBuyer(buyerId);
  }

  @Get('pending')
  @ApiOperation({ summary: 'Get pending memberships for a broker' })
  @ApiResponse({ status: 200, description: 'Pending memberships retrieved successfully' })
  async getPendingMemberships(@Query('brokerId') brokerId: string): Promise<GroupMembership[]> {
    return this.membershipService.findPendingByBroker(brokerId);
  }

  @Get('group-stats/:groupId')
  @ApiOperation({ summary: 'Get membership statistics for a group' })
  @ApiParam({ name: 'groupId', description: 'Purchase Group ID' })
  @ApiResponse({ status: 200, description: 'Group statistics retrieved successfully' })
  async getGroupStats(@Param('groupId') groupId: string) {
    return this.membershipService.getGroupStats(groupId);
  }

  @Post('apply')
  @ApiOperation({ summary: 'Apply to join a purchase group' })
  @ApiResponse({ status: 201, description: 'Application submitted successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - already applied or invalid data' })
  async applyToGroup(@Body() createMembershipDto: CreateMembershipDto): Promise<GroupMembership> {
    return this.membershipService.apply(createMembershipDto);
  }

  @Put(':membershipId/status')
  @ApiOperation({ summary: 'Update membership status (approve/reject)' })
  @ApiParam({ name: 'membershipId', description: 'Membership ID' })
  @ApiResponse({ status: 200, description: 'Membership status updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - not authorized to update this membership' })
  async updateMembershipStatus(
    @Param('membershipId') membershipId: string,
    @Query('brokerId') brokerId: string,
    @Body() updateDto: UpdateMembershipDto
  ): Promise<GroupMembership> {
    return this.membershipService.updateStatus(membershipId, brokerId, updateDto);
  }

  @Put(':membershipId/withdraw')
  @ApiOperation({ summary: 'Withdraw from a purchase group' })
  @ApiParam({ name: 'membershipId', description: 'Membership ID' })
  @ApiResponse({ status: 200, description: 'Membership withdrawn successfully' })
  @ApiResponse({ status: 400, description: 'Cannot withdraw from approved membership' })
  async withdrawFromGroup(
    @Param('membershipId') membershipId: string,
    @Query('buyerId') buyerId: string
  ): Promise<GroupMembership> {
    return this.membershipService.withdraw(membershipId, buyerId);
  }
}