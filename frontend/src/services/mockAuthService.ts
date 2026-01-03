import { LoginCredentials, LoginResponse, User } from '../types/user';

// Mock user data
const mockUser: User = {
  id: '1',
  email: 'admin@oat.local',
  first_name: 'Admin',
  last_name: 'User',
  role: 'admin',
  is_active: true,
  last_login_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
};

// Mock authentication service for demo without backend
class MockAuthService {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Check credentials
    if (credentials.email === 'admin@oat.local' && credentials.password === 'admin123') {
      const mockTokens = {
        accessToken: 'mock-access-token-' + Date.now(),
        refreshToken: 'mock-refresh-token-' + Date.now(),
        user: mockUser,
      };

      // Store tokens
      localStorage.setItem('accessToken', mockTokens.accessToken);
      localStorage.setItem('refreshToken', mockTokens.refreshToken);

      return mockTokens;
    }

    throw new Error('Invalid email or password');
  }

  async logout(): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Clear tokens
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  async getCurrentUser(): Promise<User> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const token = localStorage.getItem('accessToken');
    if (!token) {
      throw new Error('Not authenticated');
    }

    return mockUser;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('accessToken');
  }

  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }
}

export default new MockAuthService();
