import type { DifficultyLevel } from '../types';

const DIFFICULTIES: { value: DifficultyLevel; label: string; color: string }[] = [
  { value: 'leicht', label: 'Leicht', color: 'bg-green-600 hover:bg-green-500' },
  { value: 'mittel', label: 'Mittel', color: 'bg-yellow-600 hover:bg-yellow-500' },
  { value: 'schwer', label: 'Schwer', color: 'bg-orange-600 hover:bg-orange-500' },
  { value: 'prüfungsnah', label: 'Prüfungsnah', color: 'bg-red-600 hover:bg-red-500' },
];

const DIFF_ACTIVE: Record<DifficultyLevel, string> = {
  leicht: 'ring-2 ring-green-400',
  mittel: 'ring-2 ring-yellow-400',
  schwer: 'ring-2 ring-orange-400',
  prüfungsnah: 'ring-2 ring-red-400',
};

interface DifficultySelectorProps {
  value: DifficultyLevel;
  onChange: (d: DifficultyLevel) => void;
}

export default function DifficultySelector({ value, onChange }: DifficultySelectorProps) {
  return (
    <div className="flex gap-2 flex-wrap" role="group" aria-label="Schwierigkeitsgrad wählen">
      {DIFFICULTIES.map(d => (
        <button
          key={d.value}
          onClick={() => onChange(d.value)}
          className={`px-3 py-1.5 text-xs font-medium rounded-full text-white transition-all ${d.color} ${value === d.value ? DIFF_ACTIVE[d.value] : 'opacity-60'}`}
          aria-pressed={value === d.value}
        >
          {d.label}
        </button>
      ))}
    </div>
  );
}

export const DIFF_LABEL_COLOR: Record<DifficultyLevel, string> = {
  leicht: 'bg-green-600/20 text-green-400 border-green-600/30',
  mittel: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/30',
  schwer: 'bg-orange-600/20 text-orange-400 border-orange-600/30',
  prüfungsnah: 'bg-red-600/20 text-red-400 border-red-600/30',
};
