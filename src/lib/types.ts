import type { Timestamp } from 'firebase/firestore';

export interface QuizResult {
  id: string;
  playerName: string;
  score: number;
  timeTaken: number; // in milliseconds
  submissionDate: Timestamp | Date | string;
}
