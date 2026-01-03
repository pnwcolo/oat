import { Incident, CreateIncidentInput, UpdateIncidentInput, IncidentsResponse } from '../types/incident';

// Mock incident data
let mockIncidents: Incident[] = [
  {
    id: '1',
    project_id: '1',
    title: 'Spill on Production Line 2',
    description: 'Oil spill detected near assembly station',
    incident_type: 'safety',
    severity: 'high',
    status: 'closed',
    priority: 4,
    reported_by: '1',
    assigned_to: '1',
    created_at: '2025-12-20T14:30:00Z',
    updated_at: '2025-12-28T15:00:00Z',
    closed_at: '2025-12-28T15:00:00Z',
  },
  {
    id: '2',
    project_id: '1',
    title: 'Equipment Malfunction - Line 3',
    description: 'Conveyor belt motor making unusual noise',
    incident_type: 'other',
    severity: 'medium',
    status: 'in_progress',
    priority: 3,
    reported_by: '1',
    assigned_to: '1',
    created_at: '2025-12-22T10:15:00Z',
    updated_at: '2025-12-22T10:15:00Z',
    closed_at: null,
  },
  {
    id: '3',
    project_id: '2',
    title: 'Product Defect Rate Increase',
    description: 'Defect rate increased from 2% to 5% in past week',
    incident_type: 'quality',
    severity: 'high',
    status: 'open',
    priority: 5,
    reported_by: '1',
    assigned_to: '1',
    created_at: '2025-12-25T09:00:00Z',
    updated_at: '2025-12-25T09:00:00Z',
    closed_at: null,
  },
  {
    id: '4',
    project_id: '2',
    title: 'Missing Documentation',
    description: 'Quality control procedures not documented for new product line',
    incident_type: 'compliance',
    severity: 'medium',
    status: 'open',
    priority: 3,
    reported_by: '1',
    assigned_to: null,
    created_at: '2025-12-26T11:30:00Z',
    updated_at: '2025-12-26T11:30:00Z',
    closed_at: null,
  },
  {
    id: '5',
    project_id: '3',
    title: 'Overdue Maintenance on CNC Machine',
    description: 'CNC machine #5 has missed scheduled maintenance by 2 weeks',
    incident_type: 'other',
    severity: 'medium',
    status: 'open',
    priority: 4,
    reported_by: '1',
    assigned_to: '1',
    created_at: '2025-12-27T08:00:00Z',
    updated_at: '2025-12-27T08:00:00Z',
    closed_at: null,
  },
];

// Mock service for incidents
class MockIncidentService {
  private simulateDelay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));
  }

  async getIncidents(projectId?: string): Promise<IncidentsResponse> {
    await this.simulateDelay();

    const filtered = projectId
      ? mockIncidents.filter(i => i.project_id === projectId)
      : mockIncidents;

    return {
      incidents: [...filtered],
      total: filtered.length,
    };
  }

  async getIncident(id: string): Promise<Incident> {
    await this.simulateDelay();
    const incident = mockIncidents.find(i => i.id === id);
    if (!incident) {
      throw new Error('Incident not found');
    }
    return { ...incident };
  }

  async createIncident(input: CreateIncidentInput): Promise<Incident> {
    await this.simulateDelay();

    const newIncident: Incident = {
      id: String(mockIncidents.length + 1),
      project_id: input.project_id,
      title: input.title,
      description: input.description,
      incident_type: input.incident_type,
      severity: input.severity,
      status: 'open',
      priority: input.priority,
      reported_by: '1', // Current user
      assigned_to: input.assigned_to || null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      closed_at: null,
    };

    mockIncidents = [...mockIncidents, newIncident];
    return { ...newIncident };
  }

  async updateIncident(id: string, input: UpdateIncidentInput): Promise<Incident> {
    await this.simulateDelay();

    const index = mockIncidents.findIndex(i => i.id === id);
    if (index === -1) {
      throw new Error('Incident not found');
    }

    const updatedIncident: Incident = {
      ...mockIncidents[index],
      ...input,
      updated_at: new Date().toISOString(),
      closed_at: input.status === 'closed' ? new Date().toISOString() : mockIncidents[index].closed_at,
    };

    mockIncidents = [
      ...mockIncidents.slice(0, index),
      updatedIncident,
      ...mockIncidents.slice(index + 1),
    ];

    return { ...updatedIncident };
  }

  async deleteIncident(id: string): Promise<void> {
    await this.simulateDelay();

    const index = mockIncidents.findIndex(i => i.id === id);
    if (index === -1) {
      throw new Error('Incident not found');
    }

    mockIncidents = [
      ...mockIncidents.slice(0, index),
      ...mockIncidents.slice(index + 1),
    ];
  }
}

export default new MockIncidentService();
