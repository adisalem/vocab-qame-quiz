import { Request, Response } from 'express';
import { Question } from '../models/index.js';

export const getQuestions = async (req: Request, res: Response): Promise<void> => {
  try {
    const { difficulty, count } = req.query;

    if (!difficulty) {
      const questions = await Question.find().sort({ createdAt: -1 });
      res.json({
        questions,
        total: questions.length,
      });
      return;
    }

    const validDifficulties = ['easy', 'medium', 'hard'];
    if (!validDifficulties.includes(difficulty as string)) {
      res.status(400).json({
        error: 'Invalid difficulty level',
        validValues: validDifficulties,
      });
      return;
    }

    const questionCount = parseInt(count as string) || 10;
    if (questionCount < 1 || questionCount > 50) {
      res.status(400).json({ error: 'Question count must be between 1 and 50' });
      return;
    }

    const totalQuestions = await Question.countDocuments({ difficulty });

    if (totalQuestions === 0) {
      res.status(404).json({
        error: `No questions found for difficulty: ${difficulty}`,
      });
      return;
    }

    const questions = await Question.aggregate([
      { $match: { difficulty } },
      { $sample: { size: Math.min(questionCount, totalQuestions) } },
    ]);

    res.json({
      questions,
      difficulty,
      count: questions.length,
      total: totalQuestions,
    });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
};

export const getQuestionById = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const question = await Question.findById(id);

    if (!question) {
      res.status(404).json({ error: 'Question not found' });
      return;
    }

    res.json({ question });
  } catch (error) {
    console.error('Get question by ID error:', error);
    res.status(500).json({ error: 'Failed to fetch question' });
  }
};

export const createQuestion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { word, definition, options, correctAnswer, difficulty } = req.body;

    if (!word || !definition || !options || !correctAnswer || !difficulty) {
      res.status(400).json({ error: 'All fields are required' });
      return;
    }

    if (!Array.isArray(options) || options.length !== 4) {
      res.status(400).json({ error: 'Options must be an array of 4 items' });
      return;
    }

    if (!['easy', 'medium', 'hard'].includes(difficulty)) {
      res.status(400).json({ error: 'Difficulty must be easy, medium, or hard' });
      return;
    }

    const existingQuestion = await Question.findOne({ word: word.toLowerCase() });
    if (existingQuestion) {
      res.status(400).json({ error: 'Question with this word already exists' });
      return;
    }

    const question = await Question.create({
      word: word.toLowerCase(),
      definition,
      options,
      correctAnswer,
      difficulty,
    });

    res.status(201).json({
      message: 'Question created successfully',
      question,
    });
  } catch (error) {
    console.error('Create question error:', error);
    res.status(500).json({ error: 'Failed to create question' });
  }
};

export const updateQuestion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { word, options, correctAnswer, difficulty, isActive } = req.body;

    const question = await Question.findById(id);
    if (!question) {
      res.status(404).json({ error: 'Question not found' });
      return;
    }

    if (word) question.word = word.toLowerCase();
    if (options) question.options = options;
    if (correctAnswer) question.correctAnswer = correctAnswer;
    if (difficulty) question.difficulty = difficulty;
    if (isActive !== undefined) question.isActive = isActive;

    await question.save();

    res.json({
      message: 'Question updated successfully',
      question,
    });
  } catch (error) {
    console.error('Update question error:', error);
    res.status(500).json({ error: 'Failed to update question' });
  }
};

export const deleteQuestion = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const question = await Question.findByIdAndDelete(id);

    if (!question) {
      res.status(404).json({ error: 'Question not found' });
      return;
    }

    res.json({
      message: 'Question deleted successfully',
      question,
    });
  } catch (error) {
    console.error('Delete question error:', error);
    res.status(500).json({ error: 'Failed to delete question' });
  }
};

export const getQuestionStats = async (req: Request, res: Response): Promise<void> => {
  try {
    const stats = await Question.aggregate([
      {
        $group: {
          _id: '$difficulty',
          count: { $sum: 1 },
        },
      },
    ]);

    const formattedStats = {
      easy: 0,
      medium: 0,
      hard: 0,
      total: 0,
    };

    stats.forEach((stat) => {
      formattedStats[stat._id as keyof typeof formattedStats] = stat.count;
      formattedStats.total += stat.count;
    });

    res.json(formattedStats);
  } catch (error) {
    console.error('Get question stats error:', error);
    res.status(500).json({ error: 'Failed to fetch question statistics' });
  }
};
