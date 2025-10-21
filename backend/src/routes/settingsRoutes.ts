import express from 'express';
import { authenticate } from '../middleware/auth.js';
import * as settingsController from '../controllers/settingsController.js';

const router = express.Router();

router.get('/', authenticate, settingsController.getUserSettings);
router.put('/', authenticate, settingsController.updateUserSettings);
router.delete('/', authenticate, settingsController.resetUserSettings);

export default router;
