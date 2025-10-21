import mongoose, { Document, Schema } from 'mongoose';

export interface IQuestion extends Document {
  word: string;
  difficulty: 'easy' | 'medium' | 'hard';
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  createdBy: mongoose.Types.ObjectId;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const questionSchema = new Schema<IQuestion>(
  {
    word: {
      type: String,
      required: [true, 'Word is required'],
      trim: true,
      unique: true,
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: [true, 'Difficulty is required'],
    },
    options: {
      A: {
        type: String,
        required: [true, 'Option A is required'],
      },
      B: {
        type: String,
        required: [true, 'Option B is required'],
      },
      C: {
        type: String,
        required: [true, 'Option C is required'],
      },
      D: {
        type: String,
        required: [true, 'Option D is required'],
      },
    },
    correctAnswer: {
      type: String,
      enum: ['A', 'B', 'C', 'D'],
      required: [true, 'Correct answer is required'],
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

questionSchema.index({ difficulty: 1, isActive: 1 });

const Question = mongoose.model<IQuestion>('Question', questionSchema);

export default Question;
