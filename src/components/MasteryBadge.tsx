import { Lock, Unlock } from 'lucide-react';

interface MasteryBadgeProps {
  label: string;
  unlocked: boolean;
}

export default function MasteryBadge({ label, unlocked }: MasteryBadgeProps) {
  return (
    <div
      className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium border transition-colors ${
        unlocked
          ? 'bg-amber-500/20 border-amber-500/50 text-amber-400'
          : 'bg-slate-800 border-slate-700 text-slate-500'
      }`}
    >
      {unlocked ? <Unlock size={11} /> : <Lock size={11} />}
      {label}
    </div>
  );
}
