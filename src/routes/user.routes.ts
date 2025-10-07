import { Router } from 'express';
import { getProfile, updateProfile } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: User management endpoints
 */

// Apply authentication middleware to all routes
router.use(authenticate);

router.get('/profile', getProfile);
router.put('/profile', updateProfile);

export default router;