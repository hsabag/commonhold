import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ProjectService } from '../services/project.service';
import { UserService } from '../services/user.service';

@ApiTags('test')
@Controller('test')
export class TestController {
  constructor(
    private readonly projectService: ProjectService,
    private readonly userService: UserService,
  ) {}

  @Get('data')
  @ApiOperation({ summary: 'Test database integration and data retrieval' })
  @ApiResponse({ status: 200, description: 'Database integration test results' })
  async testData() {
    try {
      const users = await this.userService.findAll();
      const projects = await this.projectService.getPublicProjects();
      
      return {
        success: true,
        message: 'Backend integration working!',
        data: {
          usersCount: users.length,
          projectsCount: projects.length,
          projects: projects.map(p => ({
            id: p.id,
            name: p.name,
            location: p.location,
            status: p.status,
            startingPrice: p.startingPrice,
            currency: p.currency,
          }))
        }
      };
    } catch (error) {
      return {
        success: false,
        message: 'Database connection failed',
        error: error.message
      };
    }
  }

  @Get('frontend')
  @ApiOperation({ summary: 'Get API documentation for frontend integration' })
  @ApiResponse({ status: 200, description: 'Frontend integration guide and endpoint list' })
  async testFrontend() {
    return {
      success: true,
      message: 'API endpoints ready for frontend integration',
      endpoints: {
        getAllProjects: 'GET /api/projects',
        getPublicProjects: 'GET /api/projects/public',
        getActiveProjects: 'GET /api/projects/active',
        getProject: 'GET /api/projects/:id',
        createProject: 'POST /api/projects',
        updateProject: 'PUT /api/projects/:id',
        deleteProject: 'DELETE /api/projects/:id'
      },
      note: 'Frontend should use projectService.ts to fetch real data from these endpoints'
    };
  }
}