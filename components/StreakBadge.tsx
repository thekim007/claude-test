interface Props {
  streak: number;
}

export default function StreakBadge({ streak }: Props) {
  if (streak === 0) return <span className="text-xs text-gray-400">연속 없음</span>;
  return (
    <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 text-xs font-bold px-2 py-0.5 rounded-full">
      🔥 {streak}일 연속
    </span>
  );
}
