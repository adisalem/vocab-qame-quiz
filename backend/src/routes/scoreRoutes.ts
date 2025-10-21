import express from 'express';
import { authenticate } from '../middleware/auth.js';
import * as scoreController from '../controllers/scoreController.js';

const router = express.Router();

router.get('/leaderboard', authenticate, scoreController.getLeaderboard);
router.get('/user/:userId', authenticate, scoreController.getUserScores);
router.get('/user', authenticate, scoreController.getCurrentUserScores);
router.get('/stats/summary', authenticate, scoreController.getUserStatistics);
router.get('/:id', authenticate, scoreController.getScoreById);
router.post('/', authenticate, scoreController.submitScore);

export default router;
