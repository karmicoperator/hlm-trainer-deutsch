import { Trophy, RotateCcw } from 'lucide-react';
import type { ModelType } from '../types';
import type { MasteryState } from '../lib/masterySystem';
import { resetModelMastery, resetAllMastery } from '../lib/masterySystem';
import { MODEL_LABELS } from '../components/ModelSelector';
import ProgressBar from '../components/ProgressBar';
import MasteryBadge from '../components/MasteryBadge';

const ALL_MODELS: ModelType[] = [
  'IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM',
  'RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM',
  'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM',
];

interface MasteryPageProps {
  mastery: MasteryState;
  onMasteryUpdate: (m: MasteryState) => void;
}

const LEVEL_BADGE: Record<number, string> = {
  1: 'bg-slate-700 text-slate-400',
  2: 'bg-blue-700/30 text-blue-400',
  3: 'bg-amber-700/30 text-amber-400',
  4: 'bg-green-700/30 text-green-400',
};

export default function MasteryPage({ mastery, onMasteryUpdate }: MasteryPageProps) {
  const handleReset = (model: ModelType) => {
    if (confirm(`Mastery für ${MODEL_LABELS[model]} zurücksetzen?`)) {
      onMasteryUpdate(resetModelMastery(mastery, model));
    }
  };

  const handleResetAll = () => {
    if (confirm('Gesamten Fortschritt zurücksetzen? Diese Aktion kann nicht rückgängig gemacht werden.')) {
      onMasteryUpdate(resetAllMastery());
    }
  };

  return (
    <div className="space-y-6">
      {/* Header stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 text-center">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Gesamt beantwortet</p>
          <p className="text-3xl font-bold text-amber-400">{mastery.totalQuestionsAnswered}</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 text-center">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Globale Genauigkeit</p>
          <p className="text-3xl font-bold text-amber-400">{mastery.globalAccuracy.toFixed(1)}%</p>
        </div>
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 text-center">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-2">Modelle auf Stufe 4</p>
          <p className="text-3xl font-bold text-amber-400">
            {Object.values(mastery.models).filter(m => m.currentLevel === 4).length}/13
          </p>
        </div>
      </div>

      {/* Model cards */}
      <div>
        <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-3 flex items-center gap-2">
          <Trophy size={16} className="text-amber-400" /> Modell-Übersicht
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {ALL_MODELS.map(model => {
            const m = mastery.models[model];
            const isRM = model.startsWith('RM');
            return (
              <div key={model} className="bg-slate-800 border border-slate-700 rounded-xl p-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className={`text-xs font-semibold ${isRM ? 'text-purple-400' : 'text-blue-400'}`}>
                      {isRM ? 'Messwiederholung' : 'Standard HLM'}
                    </p>
                    <p className="text-slate-200 text-sm font-medium mt-0.5">{MODEL_LABELS[model]}</p>
                  </div>
                  <span className={`px-2 py-0.5 text-xs rounded-full font-medium ${LEVEL_BADGE[m.currentLevel]}`}>
                    Stufe {m.currentLevel}
                  </span>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>Mastery</span>
                    <span>{m.score.toFixed(0)}%</span>
                  </div>
                  <ProgressBar
                    value={m.score}
                    color={m.score >= 75 ? 'bg-green-500' : m.score >= 50 ? 'bg-amber-500' : 'bg-blue-500'}
                  />
                </div>

                <div className="flex gap-2">
                  <MasteryBadge label="A-Fragen" unlocked={m.aFragenUnlocked} />
                  <MasteryBadge label="K-Prim" unlocked={m.kPrimUnlocked} />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{m.correctlyAnswered}/{m.totalAnswered} korrekt</span>
                  <button
                    onClick={() => handleReset(model)}
                    className="flex items-center gap-1 text-slate-500 hover:text-red-400 transition-colors"
                    aria-label={`Mastery für ${MODEL_LABELS[model]} zurücksetzen`}
                  >
                    <RotateCcw size={12} /> Reset
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Global reset */}
      <div className="flex justify-end">
        <button
          onClick={handleResetAll}
          className="flex items-center gap-2 px-4 py-2 bg-red-600/20 border border-red-600/30 text-red-400 hover:bg-red-600/30 rounded-lg text-sm transition-colors"
        >
          <RotateCcw size={14} /> Gesamten Fortschritt zurücksetzen
        </button>
      </div>
    </div>
  );
}
