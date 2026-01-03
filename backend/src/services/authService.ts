import userRepository from '../repositories/userRepository';
import { CreateUserInput, UserPublic } from '../models/User';
import { generateAccessToken, generateRefreshToken } from '../utils/jwt';
import logger from '../utils/logger';

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: UserPublic;
}

export class AuthService {
  async login(email: string, password: string): Promise<LoginResponse | null> {
    try {
      // Find user by email
      const user = await userRepository.findByEmail(email);
      if (!user) {
        logger.warn(`Login attempt with non-existent email: ${email}`);
        return null;
      }

      // Check if user is active
      if (!user.is_active) {
        logger.warn(`Login attempt with inactive account: ${email}`);
        return null;
      }

      // Verify password
      const isPasswordValid = await userRepository.verifyPassword(user, password);
      if (!isPasswordValid) {
        logger.warn(`Login attempt with invalid password: ${email}`);
        return null;
      }

      // Update last login
      await userRepository.updateLastLogin(user.id);

      // Generate tokens
      const accessToken = generateAccessToken(user);
      const refreshToken = generateRefreshToken(user);

      // Return user info without password
      const userPublic: UserPublic = {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        is_active: user.is_active,
        last_login_at: user.last_login_at,
        created_at: user.created_at,
      };

      logger.info(`User logged in successfully: ${email}`);
      return {
        accessToken,
        refreshToken,
        user: userPublic,
      };
    } catch (error) {
      logger.error('Login error:', error);
      throw error;
    }
  }

  async register(input: CreateUserInput): Promise<UserPublic> {
    try {
      // Check if email already exists
      const existingUser = await userRepository.findByEmail(input.email);
      if (existingUser) {
        throw new Error('Email already registered');
      }

      // Create user
      const user = await userRepository.create(input);

      // Return user info without password
      const userPublic: UserPublic = {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        is_active: user.is_active,
        last_login_at: user.last_login_at,
        created_at: user.created_at,
      };

      logger.info(`New user registered: ${user.email}`);
      return userPublic;
    } catch (error) {
      logger.error('Registration error:', error);
      throw error;
    }
  }

  async getUserById(userId: string): Promise<UserPublic | null> {
    try {
      const user = await userRepository.findById(userId);
      if (!user) {
        return null;
      }

      return {
        id: user.id,
        email: user.email,
        first_name: user.first_name,
        last_name: user.last_name,
        role: user.role,
        is_active: user.is_active,
        last_login_at: user.last_login_at,
        created_at: user.created_at,
      };
    } catch (error) {
      logger.error('Error getting user by ID:', error);
      throw error;
    }
  }
}

export default new AuthService();
