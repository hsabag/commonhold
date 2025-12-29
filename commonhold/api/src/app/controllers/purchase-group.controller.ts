import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { PurchaseGroup } from '../models/purchase-group.entity';
import { PurchaseGroupService, CreatePurchaseGroupDto } from '../services/purchase-group.service';

@ApiTags('purchase-groups')
@Controller('purchase-groups')
export class PurchaseGroupController {
  constructor(private readonly groupService: PurchaseGroupService) {}



  @Get()
  @ApiOperation({ summary: 'Get purchase groups with optional filtering' })
  @ApiResponse({ status: 200, description: 'Purchase groups retrieved successfully' })
  findAll(
    @Query('projectId') projectId?: string,
    @Query('brokerId') brokerId?: string
  ): Promise<PurchaseGroup[]> {
    if (projectId) {
      return this.groupService.findByProject(projectId);
    }
    if (brokerId) {
      return this.groupService.findByBroker(brokerId);
    }
    return this.groupService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific purchase group by ID' })
  @ApiParam({ name: 'id', description: 'Purchase Group ID' })
  @ApiResponse({ status: 200, description: 'Purchase group retrieved successfully' })
  @ApiResponse({ status: 404, description: 'Purchase group not found' })
  findOne(@Param('id') id: string): Promise<PurchaseGroup> {
    return this.groupService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new purchase group' })
  @ApiResponse({ status: 201, description: 'Purchase group created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  create(@Body() createDto: CreatePurchaseGroupDto): Promise<PurchaseGroup> {
    return this.groupService.create(createDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update a purchase group' })
  @ApiParam({ name: 'id', description: 'Purchase Group ID' })
  @ApiResponse({ status: 200, description: 'Purchase group updated successfully' })
  @ApiResponse({ status: 404, description: 'Purchase group not found' })
  update(
    @Param('id') id: string,
    @Body() updates: Partial<PurchaseGroup>
  ): Promise<PurchaseGroup> {
    return this.groupService.update(id, updates);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a purchase group' })
  @ApiParam({ name: 'id', description: 'Purchase Group ID' })
  @ApiResponse({ status: 200, description: 'Purchase group deleted successfully' })
  @ApiResponse({ status: 404, description: 'Purchase group not found' })
  delete(@Param('id') id: string): Promise<void> {
    return this.groupService.delete(id);
  }
}
