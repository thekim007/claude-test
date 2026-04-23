export interface Habit {
  id: string;
  name: string;
  emoji: string;
  color: string;
  createdAt: string;
}

export interface CompletionLog {
  habitId: string;
  date: string; // "YYYY-MM-DD"
}
