interface ProgressBarProps {
  value: number; // 0–100
  color?: string;
  height?: string;
  animated?: boolean;
}

export default function ProgressBar({ value, color = 'bg-amber-500', height = 'h-2', animated = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div className={`w-full bg-slate-700 rounded-full overflow-hidden ${height}`}>
      <div
        className={`${color} ${height} rounded-full ${animated ? 'transition-all duration-700 ease-out' : ''}`}
        style={{ width: `${clamped}%` }}
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}
