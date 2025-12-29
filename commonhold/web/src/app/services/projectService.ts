import { configService } from './configService';

export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  status: 'DRAFT' | 'ACTIVE' | 'FOR_SALE' | 'NEW' | 'POPULAR' | 'SOLD' | 'CANCELLED';
  type: 'RESIDENTIAL' | 'COMMERCIAL' | 'MIXED_USE' | 'LAND';
  startingPrice?: number;
  currency?: string;
  images?: string[];
  totalUnits: number;
  availableUnits: number;
  broker?: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
  };
  developer?: {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface ProjectFilters {
  status?: string[];
  type?: string[];
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
}

class ProjectService {
  private async fetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
    const apiUrl = await configService.getApiUrl();
    const url = `${apiUrl}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  async getProjects(filters?: ProjectFilters): Promise<Project[]> {
    const params = new URLSearchParams();
    
    if (filters?.status?.length) {
      params.append('status', filters.status.join(','));
    }
    
    if (filters?.type?.length) {
      params.append('type', filters.type.join(','));
    }
    
    if (filters?.location) {
      params.append('location', filters.location);
    }
    
    if (filters?.minPrice) {
      params.append('minPrice', filters.minPrice.toString());
    }
    
    if (filters?.maxPrice) {
      params.append('maxPrice', filters.maxPrice.toString());
    }
    
    if (filters?.search) {
      params.append('search', filters.search);
    }

    const queryString = params.toString();
    const endpoint = `/projects${queryString ? `?${queryString}` : ''}`;
    
    return this.fetch<Project[]>(endpoint);
  }

  async getPublicProjects(): Promise<Project[]> {
    return this.fetch<Project[]>('/projects/public');
  }

  async getActiveProjects(): Promise<Project[]> {
    return this.fetch<Project[]>('/projects/active');
  }

  async getProject(id: string): Promise<Project> {
    return this.fetch<Project>(`/projects/${id}`);
  }

  async createProject(project: Partial<Project>): Promise<Project> {
    return this.fetch<Project>('/projects', {
      method: 'POST',
      body: JSON.stringify(project),
    });
  }

  async updateProject(id: string, project: Partial<Project>): Promise<Project> {
    return this.fetch<Project>(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(project),
    });
  }

  async deleteProject(id: string): Promise<void> {
    await this.fetch(`/projects/${id}`, {
      method: 'DELETE',
    });
  }
}

export const projectService = new ProjectService();