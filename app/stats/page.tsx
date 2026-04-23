"use client";

import { useHabits } from "@/hooks/useHabits";
import StreakBadge from "@/components/StreakBadge";

export default function StatsPage() {
  const { habits, getStreak, getCompletionRate } = useHabits();

  return (
    <div className="px-4 pt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">통계</h1>

      {habits.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-24 gap-3 text-center">
          <span className="text-6xl">📊</span>
          <p className="text-gray-500">습관을 추가하면 통계가 나타납니다.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {habits.map((habit) => {
            const streak = getStreak(habit.id);
            const rate = getCompletionRate(habit.id);
            return (
              <div
                key={habit.id}
                className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{habit.emoji}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{habit.name}</p>
                    <StreakBadge streak={streak} />
                  </div>
                  <span className="text-xl font-bold text-indigo-600">{rate}%</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-indigo-500 h-2 rounded-full transition-all"
                    style={{ width: `${rate}%` }}
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1">전체 기간 완료율</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
