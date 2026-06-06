import type { Question } from '../types';
import { DIFF_LABEL_COLOR } from './DifficultySelector';
import { MODEL_LABELS } from './ModelSelector';

interface QuestionCardProps {
  question: Question;
  userAnswer: string;
  onAnswerChange: (a: string) => void;
  submitted: boolean;
}

const LEVEL_LABEL = ['', 'Stufe 1', 'Stufe 2', 'Stufe 3', 'Stufe 4'];

const FORMAT_COLORS: Record<string, string> = {
  open: 'bg-blue-600/20 text-blue-400 border-blue-600/30',
  calculation: 'bg-purple-600/20 text-purple-400 border-purple-600/30',
  theory: 'bg-cyan-600/20 text-cyan-400 border-cyan-600/30',
  'a-frage': 'bg-amber-600/20 text-amber-400 border-amber-600/30',
  'k-prim': 'bg-orange-600/20 text-orange-400 border-orange-600/30',
};

const FORMAT_LABEL: Record<string, string> = {
  open: 'Offene Frage',
  calculation: 'Berechnung',
  theory: 'Theorie',
  'a-frage': 'A-Frage',
  'k-prim': 'K-Prim',
};

export default function QuestionCard({ question, userAnswer, onAnswerChange, submitted }: QuestionCardProps) {
  const isRM = question.model.startsWith('RM');

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 space-y-5 fade-in">
      {/* Metadata badges */}
      <div className="flex flex-wrap gap-2">
        <span className={`px-2 py-1 text-xs rounded border font-medium ${isRM ? 'bg-purple-600/20 text-purple-400 border-purple-600/30' : 'bg-blue-600/20 text-blue-400 border-blue-600/30'}`}>
          {MODEL_LABELS[question.model]}
        </span>
        <span className={`px-2 py-1 text-xs rounded border font-medium ${DIFF_LABEL_COLOR[question.difficulty]}`}>
          {question.difficulty.charAt(0).toUpperCase() + question.difficulty.slice(1)}
        </span>
        <span className="px-2 py-1 text-xs rounded border font-medium bg-slate-700 text-slate-300 border-slate-600">
          {LEVEL_LABEL[question.level]}
        </span>
        <span className={`px-2 py-1 text-xs rounded border font-medium ${FORMAT_COLORS[question.format]}`}>
          {FORMAT_LABEL[question.format]}
        </span>
      </div>

      {/* Question text */}
      <div className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">
        {question.text.replace(/\[OUTPUT_\w+\]/g, '[Modell-Output — siehe unten]')}
      </div>

      {/* Context output block */}
      {question.context && !question.context.startsWith('[OUTPUT_') && (
        <div className="terminal-block text-xs leading-relaxed">
          <p className="text-amber-400 mb-2 font-semibold">// lmer Output</p>
          {question.context}
        </div>
      )}

      {/* Input area */}
      {!submitted && (
        <div className="space-y-3">
          {question.format === 'open' || question.format === 'theory' || question.format === 'calculation' ? (
            <textarea
              value={userAnswer}
              onChange={e => onAnswerChange(e.target.value)}
              rows={6}
              placeholder="Ihre Antwort auf Deutsch..."
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-y"
              aria-label="Antwort eingeben"
            />
          ) : question.format === 'a-frage' ? (
            <AFrageInput
              options={question.options ?? []}
              value={userAnswer}
              onChange={onAnswerChange}
            />
          ) : question.format === 'k-prim' ? (
            <KPrimInput
              options={question.options ?? []}
              value={userAnswer}
              onChange={onAnswerChange}
            />
          ) : null}
        </div>
      )}
    </div>
  );
}

function AFrageInput({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2" role="radiogroup" aria-label="Antwortoptionen">
      {options.map((opt, idx) => (
        <label
          key={idx}
          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
            value === String(idx)
              ? 'border-amber-500 bg-amber-500/10'
              : 'border-slate-700 bg-slate-900 hover:border-slate-500'
          }`}
        >
          <input
            type="radio"
            name="a-frage"
            value={String(idx)}
            checked={value === String(idx)}
            onChange={() => onChange(String(idx))}
            className="mt-0.5 accent-amber-500"
            aria-label={`Option ${opt}`}
          />
          <span className="text-slate-300 text-sm leading-relaxed">{opt}</span>
        </label>
      ))}
    </div>
  );
}

function KPrimInput({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2" role="radiogroup" aria-label="K-Prim Optionen">
      {options.map((opt, idx) => (
        <label
          key={idx}
          className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
            value === String(idx)
              ? 'border-amber-500 bg-amber-500/10'
              : 'border-slate-700 bg-slate-900 hover:border-slate-500'
          }`}
        >
          <input
            type="radio"
            name="k-prim"
            value={String(idx)}
            checked={value === String(idx)}
            onChange={() => onChange(String(idx))}
            className="mt-0.5 accent-amber-500"
            aria-label={`Kombination ${idx + 1}`}
          />
          <span className="text-slate-300 text-sm leading-relaxed font-mono">{opt}</span>
        </label>
      ))}
    </div>
  );
}
