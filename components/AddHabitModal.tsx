"use client";

import { useState } from "react";

const EMOJIS = ["💪", "📚", "🏃", "🧘", "💧", "🥗", "😴", "✍️", "🎨", "🎵"];
const COLORS = [
  { key: "indigo", label: "남색", cls: "bg-indigo-400" },
  { key: "rose", label: "분홍", cls: "bg-rose-400" },
  { key: "emerald", label: "초록", cls: "bg-emerald-400" },
  { key: "amber", label: "노랑", cls: "bg-amber-400" },
  { key: "violet", label: "보라", cls: "bg-violet-400" },
  { key: "sky", label: "하늘", cls: "bg-sky-400" },
];

interface Props {
  onAdd: (habit: { name: string; emoji: string; color: string }) => void;
  onClose: () => void;
}

export default function AddHabitModal({ onAdd, onClose }: Props) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState("💪");
  const [color, setColor] = useState("indigo");

  const handleSubmit = () => {
    if (!name.trim()) return;
    onAdd({ name: name.trim(), emoji, color });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-end z-50" onClick={onClose}>
      <div
        className="bg-white rounded-t-3xl w-full max-w-md mx-auto p-6 pb-10"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-lg font-bold text-gray-800 mb-4">새 습관 추가</h2>

        <input
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-4 outline-none focus:border-indigo-400"
          placeholder="습관 이름 (예: 물 2L 마시기)"
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoFocus
        />

        <p className="text-xs text-gray-400 mb-2">아이콘</p>
        <div className="flex gap-2 mb-4 flex-wrap">
          {EMOJIS.map((e) => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              className={`text-2xl p-2 rounded-xl border-2 transition-colors ${
                emoji === e ? "border-indigo-400 bg-indigo-50" : "border-transparent"
              }`}
            >
              {e}
            </button>
          ))}
        </div>

        <p className="text-xs text-gray-400 mb-2">색상</p>
        <div className="flex gap-2 mb-6">
          {COLORS.map((c) => (
            <button
              key={c.key}
              onClick={() => setColor(c.key)}
              className={`w-8 h-8 rounded-full ${c.cls} border-4 transition-all ${
                color === c.key ? "border-gray-700 scale-110" : "border-transparent"
              }`}
            />
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!name.trim()}
          className="w-full bg-indigo-500 disabled:bg-gray-200 text-white disabled:text-gray-400 py-3 rounded-xl font-semibold transition-colors"
        >
          추가하기
        </button>
      </div>
    </div>
  );
}
