interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'danger' | 'warning' | 'info' | 'gray' | 'blue';
  className?: string;
}

export function Badge({ children, variant = 'gray', className = '' }: BadgeProps) {
  const variantClasses = {
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    gray: 'bg-gray-100 text-gray-800',
    blue: 'bg-blue-100 text-blue-800',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}

// Helper functions for specific status badges
export function ProjectStatusBadge({ status }: { status: 'active' | 'archived' | 'completed' }) {
  const variantMap = {
    active: 'success' as const,
    archived: 'gray' as const,
    completed: 'blue' as const,
  };

  return <Badge variant={variantMap[status]}>{status}</Badge>;
}

export function IncidentSeverityBadge({ severity }: { severity: 'critical' | 'high' | 'medium' | 'low' }) {
  const variantMap = {
    critical: 'danger' as const,
    high: 'warning' as const,
    medium: 'info' as const,
    low: 'success' as const,
  };

  return <Badge variant={variantMap[severity]}>{severity}</Badge>;
}

export function IncidentStatusBadge({ status }: { status: 'open' | 'in_progress' | 'closed' | 'on_hold' }) {
  const variantMap = {
    open: 'info' as const,
    in_progress: 'warning' as const,
    closed: 'gray' as const,
    on_hold: 'gray' as const,
  };

  return <Badge variant={variantMap[status]}>{status.replace('_', ' ')}</Badge>;
}

export function ActionStatusBadge({ status }: { status: 'not_started' | 'in_progress' | 'completed' | 'cancelled' | 'blocked' }) {
  const variantMap = {
    not_started: 'gray' as const,
    in_progress: 'info' as const,
    completed: 'success' as const,
    cancelled: 'gray' as const,
    blocked: 'danger' as const,
  };

  return <Badge variant={variantMap[status]}>{status.replace('_', ' ')}</Badge>;
}
