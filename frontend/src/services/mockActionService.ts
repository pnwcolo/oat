import { Action, CreateActionInput, UpdateActionInput, ActionsResponse } from '../types/action';

// Mock action data
let mockActions: Action[] = [
  {
    id: '1',
    incident_id: '1',
    project_id: '1',
    title: 'Clean up oil spill',
    description: 'Use absorbent materials and dispose properly according to safety protocols',
    status: 'completed',
    assigned_to: '1',
    due_date: '2025-12-20',
    priority: 5,
    completion_percentage: 100,
    created_by: '1',
    created_at: '2025-12-20T14:35:00Z',
    updated_at: '2025-12-20T15:00:00Z',
    completed_at: '2025-12-20T15:00:00Z',
  },
  {
    id: '2',
    incident_id: '1',
    project_id: '1',
    title: 'Inspect floor surface for damage',
    description: 'Check if floor needs repair or treatment after spill',
    status: 'completed',
    assigned_to: '1',
    due_date: '2025-12-21',
    priority: 4,
    completion_percentage: 100,
    created_by: '1',
    created_at: '2025-12-20T14:40:00Z',
    updated_at: '2025-12-21T10:00:00Z',
    completed_at: '2025-12-21T10:00:00Z',
  },
  {
    id: '3',
    incident_id: '2',
    project_id: '1',
    title: 'Inspect conveyor motor',
    description: 'Detailed inspection of motor bearings and components',
    status: 'in_progress',
    assigned_to: '1',
    due_date: '2025-12-29',
    priority: 3,
    completion_percentage: 60,
    created_by: '1',
    created_at: '2025-12-22T10:20:00Z',
    updated_at: '2025-12-28T09:00:00Z',
    completed_at: null,
  },
  {
    id: '4',
    incident_id: '2',
    project_id: '1',
    title: 'Order replacement parts',
    description: 'Order motor bearings and belts as backup',
    status: 'not_started',
    assigned_to: '1',
    due_date: '2025-12-30',
    priority: 2,
    completion_percentage: 0,
    created_by: '1',
    created_at: '2025-12-22T10:25:00Z',
    updated_at: '2025-12-22T10:25:00Z',
    completed_at: null,
  },
  {
    id: '5',
    incident_id: '3',
    project_id: '2',
    title: 'Review recent production data',
    description: 'Analyze last 2 weeks of production logs to identify patterns',
    status: 'in_progress',
    assigned_to: '1',
    due_date: '2025-12-28',
    priority: 5,
    completion_percentage: 75,
    created_by: '1',
    created_at: '2025-12-25T09:30:00Z',
    updated_at: '2025-12-27T14:00:00Z',
    completed_at: null,
  },
  {
    id: '6',
    incident_id: '3',
    project_id: '2',
    title: 'Inspect incoming raw materials',
    description: 'Check if material quality has changed',
    status: 'not_started',
    assigned_to: '1',
    due_date: '2025-12-29',
    priority: 4,
    completion_percentage: 0,
    created_by: '1',
    created_at: '2025-12-25T09:35:00Z',
    updated_at: '2025-12-25T09:35:00Z',
    completed_at: null,
  },
  {
    id: '7',
    incident_id: '3',
    project_id: '2',
    title: 'Review operator training records',
    description: 'Verify all operators have current certifications',
    status: 'not_started',
    assigned_to: null,
    due_date: '2025-12-30',
    priority: 3,
    completion_percentage: 0,
    created_by: '1',
    created_at: '2025-12-25T09:40:00Z',
    updated_at: '2025-12-25T09:40:00Z',
    completed_at: null,
  },
  {
    id: '8',
    incident_id: '4',
    project_id: '2',
    title: 'Draft quality control procedures',
    description: 'Create comprehensive QC documentation for new product line',
    status: 'not_started',
    assigned_to: null,
    due_date: '2026-01-05',
    priority: 3,
    completion_percentage: 0,
    created_by: '1',
    created_at: '2025-12-26T11:45:00Z',
    updated_at: '2025-12-26T11:45:00Z',
    completed_at: null,
  },
  {
    id: '9',
    incident_id: '5',
    project_id: '3',
    title: 'Schedule CNC maintenance',
    description: 'Book maintenance technician for CNC machine #5',
    status: 'in_progress',
    assigned_to: '1',
    due_date: '2025-12-28',
    priority: 4,
    completion_percentage: 50,
    created_by: '1',
    created_at: '2025-12-27T08:15:00Z',
    updated_at: '2025-12-28T10:00:00Z',
    completed_at: null,
  },
  {
    id: '10',
    incident_id: '5',
    project_id: '3',
    title: 'Update maintenance tracking system',
    description: 'Record overdue maintenance and update schedule',
    status: 'not_started',
    assigned_to: '1',
    due_date: '2025-12-29',
    priority: 2,
    completion_percentage: 0,
    created_by: '1',
    created_at: '2025-12-27T08:20:00Z',
    updated_at: '2025-12-27T08:20:00Z',
    completed_at: null,
  },
];

// Mock service for actions
class MockActionService {
  private simulateDelay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 300 + Math.random() * 200));
  }

  async getActions(incidentId?: string): Promise<ActionsResponse> {
    await this.simulateDelay();

    const filtered = incidentId
      ? mockActions.filter(a => a.incident_id === incidentId)
      : mockActions;

    return {
      actions: [...filtered],
      total: filtered.length,
    };
  }

  async getAction(id: string): Promise<Action> {
    await this.simulateDelay();
    const action = mockActions.find(a => a.id === id);
    if (!action) {
      throw new Error('Action not found');
    }
    return { ...action };
  }

  async createAction(input: CreateActionInput): Promise<Action> {
    await this.simulateDelay();

    const newAction: Action = {
      id: String(mockActions.length + 1),
      incident_id: input.incident_id,
      project_id: input.project_id,
      title: input.title,
      description: input.description,
      status: 'not_started',
      assigned_to: input.assigned_to || null,
      due_date: input.due_date || null,
      priority: input.priority,
      completion_percentage: 0,
      created_by: '1', // Current user
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      completed_at: null,
    };

    mockActions = [...mockActions, newAction];
    return { ...newAction };
  }

  async updateAction(id: string, input: UpdateActionInput): Promise<Action> {
    await this.simulateDelay();

    const index = mockActions.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Action not found');
    }

    const updatedAction: Action = {
      ...mockActions[index],
      ...input,
      updated_at: new Date().toISOString(),
      completed_at: input.status === 'completed' ? new Date().toISOString() : mockActions[index].completed_at,
    };

    mockActions = [
      ...mockActions.slice(0, index),
      updatedAction,
      ...mockActions.slice(index + 1),
    ];

    return { ...updatedAction };
  }

  async deleteAction(id: string): Promise<void> {
    await this.simulateDelay();

    const index = mockActions.findIndex(a => a.id === id);
    if (index === -1) {
      throw new Error('Action not found');
    }

    mockActions = [
      ...mockActions.slice(0, index),
      ...mockActions.slice(index + 1),
    ];
  }
}

export default new MockActionService();
