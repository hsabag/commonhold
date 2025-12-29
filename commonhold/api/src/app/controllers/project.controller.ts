import { Controller, Get, Post, Put, Delete, Body, Param, Query, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery, ApiBody } from '@nestjs/swagger';
import { ProjectService, CreateProjectDto, UpdateProjectDto, ProjectFilters } from '../services/project.service';
import { Project, ProjectStatus, ProjectType } from '../models/project.entity';

@ApiTags('projects')
@Controller('projects')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @Get()
  @ApiOperation({ summary: 'Get all projects with optional filtering' })
  @ApiQuery({ name: 'status', required: false, description: 'Filter by status (comma-separated)' })
  @ApiQuery({ name: 'type', required: false, description: 'Filter by type (comma-separated)' })
  @ApiQuery({ name: 'location', required: false, description: 'Filter by location' })
  @ApiQuery({ name: 'minPrice', required: false, description: 'Minimum price filter' })
  @ApiQuery({ name: 'maxPrice', required: false, description: 'Maximum price filter' })
  @ApiQuery({ name: 'search', required: false, description: 'Search in name, location, or description' })
  @ApiResponse({ status: 200, description: 'Projects retrieved successfully', type: [Project] })
  async findAll(
    @Query('status') status?: string,
    @Query('type') type?: string,
    @Query('location') location?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('search') search?: string,
  ): Promise<Project[]> {
    const filters: ProjectFilters = {};
    
    if (status) {
      filters.status = status.split(',') as ProjectStatus[];
    }
    
    if (type) {
      filters.type = type.split(',') as ProjectType[];
    }
    
    if (location) {
      filters.location = location;
    }
    
    if (minPrice) {
      filters.minPrice = parseFloat(minPrice);
    }
    
    if (maxPrice) {
      filters.maxPrice = parseFloat(maxPrice);
    }
    
    if (search) {
      filters.search = search;
    }

    return this.projectService.findAll(filters);
  }

  @Get('public')
  @ApiOperation({ summary: 'Get all publicly available projects' })
  @ApiResponse({ status: 200, description: 'Public projects retrieved successfully', type: [Project] })
  async getPublicProjects(): Promise<Project[]> {
    return this.projectService.getPublicProjects();
  }

  @Get('active')
  @ApiOperation({ summary: 'Get all active projects' })
  @ApiResponse({ status: 200, description: 'Active projects retrieved successfully', type: [Project] })
  async getActiveProjects(): Promise<Project[]> {
    return this.projectService.getActiveProjects();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a specific project by ID' })
  @ApiParam({ name: 'id', description: 'Project UUID' })
  @ApiResponse({ status: 200, description: 'Project retrieved successfully', type: Project })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async findOne(@Param('id') id: string): Promise<Project> {
    return this.projectService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Create a new project' })
  @ApiBody({ description: 'Project creation data' })
  @ApiResponse({ status: 201, description: 'Project created successfully', type: Project })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  async create(@Body() createProjectDto: CreateProjectDto): Promise<Project> {
    return this.projectService.create(createProjectDto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Update an existing project' })
  @ApiParam({ name: 'id', description: 'Project UUID' })
  @ApiBody({ description: 'Project update data' })
  @ApiResponse({ status: 200, description: 'Project updated successfully', type: Project })
  @ApiResponse({ status: 404, description: 'Project not found' })
  async update(
    @Param('id') id: string,
    @Body() updateProjectDto: UpdateProjectDto
  ): Promise<Project> {
    return this.projectService.update(id, updateProjectDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a project' })
  @ApiParam({ name: 'id', description: 'Project UUID' })
  @ApiResponse({ status: 204, description: 'Project deleted successfully' })
  @ApiResponse({ status: 404, description: 'Project not found' })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return this.projectService.remove(id);
  }
}
