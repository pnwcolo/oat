export interface Action {
  id: string;
  incident_id: string;
  project_id: string;
  title: string;
  description: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'cancelled' | 'blocked';
  assigned_to: string | null;
  due_date: string | null;
  priority: number; // 1-5
  completion_percentage: number; // 0-100
  created_by: string;
  created_at: string;
  updated_at: string;
  completed_at: string | null;
}

export interface CreateActionInput {
  incident_id: string;
  project_id: string;
  title: string;
  description: string;
  assigned_to?: string;
  due_date?: string;
  priority: number;
}

export interface UpdateActionInput {
  title?: string;
  description?: string;
  status?: 'not_started' | 'in_progress' | 'completed' | 'cancelled' | 'blocked';
  assigned_to?: string | null;
  due_date?: string | null;
  priority?: number;
  completion_percentage?: number;
}

export interface ActionsResponse {
  actions: Action[];
  total: number;
}
