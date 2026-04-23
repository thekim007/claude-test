"use client";

import { useState } from "react";
import { useHabits } from "@/hooks/useHabits";
import AddHabitModal from "@/components/AddHabitModal";

export default function HabitsPage() {
  const { habits, addHabit, deleteHabit } = useHabits();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="px-4 pt-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">습관 관리</h1>
        <button
          onClick={() => setShowModal(true)}
          className="bg-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium"
        >
          + 추가
        </button>
      </div>

      {habits.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-24 gap-3 text-center">
          <span className="text-6xl">📋</span>
          <p className="text-gray-500">관리할 습관을 추가해보세요.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className="flex items-center gap-3 bg-white border border-gray-100 rounded-2xl px-4 py-3 shadow-sm"
            >
              <span className="text-2xl">{habit.emoji}</span>
              <span className="flex-1 font-medium text-gray-800">{habit.name}</span>
              <button
                onClick={() => deleteHabit(habit.id)}
                className="text-gray-300 hover:text-red-400 transition-colors text-lg"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <AddHabitModal
          onAdd={addHabit}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
