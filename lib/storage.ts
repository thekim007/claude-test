import { Habit, CompletionLog } from "./types";

const HABITS_KEY = "habits";
const COMPLETIONS_KEY = "completions";

export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(HABITS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(HABITS_KEY, JSON.stringify(habits));
}

export function getCompletions(): CompletionLog[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(COMPLETIONS_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function saveCompletions(logs: CompletionLog[]): void {
  localStorage.setItem(COMPLETIONS_KEY, JSON.stringify(logs));
}
