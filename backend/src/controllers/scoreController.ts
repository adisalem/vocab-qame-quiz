import { Request, Response } from 'express';
import { Score } from '../models/index.js';

export const submitScore = async (req: Request, res: Response): Promise<void> => {
  try {
    const { difficulty, totalQuestions, correctAnswers, totalPoints } = req.body;

    if (!difficulty || !totalQuestions || correctAnswers === undefined || totalPoints === undefined) {
      console.log('Missing fields:', { difficulty, totalQuestions, correctAnswers, totalPoints });
      res.status(400).json({ 
        error: 'All fields are required',
        received: { difficulty, totalQuestions, correctAnswers, totalPoints }
      });
      return;
    }

    if (!['easy', 'medium', 'hard'].includes(difficulty)) {
      res.status(400).json({ error: 'Invalid difficulty level' });
      return;
    }

    const score = await Score.create({
      userId: req.user!.id,
      difficulty,
      totalQuestions,
      correctAnswers,
      totalPoints,
      answers: [],
    });

    const populatedScore = await Score.findById(score._id).populate('userId', 'firstName lastName email');

    res.status(201).json({
      message: 'Score saved successfully',
      score: populatedScore,
    });
  } catch (error) {
    console.error('Submit score error:', error);
    res.status(500).json({ error: 'Failed to save score' });
  }
};

export const getLeaderboard = async (req: Request, res: Response): Promise<void> => {
  try {
    const { difficulty, period, limit = 10 } = req.query;

    const query: any = { userId: { $exists: true, $ne: null } };

    if (difficulty && difficulty !== 'all') {
      query.difficulty = difficulty;
    }

    if (period) {
      const now = new Date();
      let startDate: Date;

      switch (period) {
        case 'today':
          startDate = new Date(now.setHours(0, 0, 0, 0));
          break;
        case 'week':
          startDate = new Date(now.setDate(now.getDate() - 7));
          break;
        case 'month':
          startDate = new Date(now.setMonth(now.getMonth() - 1));
          break;
        default:
          startDate = new Date(0);
      }

      query.completedAt = { $gte: startDate };
    }

    const allScores = await Score.find(query)
      .populate('userId', 'firstName lastName email')
      .sort({ totalPoints: -1, completedAt: -1 })
      .limit(Number(limit) * 2);

    const scores = allScores.filter(score => score.userId !== null).slice(0, Number(limit));

    res.json({
      leaderboard: scores,
      count: scores.length,
      filters: { difficulty, period, limit },
    });
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
};

export const getCurrentUserScores = async (req: Request, res: Response): Promise<void> => {
  try {
    const scores = await Score.find({ userId: req.user!.id })
      .sort({ completedAt: -1 })
      .select('-answers');

    const totalGames = scores.length;
    const totalCorrect = scores.reduce((sum, score) => sum + score.correctAnswers, 0);
    const totalQuestions = scores.reduce((sum, score) => sum + score.totalQuestions, 0);
    const averageScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const bestScore = scores.length > 0 ? Math.max(...scores.map((s) => s.totalPoints)) : 0;

    res.json({
      scores,
      stats: {
        totalGames,
        totalCorrect,
        totalQuestions,
        averageScore,
        bestScore,
      },
    });
  } catch (error) {
    console.error('Get current user scores error:', error);
    res.status(500).json({ error: 'Failed to fetch user scores' });
  }
};

export const getUserScores = async (req: Request, res: Response): Promise<void> => {
  try {
    const { userId } = req.params;

    if (req.user!.id !== userId && req.user!.role !== 'admin') {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    const scores = await Score.find({ userId: userId })
      .sort({ completedAt: -1 })
      .populate('userId', 'firstName lastName email')
      .select('-answers');

    const totalGames = scores.length;
    const totalCorrect = scores.reduce((sum, score) => sum + score.correctAnswers, 0);
    const totalQuestions = scores.reduce((sum, score) => sum + score.totalQuestions, 0);
    const averageScore = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    const bestScore = scores.length > 0 ? Math.max(...scores.map((s) => s.totalPoints)) : 0;

    res.json({
      scores,
      statistics: {
        totalGames,
        totalCorrect,
        totalQuestions,
        averageScore,
        bestScore,
      },
    });
  } catch (error) {
    console.error('Get user scores error:', error);
    res.status(500).json({ error: 'Failed to fetch user scores' });
  }
};

export const getScoreById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const score = await Score.findById(id).populate('userId', 'firstName lastName email');

    if (!score) {
      res.status(404).json({ error: 'Score not found' });
      return;
    }

    if (score.userId.toString() !== req.user!.id && req.user!.role !== 'admin') {
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    res.json({ score });
  } catch (error) {
    console.error('Get score by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch score' });
  }
};

export const getUserStatistics = async (req: Request, res: Response): Promise<void> => {
  try {
    const scores = await Score.find({ userId: req.user!.id });

    const totalGames = scores.length;
    const totalCorrect = scores.reduce((sum, score) => sum + score.correctAnswers, 0);
    const totalQuestions = scores.reduce((sum, score) => sum + score.totalQuestions, 0);

    const byDifficulty = {
      easy: { games: 0, correct: 0, total: 0, points: 0 },
      medium: { games: 0, correct: 0, total: 0, points: 0 },
      hard: { games: 0, correct: 0, total: 0, points: 0 },
    };

    scores.forEach((score) => {
      const diff = score.difficulty as keyof typeof byDifficulty;
      byDifficulty[diff].games++;
      byDifficulty[diff].correct += score.correctAnswers;
      byDifficulty[diff].total += score.totalQuestions;
      byDifficulty[diff].points += score.totalPoints;
    });

    const statistics = {
      overall: {
        totalGames,
        totalCorrect,
        totalQuestions,
        averageScore: totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0,
      },
      byDifficulty: Object.entries(byDifficulty).reduce((acc, [key, value]) => {
        acc[key] = {
          ...value,
          averageScore: value.total > 0 ? Math.round((value.correct / value.total) * 100) : 0,
          averagePoints: value.games > 0 ? Math.round(value.points / value.games) : 0,
        };
        return acc;
      }, {} as any),
    };

    res.json(statistics);
  } catch (error) {
    console.error('Get user statistics error:', error);
    res.status(500).json({ error: 'Failed to fetch statistics' });
  }
};
