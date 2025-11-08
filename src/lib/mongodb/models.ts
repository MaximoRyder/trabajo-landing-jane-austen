import mongoose, { Model, Schema } from "mongoose";

export interface IQuizResult {
  playerName: string;
  score: number;
  timeTaken: number;
  submissionDate: Date;
}

const QuizResultSchema = new Schema<IQuizResult>({
  playerName: {
    type: String,
    required: true,
    trim: true,
    maxlength: 30,
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 10,
  },
  timeTaken: {
    type: Number,
    required: true,
    min: 1,
  },
  submissionDate: {
    type: Date,
    default: Date.now,
    required: true,
  },
});

// Índices para mejorar el rendimiento de las consultas
QuizResultSchema.index({ score: -1, timeTaken: 1 });

export const QuizResult: Model<IQuizResult> =
  mongoose.models.QuizResult ||
  mongoose.model<IQuizResult>("QuizResult", QuizResultSchema);
