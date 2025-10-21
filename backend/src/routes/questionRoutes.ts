import express from 'express';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import * as questionController from '../controllers/questionController.js';

const router = express.Router();

router.get('/stats/counts', authenticate, questionController.getQuestionStats);
router.get('/', authenticate, questionController.getQuestions);
router.get('/:id', authenticate, questionController.getQuestionById);
router.post('/', authenticate, requireAdmin, questionController.createQuestion);
router.put('/:id', authenticate, requireAdmin, questionController.updateQuestion);
router.delete('/:id', authenticate, requireAdmin, questionController.deleteQuestion);

export default router;
