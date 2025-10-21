import { Request, Response } from 'express';
import { GameSettings } from '../models/index.js';

export const getUserSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    let settings = await GameSettings.findOne({ userId: req.user!.id });

    if (!settings) {
      settings = await GameSettings.create({
        userId: req.user!.id,
        questionsPerGame: 10,
        timerDuration: 10,
        unlockThreshold: 2000,
      });
    }

    res.json({
      settings: {
        questionsPerGame: settings.questionsPerGame,
        timerDuration: settings.timerDuration,
        unlockThreshold: settings.unlockThreshold,
      },
    });
  } catch (error) {
    console.error('Get user settings error:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

export const updateUserSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const { questionsPerGame, timerDuration, unlockThreshold } = req.body;

    if (questionsPerGame !== undefined) {
      if (questionsPerGame < 5 || questionsPerGame > 50) {
        res.status(400).json({ error: 'Questions per game must be between 5 and 50' });
        return;
      }
    }

    if (timerDuration !== undefined) {
      if (timerDuration < 5 || timerDuration > 60) {
        res.status(400).json({ error: 'Timer duration must be between 5 and 60 seconds' });
        return;
      }
    }

    if (unlockThreshold !== undefined) {
      if (unlockThreshold < 100 || unlockThreshold > 10000) {
        res.status(400).json({ error: 'Unlock threshold must be between 100 and 10000' });
        return;
      }
    }

    let settings = await GameSettings.findOne({ userId: req.user!.id });

    if (!settings) {
      settings = await GameSettings.create({
        userId: req.user!.id,
        questionsPerGame: questionsPerGame || 10,
        timerDuration: timerDuration || 10,
        unlockThreshold: unlockThreshold || 2000,
      });
    } else {
      if (questionsPerGame !== undefined) settings.questionsPerGame = questionsPerGame;
      if (timerDuration !== undefined) settings.timerDuration = timerDuration;
      if (unlockThreshold !== undefined) settings.unlockThreshold = unlockThreshold;
      await settings.save();
    }

    res.json({
      message: 'Settings updated successfully',
      settings: {
        questionsPerGame: settings.questionsPerGame,
        timerDuration: settings.timerDuration,
        unlockThreshold: settings.unlockThreshold,
      },
    });
  } catch (error) {
    console.error('Update user settings error:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
};

export const resetUserSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    await GameSettings.findOneAndDelete({ userId: req.user!.id });

    const defaultSettings = await GameSettings.create({
      userId: req.user!.id,
      questionsPerGame: 10,
      timerDuration: 10,
      unlockThreshold: 2000,
    });

    res.json({
      message: 'Settings reset to default',
      settings: {
        questionsPerGame: defaultSettings.questionsPerGame,
        timerDuration: defaultSettings.timerDuration,
        unlockThreshold: defaultSettings.unlockThreshold,
      },
    });
  } catch (error) {
    console.error('Reset user settings error:', error);
    res.status(500).json({ error: 'Failed to reset settings' });
  }
};
