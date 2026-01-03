import { Router, Request, Response } from 'express';
import { z } from 'zod';
import authService from '../services/authService';
import { authenticate, requireRole } from '../middleware/auth';
import { validateBody } from '../middleware/validation';

const router = Router();

// Validation schemas
const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  first_name: z.string().min(1, 'First name is required'),
  last_name: z.string().min(1, 'Last name is required'),
  role: z.enum(['admin', 'supervisor', 'user']),
});

// POST /api/v1/auth/login - Login
router.post('/login', validateBody(loginSchema), async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    const result = await authService.login(email, password);
    if (!result) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: 'Login failed', message: error.message });
  }
});

// POST /api/v1/auth/register - Register new user (Admin only)
router.post(
  '/register',
  authenticate,
  requireRole('admin'),
  validateBody(registerSchema),
  async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await authService.register(req.body);
      res.status(201).json(user);
    } catch (error: any) {
      if (error.message === 'Email already registered') {
        res.status(400).json({ error: error.message });
        return;
      }
      res.status(500).json({ error: 'Registration failed', message: error.message });
    }
  }
);

// GET /api/v1/auth/me - Get current user
router.get('/me', authenticate, async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await authService.getUserById(req.user!.userId);
    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }
    res.json(user);
  } catch (error: any) {
    res.status(500).json({ error: 'Failed to get user', message: error.message });
  }
});

// POST /api/v1/auth/logout - Logout (placeholder for future implementation)
router.post('/logout', authenticate, (_req: Request, res: Response): void => {
  // In future: invalidate refresh token in Redis
  res.json({ message: 'Logged out successfully' });
});

export default router;
