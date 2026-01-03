import { useState, FormEvent, useEffect } from 'react';
import { Button } from '../common/Button';
import { CreateActionInput, UpdateActionInput, Action } from '../../types/action';
import { useIncidents } from '../../store/incidentContext';
import { useProjects } from '../../store/projectContext';

interface ActionFormProps {
  action?: Action;
  onSubmit: (data: CreateActionInput | UpdateActionInput) => Promise<void>;
  onCancel: () => void;
}

export function ActionForm({ action, onSubmit, onCancel }: ActionFormProps) {
  const { incidents, loadIncidents } = useIncidents();
  const { projects, loadProjects } = useProjects();
  const [incidentId, setIncidentId] = useState(action?.incident_id || '');
  const [title, setTitle] = useState(action?.title || '');
  const [description, setDescription] = useState(action?.description || '');
  const [priority, setPriority] = useState(action?.priority?.toString() || '3');
  const [dueDate, setDueDate] = useState(action?.due_date || '');
  const [assignedTo, setAssignedTo] = useState(action?.assigned_to || '');
  const [status, setStatus] = useState<'not_started' | 'in_progress' | 'completed' | 'cancelled' | 'blocked'>(
    action?.status || 'not_started'
  );
  const [completionPercentage, setCompletionPercentage] = useState(
    action?.completion_percentage?.toString() || '0'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Get project_id from selected incident
  const selectedIncident = incidents.find(i => i.id === incidentId);
  const selectedProject = projects.find(p => p.id === selectedIncident?.project_id);

  useEffect(() => {
    loadIncidents();
    loadProjects();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Action title is required');
      return;
    }

    if (title.trim().length < 3 || title.trim().length > 200) {
      setError('Title must be between 3 and 200 characters');
      return;
    }

    if (!description.trim()) {
      setError('Action description is required');
      return;
    }

    if (description.trim().length < 10) {
      setError('Description must be at least 10 characters');
      return;
    }

    if (!action && !incidentId) {
      setError('Incident selection is required');
      return;
    }

    const priorityNum = parseInt(priority);
    if (isNaN(priorityNum) || priorityNum < 1 || priorityNum > 5) {
      setError('Priority must be a number between 1 and 5');
      return;
    }

    if (action) {
      const completionNum = parseInt(completionPercentage);
      if (isNaN(completionNum) || completionNum < 0 || completionNum > 100) {
        setError('Completion percentage must be a number between 0 and 100');
        return;
      }
    }

    // Get project_id from selected incident
    if (!action && !selectedIncident) {
      setError('Selected incident not found');
      return;
    }

    try {
      setLoading(true);
      if (action) {
        // Update existing action
        await onSubmit({
          title,
          description,
          priority: priorityNum,
          due_date: dueDate || null,
          assigned_to: assignedTo || null,
          status,
          completion_percentage: parseInt(completionPercentage),
        });
      } else {
        // Create new action
        await onSubmit({
          incident_id: incidentId,
          project_id: selectedIncident!.project_id,
          title,
          description,
          priority: priorityNum,
          due_date: dueDate || null,
          assigned_to: assignedTo || null,
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save action');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-sm text-red-800">{error}</p>
        </div>
      )}

      {/* Incident Dropdown - Only in create mode */}
      {!action && (
        <div>
          <label htmlFor="incident" className="block text-sm font-medium text-gray-700">
            Incident <span className="text-red-500">*</span>
          </label>
          <select
            id="incident"
            value={incidentId}
            onChange={(e) => setIncidentId(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
            required
          >
            <option value="">Select an incident...</option>
            {incidents.map((incident) => (
              <option key={incident.id} value={incident.id}>
                {incident.title} ({incident.incident_type})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Project (Auto-populated) - Only in create mode */}
      {!action && selectedProject && (
        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700">
            Project (Auto-populated)
          </label>
          <input
            type="text"
            id="project"
            value={selectedProject.name}
            readOnly
            disabled
            className="mt-1 block w-full rounded-md border-gray-300 bg-gray-50 shadow-sm sm:text-sm border px-3 py-2 text-gray-500"
          />
          <p className="mt-1 text-sm text-gray-500">Project is automatically set based on the selected incident</p>
        </div>
      )}

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Action Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          placeholder="e.g., Clean up spill area"
          required
        />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          placeholder="Describe the action in detail..."
          required
        />
      </div>

      {/* Priority */}
      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-gray-700">
          Priority <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          min="1"
          max="5"
          step="1"
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          required
        />
        <p className="mt-1 text-sm text-gray-500">Enter a number from 1 (lowest) to 5 (highest)</p>
      </div>

      {/* Due Date */}
      <div>
        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700">
          Due Date
        </label>
        <input
          type="date"
          id="dueDate"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
        />
        <p className="mt-1 text-sm text-gray-500">Optional - leave blank if no deadline</p>
      </div>

      {/* Assigned To */}
      <div>
        <label htmlFor="assignedTo" className="block text-sm font-medium text-gray-700">
          Assigned To
        </label>
        <input
          type="text"
          id="assignedTo"
          value={assignedTo}
          onChange={(e) => setAssignedTo(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          placeholder="Employee name or ID (optional)"
        />
      </div>

      {/* Status - Only in edit mode */}
      {action && (
        <div>
          <label htmlFor="status" className="block text-sm font-medium text-gray-700">
            Status <span className="text-red-500">*</span>
          </label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
            required
          >
            <option value="not_started">Not Started</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      )}

      {/* Completion Percentage - Only in edit mode */}
      {action && (
        <div>
          <label htmlFor="completionPercentage" className="block text-sm font-medium text-gray-700">
            Completion Percentage <span className="text-red-500">*</span>
          </label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <input
              type="number"
              id="completionPercentage"
              value={completionPercentage}
              onChange={(e) => setCompletionPercentage(e.target.value)}
              min="0"
              max="100"
              step="1"
              className="block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2 pr-12"
              required
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-500 sm:text-sm">%</span>
            </div>
          </div>
          <p className="mt-1 text-sm text-gray-500">Enter a number from 0 to 100</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex justify-end space-x-3">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {action ? 'Update Action' : 'Create Action'}
        </Button>
      </div>
    </form>
  );
}
