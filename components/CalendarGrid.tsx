"use client";

import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  getDay,
} from "date-fns";
import { ko } from "date-fns/locale";
import { CompletionLog, Habit } from "@/lib/types";

interface Props {
  year: number;
  month: number; // 0-indexed
  habits: Habit[];
  completions: CompletionLog[];
}

const DAY_LABELS = ["일", "월", "화", "수", "목", "금", "토"];

export default function CalendarGrid({ year, month, habits, completions }: Props) {
  const firstDay = startOfMonth(new Date(year, month));
  const lastDay = endOfMonth(new Date(year, month));
  const days = eachDayOfInterval({ start: firstDay, end: lastDay });
  const startOffset = getDay(firstDay);
  const today = format(new Date(), "yyyy-MM-dd");

  return (
    <div>
      <div className="grid grid-cols-7 mb-1">
        {DAY_LABELS.map((d) => (
          <div key={d} className="text-center text-xs text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {Array.from({ length: startOffset }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {days.map((day) => {
          const dateStr = format(day, "yyyy-MM-dd");
          const completed = completions.filter((c) => c.date === dateStr);
          const ratio = habits.length ? completed.length / habits.length : 0;
          const isToday = dateStr === today;

          return (
            <div key={dateStr} className="flex flex-col items-center gap-0.5 py-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                  isToday
                    ? "border-2 border-indigo-500 text-indigo-600 font-bold"
                    : ""
                } ${
                  ratio === 1 && habits.length > 0
                    ? "bg-indigo-500 text-white"
                    : ratio > 0
                    ? "bg-indigo-200 text-indigo-700"
                    : "text-gray-600"
                }`}
              >
                {format(day, "d")}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center gap-3 mt-4 text-xs text-gray-400 justify-center">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" /> 모두 완료</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-indigo-200 inline-block" /> 일부 완료</span>
      </div>
    </div>
  );
}
