-- Migration 006: Create actions table
-- This table stores actions/tasks linked to incidents with progress tracking

CREATE TABLE IF NOT EXISTS actions (
  id SERIAL PRIMARY KEY,
  incident_id INTEGER NOT NULL REFERENCES incidents(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'not_started',
  priority INTEGER NOT NULL DEFAULT 3,
  assigned_to VARCHAR(200),
  due_date DATE,
  completion_percentage INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT valid_status CHECK (status IN ('not_started', 'in_progress', 'completed', 'cancelled', 'blocked')),
  CONSTRAINT valid_priority CHECK (priority >= 1 AND priority <= 5),
  CONSTRAINT valid_completion CHECK (completion_percentage >= 0 AND completion_percentage <= 100)
);

-- Create indexes for better query performance
CREATE INDEX idx_actions_incident ON actions(incident_id);
CREATE INDEX idx_actions_status ON actions(status);
CREATE INDEX idx_actions_due_date ON actions(due_date);
CREATE INDEX idx_actions_created_at ON actions(created_at);

-- Add comment for documentation
COMMENT ON TABLE actions IS 'Actions table storing all action items linked to incidents with completion tracking';
