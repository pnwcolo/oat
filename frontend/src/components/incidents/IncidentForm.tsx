import { useState, FormEvent, useEffect } from 'react';
import { Button } from '../common/Button';
import { CreateIncidentInput, UpdateIncidentInput, Incident } from '../../types/incident';
import { useProjects } from '../../store/projectContext';

interface IncidentFormProps {
  incident?: Incident;
  onSubmit: (data: CreateIncidentInput | UpdateIncidentInput) => Promise<void>;
  onCancel: () => void;
}

export function IncidentForm({ incident, onSubmit, onCancel }: IncidentFormProps) {
  const { projects, loadProjects } = useProjects();
  const [projectId, setProjectId] = useState(incident?.project_id || '');
  const [title, setTitle] = useState(incident?.title || '');
  const [description, setDescription] = useState(incident?.description || '');
  const [incidentType, setIncidentType] = useState<'safety' | 'quality' | 'compliance' | 'other'>(
    incident?.incident_type || 'safety'
  );
  const [severity, setSeverity] = useState<'critical' | 'high' | 'medium' | 'low'>(
    incident?.severity || 'medium'
  );
  const [priority, setPriority] = useState(incident?.priority?.toString() || '3');
  const [assignedTo, setAssignedTo] = useState(incident?.assigned_to || '');
  const [status, setStatus] = useState<'open' | 'in_progress' | 'closed' | 'on_hold'>(
    incident?.status || 'open'
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadProjects();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!title.trim()) {
      setError('Incident title is required');
      return;
    }

    if (title.trim().length < 3 || title.trim().length > 200) {
      setError('Title must be between 3 and 200 characters');
      return;
    }

    if (!description.trim()) {
      setError('Incident description is required');
      return;
    }

    if (description.trim().length < 10) {
      setError('Description must be at least 10 characters');
      return;
    }

    if (!incident && !projectId) {
      setError('Project selection is required');
      return;
    }

    const priorityNum = parseInt(priority);
    if (isNaN(priorityNum) || priorityNum < 1 || priorityNum > 5) {
      setError('Priority must be a number between 1 and 5');
      return;
    }

    try {
      setLoading(true);
      if (incident) {
        // Update existing incident
        await onSubmit({
          title,
          description,
          incident_type: incidentType,
          severity,
          priority: priorityNum,
          assigned_to: assignedTo || null,
          status,
        });
      } else {
        // Create new incident
        await onSubmit({
          project_id: projectId,
          title,
          description,
          incident_type: incidentType,
          severity,
          priority: priorityNum,
          assigned_to: assignedTo || null,
        });
      }
    } catch (err: any) {
      setError(err.message || 'Failed to save incident');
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

      {/* Project Dropdown - Only in create mode */}
      {!incident && (
        <div>
          <label htmlFor="project" className="block text-sm font-medium text-gray-700">
            Project <span className="text-red-500">*</span>
          </label>
          <select
            id="project"
            value={projectId}
            onChange={(e) => setProjectId(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
            required
          >
            <option value="">Select a project...</option>
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          Incident Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          placeholder="e.g., Oil spill on factory floor"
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
          placeholder="Describe the incident in detail..."
          required
        />
      </div>

      {/* Incident Type */}
      <div>
        <label htmlFor="incidentType" className="block text-sm font-medium text-gray-700">
          Incident Type <span className="text-red-500">*</span>
        </label>
        <select
          id="incidentType"
          value={incidentType}
          onChange={(e) => setIncidentType(e.target.value as any)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          required
        >
          <option value="safety">Safety</option>
          <option value="quality">Quality</option>
          <option value="compliance">Compliance</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Severity */}
      <div>
        <label htmlFor="severity" className="block text-sm font-medium text-gray-700">
          Severity <span className="text-red-500">*</span>
        </label>
        <select
          id="severity"
          value={severity}
          onChange={(e) => setSeverity(e.target.value as any)}
          className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm border px-3 py-2"
          required
        >
          <option value="critical">Critical</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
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
      {incident && (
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
            <option value="open">Open</option>
            <option value="in_progress">In Progress</option>
            <option value="closed">Closed</option>
            <option value="on_hold">On Hold</option>
          </select>
        </div>
      )}

      {/* Buttons */}
      <div className="flex justify-end space-x-3">
        <Button type="button" variant="secondary" onClick={onCancel} disabled={loading}>
          Cancel
        </Button>
        <Button type="submit" loading={loading}>
          {incident ? 'Update Incident' : 'Create Incident'}
        </Button>
      </div>
    </form>
  );
}
