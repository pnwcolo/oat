import { Router } from 'express';
import authRoutes from './authRoutes';

const router = Router();

// Mount routes
router.use('/auth', authRoutes);

// Future routes
// router.use('/users', userRoutes);
// router.use('/projects', projectRoutes);
// router.use('/incidents', incidentRoutes);
// router.use('/actions', actionRoutes);

export default router;
