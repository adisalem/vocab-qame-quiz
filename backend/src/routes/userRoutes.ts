import express from 'express';
import { authenticate } from '../middleware/auth.js';
import * as userController from '../controllers/userController.js';

const router = express.Router();

router.get('/profile', authenticate, userController.getCurrentUserProfile);
router.put('/profile', authenticate, userController.updateCurrentUserProfile);
router.get('/:id', authenticate, userController.getUserProfile);
router.put('/:id', authenticate, userController.updateUserProfile);
router.put('/:id/password', authenticate, userController.changeUserPassword);
router.delete('/:id', authenticate, userController.deleteUserAccount);

export default router;
