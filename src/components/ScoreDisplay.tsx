import { useEffect, useState } from 'react';

interface ScoreDisplayProps {
  score: number;
}

export default function ScoreDisplay({ score }: ScoreDisplayProps) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    setDisplayed(0);
    const steps = 20;
    const increment = score / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayed(score);
        clearInterval(interval);
      } else {
        setDisplayed(Math.round(current * 10) / 10);
      }
    }, 20);
    return () => clearInterval(interval);
  }, [score]);

  const color =
    score >= 7
      ? 'text-green-400'
      : score >= 4
      ? 'text-yellow-400'
      : 'text-red-400';

  const bgColor =
    score >= 7
      ? 'bg-green-400/10 border-green-400/30'
      : score >= 4
      ? 'bg-yellow-400/10 border-yellow-400/30'
      : 'bg-red-400/10 border-red-400/30';

  return (
    <div className={`inline-flex flex-col items-center px-6 py-4 rounded-xl border score-animate ${bgColor}`}>
      <span className={`text-5xl font-bold font-mono ${color}`}>
        {displayed.toFixed(1)}
      </span>
      <span className="text-slate-400 text-sm mt-1">/ 10 Punkten</span>
    </div>
  );
}
