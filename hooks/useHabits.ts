"use client";

import { useState, useEffect, useCallback } from "react";
import { format, subDays, parseISO } from "date-fns";
import { Habit, CompletionLog } from "@/lib/types";
import {
  getHabits,
  saveHabits,
  getCompletions,
  saveCompletions,
} from "@/lib/storage";

export function useHabits() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [completions, setCompletions] = useState<CompletionLog[]>([]);

  useEffect(() => {
    setHabits(getHabits());
    setCompletions(getCompletions());
  }, []);

  const addHabit = useCallback((habit: Omit<Habit, "id" | "createdAt">) => {
    const newHabit: Habit = {
      ...habit,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setHabits((prev) => {
      const updated = [...prev, newHabit];
      saveHabits(updated);
      return updated;
    });
  }, []);

  const deleteHabit = useCallback((id: string) => {
    setHabits((prev) => {
      const updated = prev.filter((h) => h.id !== id);
      saveHabits(updated);
      return updated;
    });
    setCompletions((prev) => {
      const updated = prev.filter((c) => c.habitId !== id);
      saveCompletions(updated);
      return updated;
    });
  }, []);

  const toggleCompletion = useCallback((habitId: string, date: string) => {
    setCompletions((prev) => {
      const exists = prev.some(
        (c) => c.habitId === habitId && c.date === date
      );
      const updated = exists
        ? prev.filter((c) => !(c.habitId === habitId && c.date === date))
        : [...prev, { habitId, date }];
      saveCompletions(updated);
      return updated;
    });
  }, []);

  const isCompleted = useCallback(
    (habitId: string, date: string) =>
      completions.some((c) => c.habitId === habitId && c.date === date),
    [completions]
  );

  const getStreak = useCallback(
    (habitId: string): number => {
      let streak = 0;
      let current = new Date();
      const today = format(current, "yyyy-MM-dd");
      const completedToday = completions.some(
        (c) => c.habitId === habitId && c.date === today
      );
      if (!completedToday) {
        current = subDays(current, 1);
      }
      while (true) {
        const dateStr = format(current, "yyyy-MM-dd");
        if (completions.some((c) => c.habitId === habitId && c.date === dateStr)) {
          streak++;
          current = subDays(current, 1);
        } else {
          break;
        }
      }
      return streak;
    },
    [completions]
  );

  const getCompletionRate = useCallback(
    (habitId: string): number => {
      const habit = habits.find((h) => h.id === habitId);
      if (!habit) return 0;
      const createdDate = parseISO(habit.createdAt);
      const today = new Date();
      const daysSince =
        Math.floor(
          (today.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24)
        ) + 1;
      const completed = completions.filter((c) => c.habitId === habitId).length;
      return Math.round((completed / daysSince) * 100);
    },
    [habits, completions]
  );

  return {
    habits,
    completions,
    addHabit,
    deleteHabit,
    toggleCompletion,
    isCompleted,
    getStreak,
    getCompletionRate,
  };
}
