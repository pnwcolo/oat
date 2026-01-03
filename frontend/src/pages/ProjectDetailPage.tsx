import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProjects } from '../store/projectContext';
import { useAuth } from '../store/authContext';
import { Button } from '../components/common/Button';
import { ProjectStatusBadge } from '../components/common/Badge';
import { ProjectForm } from '../components/projects/ProjectForm';
import { Card, CardHeader, CardBody } from '../components/common/Card';
import { format } from 'date-fns';

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { currentProject, loading, error, loadProject, createProject, updateProject, deleteProject } = useProjects();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isNewProject = id === 'new';

  useEffect(() => {
    if (id && id !== 'new') {
      loadProject(id);
    }
  }, [id]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleCreate = async (data: any) => {
    await createProject(data);
    navigate('/projects');
  };

  const handleUpdate = async (data: any) => {
    if (currentProject) {
      await updateProject(currentProject.id, data);
      setIsEditing(false);
      loadProject(currentProject.id); // Reload to show updated data
    }
  };

  const handleDelete = async () => {
    if (currentProject) {
      await deleteProject(currentProject.id);
      navigate('/projects');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (error || (!isNewProject && !currentProject)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Not Found</h2>
          <p className="text-gray-600 mb-4">{error || 'The project you are looking for does not exist.'}</p>
          <Button onClick={() => navigate('/projects')}>Back to Projects</Button>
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
                  className="text-primary-600 border-b-2 border-primary-600 px-3 py-2 text-sm font-medium"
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
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="px-4 sm:px-0 mb-4">
          <nav className="flex text-sm text-gray-500">
            <button onClick={() => navigate('/projects')} className="hover:text-gray-700">
              Projects
            </button>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{currentProject?.name || 'Project Details'}</span>
          </nav>
        </div>

        {/* Project Details or Edit Form */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <h2 className="text-2xl font-bold text-gray-900">{currentProject?.name}</h2>
                {currentProject && <ProjectStatusBadge status={currentProject.status} />}
              </div>
              {!isEditing && currentProject && (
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
            {isNewProject ? (
              <ProjectForm
                onSubmit={handleCreate}
                onCancel={() => navigate('/projects')}
              />
            ) : isEditing && currentProject ? (
              <ProjectForm
                project={currentProject}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)}
              />
            ) : currentProject ? (
              <div className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Description</h3>
                  <p className="mt-1 text-gray-900">{currentProject.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Status</h3>
                    <p className="mt-1">
                      <ProjectStatusBadge status={currentProject.status} />
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Owner</h3>
                    <p className="mt-1 text-gray-900">{user?.first_name} {user?.last_name}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Created</h3>
                    <p className="mt-1 text-gray-900">
                      {format(new Date(currentProject.created_at), 'MMM d, yyyy')}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium text-gray-500">Last Updated</h3>
                    <p className="mt-1 text-gray-900">
                      {format(new Date(currentProject.updated_at), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Incidents</h3>
                  <p className="text-gray-500 text-sm">
                    Incident management will be available once the Incidents feature is implemented.
                  </p>
                </div>
              </div>
            ) : null}
          </CardBody>
        </Card>

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Delete Project?</h3>
              <p className="text-sm text-gray-500 mb-6">
                Are you sure you want to delete this project? This action cannot be undone.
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
      </main>
    </div>
  );
}
