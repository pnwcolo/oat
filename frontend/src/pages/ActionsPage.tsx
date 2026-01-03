import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useActions } from '../store/actionContext';
import { useAuth } from '../store/authContext';
import { Table } from '../components/common/Table';
import { Button } from '../components/common/Button';
import { ActionStatusBadge } from '../components/common/Badge';
import { format, isPast, parseISO } from 'date-fns';

export function ActionsPage() {
  const { actions, loading, error, loadActions } = useActions();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState<string>('all');

  useEffect(() => {
    loadActions();
  }, []);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const filteredActions = statusFilter === 'all'
    ? actions
    : actions.filter(a => a.status === statusFilter);

  const columns = [
    {
      header: 'Title',
      accessor: 'title',
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (value: string) => <ActionStatusBadge status={value as any} />,
    },
    {
      header: 'Priority',
      accessor: 'priority',
      render: (value: number) => (
        <span className="font-medium text-gray-900">{value}</span>
      ),
    },
    {
      header: 'Progress',
      accessor: 'completion_percentage',
      render: (value: number) => (
        <div className="flex items-center space-x-2">
          <div className="w-full bg-gray-200 rounded-full h-2 max-w-[100px]">
            <div
              className="bg-primary-600 h-2 rounded-full"
              style={{ width: `${value}%` }}
            ></div>
          </div>
          <span className="text-sm text-gray-600">{value}%</span>
        </div>
      ),
    },
    {
      header: 'Due Date',
      accessor: 'due_date',
      render: (value: string | null) => {
        if (!value) return <span className="text-gray-400">No due date</span>;
        const dueDate = parseISO(value);
        const isOverdue = isPast(dueDate);
        return (
          <span className={isOverdue ? 'text-red-600 font-medium' : 'text-gray-900'}>
            {format(dueDate, 'MMM d, yyyy')}
          </span>
        );
      },
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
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
              <Button variant="ghost" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 sm:px-0 mb-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">Actions</h2>
            <Button onClick={() => navigate('/actions/new')}>
              New Action
            </Button>
          </div>
        </div>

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
              onClick={() => setStatusFilter('not_started')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'not_started'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              Not Started
            </button>
            <button
              onClick={() => setStatusFilter('in_progress')}
              className={`px-4 py-2 text-sm rounded-md ${
                statusFilter === 'in_progress'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-700 border border-gray-300'
              }`}
            >
              In Progress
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
          </div>
        </div>

        {error && (
          <div className="px-4 sm:px-0 mb-4">
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="bg-white shadow rounded-lg overflow-hidden">
            <Table
              columns={columns}
              data={filteredActions}
              onRowClick={(action) => navigate(`/actions/${action.id}`)}
            />
          </div>
        )}
      </main>
    </div>
  );
}
