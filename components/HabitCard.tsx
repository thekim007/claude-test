"use client";

import { Habit } from "@/lib/types";

interface Props {
  habit: Habit;
  completed: boolean;
  streak: number;
  onToggle: () => void;
}

const colorMap: Record<string, string> = {
  indigo: "bg-indigo-100 border-indigo-300",
  rose: "bg-rose-100 border-rose-300",
  emerald: "bg-emerald-100 border-emerald-300",
  amber: "bg-amber-100 border-amber-300",
  violet: "bg-violet-100 border-violet-300",
  sky: "bg-sky-100 border-sky-300",
};

export default function HabitCard({ habit, completed, streak, onToggle }: Props) {
  const colorClass = colorMap[habit.color] ?? "bg-gray-100 border-gray-300";
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
        completed ? "opacity-60" : ""
      } ${colorClass}`}
    >
      <span className="text-3xl">{habit.emoji}</span>
      <div className="flex-1">
        <p className={`font-semibold text-gray-800 ${completed ? "line-through" : ""}`}>
          {habit.name}
        </p>
        {streak > 0 && (
          <p className="text-xs text-orange-500 font-medium">🔥 {streak}일 연속</p>
        )}
      </div>
      <button
        onClick={onToggle}
        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors ${
          completed
            ? "bg-indigo-500 border-indigo-500 text-white"
            : "border-gray-300 bg-white"
        }`}
      >
        {completed && "✓"}
      </button>
    </div>
  );
}
