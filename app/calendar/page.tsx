"use client";

import { useState } from "react";
import { format } from "date-fns";
import { ko } from "date-fns/locale";
import { useHabits } from "@/hooks/useHabits";
import CalendarGrid from "@/components/CalendarGrid";

export default function CalendarPage() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const { habits, completions } = useHabits();

  const prevMonth = () => {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  };

  const label = format(new Date(year, month), "yyyy년 M월", { locale: ko });

  return (
    <div className="px-4 pt-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">달력</h1>
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="text-gray-400 text-xl px-2">‹</button>
        <span className="font-semibold text-gray-700">{label}</span>
        <button onClick={nextMonth} className="text-gray-400 text-xl px-2">›</button>
      </div>
      <CalendarGrid
        year={year}
        month={month}
        habits={habits}
        completions={completions}
      />
    </div>
  );
}
