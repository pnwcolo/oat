import { Pool } from 'pg';
import { Kysely, PostgresDialect, Generated } from 'kysely';
import logger from '../utils/logger';

// Database connection pool
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME || 'oat_db',
  user: process.env.DB_USER || 'oat_user',
  password: process.env.DB_PASSWORD || 'oat_password_dev',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Test database connection
pool.on('connect', () => {
  logger.info('Database connection established');
});

pool.on('error', (err: Error) => {
  logger.error('Unexpected database error:', err);
  process.exit(-1);
});

// Kysely database instance
const db = new Kysely<Database>({
  dialect: new PostgresDialect({ pool }),
});

// Type alias for timestamp columns
export type Timestamp = Date;

// Database table interfaces for Kysely
export interface UsersTable {
  id: Generated<number>;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'supervisor' | 'user';
  is_active: boolean;
  auth_provider: string;
  sso_identifier: string | null;
  sso_metadata: any | null;
  last_login_at: Timestamp | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface ProjectsTable {
  id: Generated<number>;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'archived' | 'on_hold';
  owner_id: number | null;
  created_by: number | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface IncidentsTable {
  id: Generated<number>;
  project_id: number;
  title: string;
  description: string;
  incident_type: 'safety' | 'quality' | 'compliance' | 'other';
  severity: 'critical' | 'high' | 'medium' | 'low';
  status: 'open' | 'in_progress' | 'closed' | 'on_hold';
  priority: number;
  reported_by: string | null;
  assigned_to: string | null;
  closed_at: Timestamp | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

export interface ActionsTable {
  id: Generated<number>;
  incident_id: number;
  title: string;
  description: string;
  status: 'not_started' | 'in_progress' | 'completed' | 'cancelled' | 'blocked';
  priority: number;
  assigned_to: string | null;
  due_date: string | null;
  completion_percentage: number;
  completed_at: Timestamp | null;
  created_at: Timestamp;
  updated_at: Timestamp;
}

// Database interface combining all tables
export interface Database {
  users: UsersTable;
  projects: ProjectsTable;
  incidents: IncidentsTable;
  actions: ActionsTable;
  // Future tables (not yet implemented)
  // comments?: CommentsTable;
  // attachments?: AttachmentsTable;
  // audit_logs?: AuditLogsTable;
  // notification_queue?: NotificationQueueTable;
  // reminders?: RemindersTable;
}

export { db, pool };
