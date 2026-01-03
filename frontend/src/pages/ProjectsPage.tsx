import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProjects } from '../store/projectContext';
import { useAuth } from '../store/authContext';
import { Table } from '../components/common/Table';
import { Button } from '../components/common/Button';
import { ProjectStatusBadge } from '../components/common/Badge';
import { format } from 'date-fns';

export function ProjectsPage() {
  const { projects, loading, error, loadProjects } = useProjects();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    loadProjects();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const filteredProjects = statusFilter === 'all'
    ? projects
    : projects.filter(p => p.status === statusFilter);

  const columns = [
    {
      header: 'Name',
      accessor: 'name',
    },
    {
      header: 'Description',
      accessor: 'description',
      render: (value: string) => (
        <span className="text-gray-600 truncate max-w-md block">{value}</span>
      ),
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => <ProjectStatusBadge status={value as any} />,
    },
    {
      header: 'Created',
      accessor: 'created_at',
      render: (value: string) => format(new Date(value), 'MMM d, yyyy'),
    },
  ];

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
        {/* Header */}
        <div className="px-4 sm:px-0 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Projects</h2>
            <Button onClick={() => navigate('/projects/new')}>
              New Project
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="px-4 sm:px-0 mb-4">
          <div className="flex space-x-2">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'active'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setStatusFilter('completed')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'completed'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Completed
            </button>
            <button
              onClick={() => setStatusFilter('archived')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'archived'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Archived
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="px-4 sm:px-0 mb-4">
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          /* Projects Table */
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <Table
              columns={columns}
              data={filteredProjects}
              onRowClick={(project) => navigate(`/projects/${project.id}`)}
            />
          </div>
        )}
      </main>
    </div>
  );
}
