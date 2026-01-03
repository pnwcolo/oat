import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useActions } from '../store/actionContext';
import { useIncidents } from '../store/incidentContext';
import { useProjects } from '../store/projectContext';
import { useAuth } from '../store/authContext';
import { Button } from '../components/common/Button';
import { ActionStatusBadge } from '../components/common/Badge';
import { ActionForm } from '../components/actions/ActionForm';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { format, parseISO, isPast } from 'date-fns';

export function ActionDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { currentAction, loading, error, loadAction, createAction, updateAction, deleteAction } = useActions();
  const { incidents, loadIncident } = useIncidents();
  const { projects, loadProject } = useProjects();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isNewAction = id === 'new';

  useEffect(() => {
    if (id && id !== 'new') {
      loadAction(id);
    }
  }, [id]);

  // Load parent incident and project
  useEffect(() => {
    if (currentAction) {
      loadIncident(currentAction.incident_id);
      loadProject(currentAction.project_id);
    }
  }, [currentAction]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleCreate = async (data: any) => {
    await createAction(data);
    navigate('/actions');
  };

  const handleUpdate = async (data: any) => {
    if (currentAction) {
      await updateAction(currentAction.id, data);
      setIsEditing(false);
      loadAction(currentAction.id); // Reload to show updated data
    }
  };

  const handleDelete = async () => {
    if (currentAction) {
      await deleteAction(currentAction.id);
      navigate('/actions');
    }
  };

  const parentIncident = incidents.find(i => i.id === currentAction?.incident_id);
  const parentProject = projects.find(p => p.id === currentAction?.project_id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || (!isNewAction && !currentAction)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Action Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The action you are looking for does not exist.'}</p>
          <Button onClick={() => navigate('/actions')}>Back to Actions</Button>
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
                  className="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium"
                >
                  Incidents
                </button>
                <button
                  onClick={() => navigate('/actions')}
                  className="text-primary-600 border-b-2 border-primary-600 px-3 py-2 text-sm font-medium"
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
                  onClick={() => navigate('/actions')}
                  className="text-gray-500 hover:text-gray-700"
                >
                  Actions
                </button>
              </li>
              <li className="flex items-center">
                <span className="text-gray-400 mx-2">/</span>
                <span className="text-gray-900 font-medium">
                  {currentAction?.title || 'New Action'}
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
                    {currentAction?.title || 'New Action'}
                  </h2>
                  {currentAction && <ActionStatusBadge status={currentAction.status} />}
                </div>
                {!isEditing && currentAction && (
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
              {isNewAction ? (
                <ActionForm
                  onSubmit={handleCreate}
                  onCancel={() => navigate('/actions')}
                />
              ) : isEditing && currentAction ? (
                <ActionForm
                  action={currentAction}
                  onSubmit={handleUpdate}
                  onCancel={() => setIsEditing(false)}
                />
              ) : currentAction ? (
                <>
                  {/* Action Details */}
                  <div className="space-y-6">
                    {/* Description */}
                    <div>
                      <h3 className="text-sm font-medium text-gray-500">Description</h3>
                      <p className="mt-1 text-gray-900 whitespace-pre-wrap">{currentAction.description}</p>
                    </div>

                    {/* Progress Section - Prominent */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h3 className="text-sm font-medium text-gray-700 mb-3">Progress</h3>
                      <div className="flex items-center space-x-3">
                        <div className="flex-1 max-w-md">
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div
                              className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${currentAction.completion_percentage}%` }}
                            />
                          </div>
                        </div>
                        <span className="text-lg font-semibold text-gray-900">
                          {currentAction.completion_percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Details Grid */}
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Status</h3>
                        <p className="mt-1">
                          <ActionStatusBadge status={currentAction.status} />
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Priority</h3>
                        <p className="mt-1 text-gray-900">{currentAction.priority}</p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Assigned To</h3>
                        <p className="mt-1 text-gray-900">
                          {currentAction.assigned_to || 'Unassigned'}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Due Date</h3>
                        <p className="mt-1">
                          {currentAction.due_date ? (
                            <span
                              className={
                                isPast(parseISO(currentAction.due_date)) &&
                                currentAction.status !== 'completed'
                                  ? 'text-red-600 font-medium'
                                  : 'text-gray-900'
                              }
                            >
                              {format(parseISO(currentAction.due_date), 'MMM d, yyyy')}
                              {isPast(parseISO(currentAction.due_date)) &&
                                currentAction.status !== 'completed' && (
                                  <span className="ml-2 text-xs bg-red-100 text-red-800 px-2 py-1 rounded">
                                    OVERDUE
                                  </span>
                                )}
                            </span>
                          ) : (
                            <span className="text-gray-500">No due date set</span>
                          )}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Parent Incident</h3>
                        <p className="mt-1">
                          {parentIncident ? (
                            <button
                              onClick={() => navigate(`/incidents/${parentIncident.id}`)}
                              className="text-primary-600 hover:text-primary-700 hover:underline"
                            >
                              {parentIncident.title}
                            </button>
                          ) : (
                            <span className="text-gray-500">Loading...</span>
                          )}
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
                          {format(new Date(currentAction.created_at), 'MMM d, yyyy')}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium text-gray-500">Updated</h3>
                        <p className="mt-1 text-gray-900">
                          {format(new Date(currentAction.updated_at), 'MMM d, yyyy')}
                        </p>
                      </div>

                      {currentAction.completed_at && (
                        <div>
                          <h3 className="text-sm font-medium text-gray-500">Completed</h3>
                          <p className="mt-1 text-gray-900">
                            {format(new Date(currentAction.completed_at), 'MMM d, yyyy')}
                          </p>
                        </div>
                      )}
                    </div>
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
            <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Action?</h3>
            <p className="text-sm text-gray-500 mb-6">
              Are you sure you want to delete this action? This action cannot be undone.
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
