import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Project, ProjectStatus, ProjectType } from '../models/project.entity';

export interface CreateProjectDto {
  name: string;
  description: string;
  location: string;
  type?: ProjectType;
  startingPrice?: number;
  currency?: string;
  images?: string[];
  totalUnits?: number;
  availableUnits?: number;
}

export interface UpdateProjectDto {
  name?: string;
  description?: string;
  location?: string;
  status?: ProjectStatus;
  type?: ProjectType;
  startingPrice?: number;
  currency?: string;
  images?: string[];
  totalUnits?: number;
  availableUnits?: number;
}

export interface ProjectFilters {
  status?: ProjectStatus[];
  type?: ProjectType[];
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>
  ) {}

  async findAll(filters?: ProjectFilters): Promise<Project[]> {
    const queryBuilder = this.projectRepository.createQueryBuilder('project')
      .leftJoinAndSelect('project.broker', 'broker')
      .leftJoinAndSelect('project.developer', 'developer');

    if (filters?.status?.length) {
      queryBuilder.andWhere('project.status IN (:...statuses)', { statuses: filters.status });
    }

    if (filters?.type?.length) {
      queryBuilder.andWhere('project.type IN (:...types)', { types: filters.type });
    }

    if (filters?.location) {
      queryBuilder.andWhere('project.location ILIKE :location', { location: `%${filters.location}%` });
    }

    if (filters?.minPrice) {
      queryBuilder.andWhere('project.startingPrice >= :minPrice', { minPrice: filters.minPrice });
    }

    if (filters?.maxPrice) {
      queryBuilder.andWhere('project.startingPrice <= :maxPrice', { maxPrice: filters.maxPrice });
    }

    if (filters?.search) {
      queryBuilder.andWhere(
        '(project.name ILIKE :search OR project.location ILIKE :search OR project.description ILIKE :search)',
        { search: `%${filters.search}%` }
      );
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Project> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['broker', 'developer']
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async create(createProjectDto: CreateProjectDto): Promise<Project> {
    const project = this.projectRepository.create({
      ...createProjectDto,
      status: ProjectStatus.DRAFT
    });
    return this.projectRepository.save(project);
  }

  async update(id: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id);
    Object.assign(project, updateProjectDto);
    return this.projectRepository.save(project);
  }

  async remove(id: string): Promise<void> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
  }

  async findByStatus(status: ProjectStatus): Promise<Project[]> {
    return this.projectRepository.find({
      where: { status },
      relations: ['broker', 'developer']
    });
  }

  async getActiveProjects(): Promise<Project[]> {
    return this.findByStatus(ProjectStatus.ACTIVE);
  }

  async getPublicProjects(): Promise<Project[]> {
    return this.projectRepository.find({
      where: {
        status: In([ProjectStatus.ACTIVE, ProjectStatus.FOR_SALE, ProjectStatus.NEW, ProjectStatus.POPULAR])
      },
      relations: ['broker', 'developer']
    });
  }
}
