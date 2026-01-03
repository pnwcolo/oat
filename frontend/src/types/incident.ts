export interface Incident {
  id: string;
  project_id: string;
  title: string;
  description: string;
  incident_type: 'safety' | 'quality' | 'compliance' | 'other';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in_progress' | 'closed' | 'on_hold';
  priority: number; // 1-5
  reported_by: string;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  closed_at: string | null;
}

export interface CreateIncidentInput {
  project_id: string;
  title: string;
  description: string;
  incident_type: 'safety' | 'quality' | 'compliance' | 'other';
  severity: 'critical' | 'high' | 'medium' | 'low';
  priority: number;
  assigned_to?: string;
}

export interface UpdateIncidentInput {
  title?: string;
  description?: string;
  incident_type?: 'safety' | 'quality' | 'compliance' | 'other';
  severity?: 'critical' | 'high' | 'medium' | 'low';
  status?: 'open' | 'in_progress' | 'closed' | 'on_hold';
  priority?: number;
  assigned_to?: string | null;
}

export interface IncidentsResponse {
  incidents: Incident[];
  total: number;
}
