import { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import type { CorrectionResult, Question } from '../types';
import ScoreDisplay from './ScoreDisplay';

interface CorrectionPanelProps {
  result: CorrectionResult;
  question?: Question;
}

export default function CorrectionPanel({ result, question }: CorrectionPanelProps) {
  const [showIdeal, setShowIdeal] = useState(false);

  const rubric = question?.rubric ?? [];

  const getDescription = (kw: string): string => {
    const item = rubric.find(r => r.keyword === kw);
    return item?.description ?? kw;
  };

  const isRequired = (kw: string): boolean => {
    const item = rubric.find(r => r.keyword === kw);
    return item?.required ?? false;
  };

  return (
    <div className="space-y-4 fade-in">
      {/* Score */}
      <div className="flex justify-center">
        <ScoreDisplay score={result.score} />
      </div>

      {/* Feedback text */}
      <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
        <p className="text-slate-300 text-sm leading-relaxed">{result.feedback}</p>
        {result.italianTip && (
          <p className="mt-2 text-slate-400 text-sm italic">{result.italianTip}</p>
        )}
      </div>

      {/* Keywords */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {result.matchedKeywords.length > 0 && (
          <div>
            <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">✓ Erkannte Punkte</p>
            <div className="flex flex-col gap-2">
              {result.matchedKeywords.map(kw => (
                <span key={kw} className="px-3 py-1.5 bg-green-500/15 border border-green-500/35 text-green-300 text-xs rounded-lg leading-snug">
                  ✓ {getDescription(kw)}
                </span>
              ))}
            </div>
          </div>
        )}
        {result.missedKeywords.length > 0 && (
          <div>
            <p className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Fehlende Punkte</p>
            <div className="flex flex-col gap-2">
              {result.missedKeywords.map(kw => {
                const required = isRequired(kw);
                return (
                  <span
                    key={kw}
                    className={`px-3 py-1.5 text-xs rounded-lg leading-snug border ${
                      required
                        ? 'bg-red-500/15 border-red-500/35 text-red-300'
                        : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
                    }`}
                  >
                    {required ? '✗' : '○'} {getDescription(kw)}
                    {!required && <span className="opacity-60"> (Bonuspunkt)</span>}
                  </span>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Exam trap warning */}
      {result.examTrap && (
        <div className="flex gap-3 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
          <AlertTriangle size={16} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-amber-400 text-xs font-semibold uppercase tracking-wider mb-1">Prüfungsfalle</p>
            <p className="text-amber-300 text-sm leading-relaxed">{result.examTrap}</p>
          </div>
        </div>
      )}

      {/* Ideal answer */}
      <div className="border border-slate-700 rounded-lg overflow-hidden">
        <button
          onClick={() => setShowIdeal(!showIdeal)}
          className="w-full flex items-center justify-between px-4 py-3 bg-slate-800 hover:bg-slate-750 text-sm text-slate-300 transition-colors"
          aria-expanded={showIdeal}
        >
          <span className="font-medium">Musterlösung anzeigen</span>
          {showIdeal ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {showIdeal && (
          <div className="p-4 bg-slate-900 border-t border-slate-700">
            <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">{result.idealAnswer}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
