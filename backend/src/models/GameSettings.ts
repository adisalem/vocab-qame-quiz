import mongoose, { Document, Schema } from 'mongoose';

export interface IGameSettings extends Document {
  userId: mongoose.Types.ObjectId;
  questionsPerGame: number;
  timerDuration: number;
  unlockThreshold: number;
  createdAt: Date;
  updatedAt: Date;
}

const gameSettingsSchema = new Schema<IGameSettings>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    questionsPerGame: {
      type: Number,
      default: 10,
      min: 5,
      max: 20,
    },
    timerDuration: {
      type: Number,
      default: 10,
      min: 0,
      max: 30,
    },
    unlockThreshold: {
      type: Number,
      default: 2000,
      min: 1000,
      max: 3000,
    },
  },
  {
    timestamps: true,
  }
);

const GameSettings = mongoose.model<IGameSettings>('GameSettings', gameSettingsSchema);

export default GameSettings;
