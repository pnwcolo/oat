import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useIncidents } from '../store/incidentContext';
import { useProjects } from '../store/projectContext';
import { useActions } from '../store/actionContext';
import { useAuth } from '../store/authContext';
import { Button } from '../components/common/Button';
import { IncidentSeverityBadge, IncidentStatusBadge, ActionStatusBadge } from '../components/common/Badge';
import { IncidentForm } from '../components/incidents/IncidentForm';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { format, parseISO, isPast } from 'date-fns';

export function IncidentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { currentIncident, loading, error, loadIncident, createIncident, updateIncident, deleteIncident } = useIncidents();
  const { projects, loadProject } = useProjects();
  const { actions, loadActions } = useActions();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isNewIncident = id === 'new';

  useEffect(() => {
    if (id && id !== 'new') {
      loadIncident(id);
    }
  }, [id]);

  // Load parent project
  useEffect(() => {
    if (currentIncident) {
      loadProject(currentIncident.project_id);
      loadActions(currentIncident.id);
    }
  }, [currentIncident]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleCreate = async (data: any) => {
    await createIncident(data);
    navigate('/incidents');
  };

  const handleUpdate = async (data: any) => {
    if (currentIncident) {
      await updateIncident(currentIncident.id, data);
      setIsEditing(false);
      loadIncident(currentIncident.id); // Reload to show updated data
    }
  };

  const handleDelete = async () => {
    if (currentIncident) {
      await deleteIncident(currentIncident.id);
      navigate('/incidents');
    }
  };

  const parentProject = projects.find(p => p.id === currentIncident?.project_id);
  const relatedActions = actions.filter(a => a.incident_id === currentIncident?.id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || (!isNewIncident && !currentIncident)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Incident Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The incident you are looking for does not exist.'}</p>
          <Button onClick={() => navigate('/incidents')}>Back to Incidents</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Bar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-primary-600">Open Action Tracker</h1>
              <div className="ml-10 flex space-x-4">
                <button
                  onClick={() => navigate('/dashboard')}
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                >
                  Dashboard
                </button>
                <button
                  onClick={() => navigate('/projects')}
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                >
                  Projects
                </button>
                <button
                  onClick={() => navigate('/incidents')}
                  className="text-primary-600 border-b-2 border-primary-600 px-3 py-2 text-sm font-medium"
                >
                  Incidents
                </button>
                <button
                  onClick={() => navigate('/actions')}
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                >
                  Actions
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                {user?.first_name} {user?.last_name} ({user?.role})
              </span>
              <Button variant="secondary" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-0 mb-4">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <button
                  onClick={() => navigate('/incidents')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Incidents
                </button>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 mx-2">/</span>
                <span className="text-gray-900 font-medium">
                  {currentIncident?.title || 'New Incident'}
                </span>
              </li>
            </ol>
          </nav>
        </div>

        {/* Content Card */}
        <div className="px-4 sm:px-0">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {currentIncident?.title || 'New Incident'}
                  </h2>
                  {currentIncident && (
                    <>
                      <IncidentSeverityBadge severity={currentIncident.severity} />
                      <IncidentStatusBadge status={currentIncident.status} />
                    </>
                  )}
                </div>
                {!isEditing && currentIncident && (
                  <div className="flex space-x-2">
                    <Button variant="secondary" onClick={() => setIsEditing(true)}>
                      Edit
                    </Button>
                    <Button variant="danger" onClick={() => setShowDeleteConfirm(true)}>
                      Delete
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardBody>
              {isNewIncident ? (
                <IncidentForm
                  onSubmit={handleCreate}
                  onCancel={() => navigate('/incidents')}
                />
              ) : isEditing && currentIncident ? (
                <IncidentForm
                  incident={currentIncident}
                  onSubmit={handleUpdate}
                  onCancel={() => setIsEditing(false)}
                />
              ) : currentIncident ? (
                <>
                  {/* Incident Details */}
                  <div className="space-y-6">
                    {/* Description */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500">Description</h3>
                      <p className="mt-1 text-gray-900 whitespace-pre-wrap">{currentIncident.description}</p>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Type</h3>
                        <p className="mt-1 text-gray-900">
                          {currentIncident.incident_type.charAt(0).toUpperCase() + currentIncident.incident_type.slice(1)}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Severity</h3>
                        <p className="mt-1">
                          <IncidentSeverityBadge severity={currentIncident.severity} />
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Status</h3>
                        <p className="mt-1">
                          <IncidentStatusBadge status={currentIncident.status} />
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Priority</h3>
                        <p className="mt-1 text-gray-900">{currentIncident.priority}</p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Reported By</h3>
                        <p className="mt-1 text-gray-900">{currentIncident.reported_by}</p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Assigned To</h3>
                        <p className="mt-1 text-gray-900">
                          {currentIncident.assigned_to || 'Unassigned'}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Parent Project</h3>
                        <p className="mt-1">
                          {parentProject ? (
                            <button
                              onClick={() => navigate(`/projects/${parentProject.id}`)}
                              className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                              {parentProject.name}
                            </button>
                          ) : (
                            <span className="text-gray-500">Loading...</span>
                          )}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Created</h3>
                        <p className="mt-1 text-gray-900">
                          {format(new Date(currentIncident.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Updated</h3>
                        <p className="mt-1 text-gray-900">
                          {format(new Date(currentIncident.updated_at), 'MMM d, yyyy')}
                        </p>
                      </div>

                      {currentIncident.closed_at && (
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Closed</h3>
                          <p className="mt-1 text-gray-900">
                            {format(new Date(currentIncident.closed_at), 'MMM d, yyyy')}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Related Actions Section */}
                  <div className="border-t pt-6 mt-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">Actions</h3>
                      <Button onClick={() => navigate('/actions/new')}>
                        Add Action
                      </Button>
                    </div>

                    {relatedActions.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Title
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Status
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Priority
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Progress
                              </th>
                              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Due Date
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {relatedActions.map((action) => (
                              <tr
                                key={action.id}
                                onClick={() => navigate(`/actions/${action.id}`)}
                                className="hover:bg-gray-50 cursor-pointer"
                              >
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {action.title}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <ActionStatusBadge status={action.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                  {action.priority}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                  <div className="flex items-center space-x-2">
                                    <div className="w-24 bg-gray-200 rounded-full h-2">
                                      <div
                                        className="bg-primary-600 h-2 rounded-full"
                                        style={{ width: `${action.completion_percentage}%` }}
                                      />
                                    </div>
                                    <span className="text-sm text-gray-700">
                                      {action.completion_percentage}%
                                    </span>
                                  </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                  {action.due_date ? (
                                    <span
                                      className={
                                        isPast(parseISO(action.due_date)) && action.status !== 'completed'
                                          ? 'text-red-600 font-medium'
                                          : 'text-gray-900'
                                      }
                                    >
                                      {format(parseISO(action.due_date), 'MMM d, yyyy')}
                                    </span>
                                  ) : (
                                    <span className="text-gray-500">No due date</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <p className="text-gray-500 text-center py-8">
                        No actions yet. Click "Add Action" to get started.
                      </p>
                    )}
                  </div>
                </>
              ) : null}
            </CardBody>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Incident?</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to delete this incident? This action cannot be undone.
            </p>
            <div className="flex justify-end space-x-3">
              <Button variant="secondary" onClick={() => setShowDeleteConfirm(false)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete}>
                Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
