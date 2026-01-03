export interface User {
  id: string;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'supervisor' | 'user';
  is_active: boolean;
  auth_provider: string;
  sso_identifier: string | null;
  sso_metadata: any | null;
  last_login_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export interface CreateUserInput {
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'supervisor' | 'user';
}

export interface UpdateUserInput {
  email?: string;
  first_name?: string;
  last_name?: string;
  role?: 'admin' | 'supervisor' | 'user';
  is_active?: boolean;
}

export interface UserPublic {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'supervisor' | 'user';
  is_active: boolean;
  last_login_at: Date | null;
  created_at: Date;
}
