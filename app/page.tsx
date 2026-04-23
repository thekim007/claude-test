"use client";

import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useHabits } from "@/hooks/useHabits";
import HabitCard from "@/components/HabitCard";
import Link from "next/link";

export default function HomePage() {
  const { habits, toggleCompletion, isCompleted, getStreak } = useHabits();
  const today = format(new Date(), "yyyy-MM-dd");
  const todayLabel = format(new Date(), "M월 d일 (EEE)", { locale: ko });
  const completedCount = habits.filter((h) => isCompleted(h.id, today)).length;

  return (
    <div className="px-4 pt-8">
      <div className="mb-6">
        <p className="text-sm text-gray-400">{todayLabel}</p>
        <h1 className="text-2xl font-bold text-gray-800">오늘의 습관</h1>
        {habits.length > 0 && (
          <p className="text-sm text-indigo-500 mt-1">
            {completedCount}/{habits.length} 완료
          </p>
        )}
      </div>

      {habits.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-24 gap-4 text-center">
          <span className="text-6xl">🌱</span>
          <p className="text-gray-500">아직 습관이 없어요.</p>
          <Link
            href="/habits"
            className="bg-indigo-500 text-white px-6 py-2 rounded-full text-sm font-medium"
          >
            첫 습관 추가하기
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              completed={isCompleted(habit.id, today)}
              streak={getStreak(habit.id)}
              onToggle={() => toggleCompletion(habit.id, today)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
