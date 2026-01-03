import { Project, CreateProjectInput, UpdateProjectInput, ProjectsResponse } from '../types/project';

// Mock project data
let mockProjects: Project[] = [
  {
    id: '1',
    name: 'Factory Floor Improvements',
    description: 'Ongoing improvements to factory floor safety and efficiency',
    status: 'active',
    owner_id: '1',
    created_by: '1',
    created_at: '2025-01-15T10:00:00Z',
    updated_at: '2025-01-15T10:00:00Z',
  },
  {
    id: '2',
    name: 'Quality Control Initiative',
    description: 'Enhanced quality control processes and procedures',
    status: 'active',
    owner_id: '1',
    created_by: '1',
    created_at: '2025-02-01T09:00:00Z',
    updated_at: '2025-02-01T09:00:00Z',
  },
  {
    id: '3',
    name: 'Equipment Maintenance Program',
    description: 'Preventive maintenance scheduling and tracking',
    status: 'active',
    owner_id: '1',
    created_by: '1',
    created_at: '2025-03-10T08:30:00Z',
    updated_at: '2025-03-10T08:30:00Z',
  },
  {
    id: '4',
    name: 'Legacy System Migration',
    description: 'Migration from old tracking system',
    status: 'completed',
    owner_id: '1',
    created_by: '1',
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2024-12-31T15:00:00Z',
  },
];

// Mock service for projects
class MockProjectService {
  private simulateDelay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));
  }

  async getProjects(): Promise<ProjectsResponse> {
    await this.simulateDelay();
    return {
      projects: [...mockProjects],
      total: mockProjects.length,
    };
  }

  async getProject(id: string): Promise<Project> {
    await this.simulateDelay();
    const project = mockProjects.find(p => p.id === id);
    if (!project) {
      throw new Error('Project not found');
    }
    return { ...project };
  }

  async createProject(input: CreateProjectInput): Promise<Project> {
    await this.simulateDelay();

    const newProject: Project = {
      id: String(mockProjects.length + 1),
      name: input.name,
      description: input.description,
      status: 'active',
      owner_id: '1', // Current user (admin)
      created_by: '1',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    mockProjects = [...mockProjects, newProject];
    return { ...newProject };
  }

  async updateProject(id: string, input: UpdateProjectInput): Promise<Project> {
    await this.simulateDelay();

    const index = mockProjects.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Project not found');
    }

    const updatedProject: Project = {
      ...mockProjects[index],
      ...input,
      updated_at: new Date().toISOString(),
    };

    mockProjects = [
      ...mockProjects.slice(0, index),
      updatedProject,
      ...mockProjects.slice(index + 1),
    ];

    return { ...updatedProject };
  }

  async deleteProject(id: string): Promise<void> {
    await this.simulateDelay();

    const index = mockProjects.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Project not found');
    }

    mockProjects = [
      ...mockProjects.slice(0, index),
      ...mockProjects.slice(index + 1),
    ];
  }
}

export default new MockProjectService();
