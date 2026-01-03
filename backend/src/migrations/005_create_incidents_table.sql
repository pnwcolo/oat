-- Migration 005: Create incidents table
-- This table stores incidents linked to projects with severity and status tracking

CREATE TABLE IF NOT EXISTS incidents (
  id SERIAL PRIMARY KEY,
  project_id INTEGER NOT NULL REFERENCES projects(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  incident_type VARCHAR(50) NOT NULL,
  severity VARCHAR(50) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'open',
  priority INTEGER NOT NULL DEFAULT 3,
  reported_by VARCHAR(200),
  assigned_to VARCHAR(200),
  closed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT valid_incident_type CHECK (incident_type IN ('safety', 'quality', 'compliance', 'other')),
  CONSTRAINT valid_severity CHECK (severity IN ('critical', 'high', 'medium', 'low')),
  CONSTRAINT valid_status CHECK (status IN ('open', 'in_progress', 'closed', 'on_hold')),
  CONSTRAINT valid_priority CHECK (priority >= 1 AND priority <= 5)
);

-- Create indexes for better query performance
CREATE INDEX idx_incidents_project ON incidents(project_id);
CREATE INDEX idx_incidents_status ON incidents(status);
CREATE INDEX idx_incidents_severity ON incidents(severity);
CREATE INDEX idx_incidents_created_at ON incidents(created_at);

-- Add comment for documentation
COMMENT ON TABLE incidents IS 'Incidents table storing all reported incidents linked to projects';
