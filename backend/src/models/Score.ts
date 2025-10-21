import mongoose, { Document, Schema } from 'mongoose';

interface IAnswer {
  questionId: mongoose.Types.ObjectId;
  word: string;
  userAnswer: string | null;
  correctAnswer: string;
  isCorrect: boolean;
  timedOut: boolean;
  timeSpent: number;
  pointsEarned: number;
}

export interface IScore extends Document {
  userId: mongoose.Types.ObjectId;
  difficulty: 'easy' | 'medium' | 'hard';
  totalQuestions: number;
  correctAnswers: number;
  totalPoints: number;
  answers: IAnswer[];
  completedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const answerSchema = new Schema<IAnswer>({
  questionId: {
    type: Schema.Types.ObjectId,
    ref: 'Question',
    required: true,
  },
  word: {
    type: String,
    required: true,
  },
  userAnswer: {
    type: String,
    default: null,
  },
  correctAnswer: {
    type: String,
    required: true,
  },
  isCorrect: {
    type: Boolean,
    required: true,
  },
  timedOut: {
    type: Boolean,
    default: false,
  },
  timeSpent: {
    type: Number,
    required: true,
  },
  pointsEarned: {
    type: Number,
    required: true,
    min: 0,
  },
});

const scoreSchema = new Schema<IScore>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    totalQuestions: {
      type: Number,
      required: true,
      min: 1,
    },
    correctAnswers: {
      type: Number,
      required: true,
      min: 0,
    },
    totalPoints: {
      type: Number,
      required: true,
      min: 0,
    },
    answers: [answerSchema],
    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

scoreSchema.index({ userId: 1, difficulty: 1, totalPoints: -1 });
scoreSchema.index({ totalPoints: -1, completedAt: -1 });
scoreSchema.index({ userId: 1, completedAt: -1 });

const Score = mongoose.model<IScore>('Score', scoreSchema);

export default Score;
