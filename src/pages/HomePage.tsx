import { Target, BarChart2, FlaskConical, Code2, FileText, Trophy, BookOpen } from 'lucide-react';
import type { Page } from '../components/Sidebar';
import type { MasteryState } from '../lib/masterySystem';
import ProgressBar from '../components/ProgressBar';

interface HomePageProps {
  mastery: MasteryState;
  onNavigate: (p: Page) => void;
}

const FEATURES = [
  { page: 'data' as Page, icon: <BarChart2 size={20} className="text-blue-400" />, title: 'Datensatz', desc: 'Synthetische HLM-Datensätze generieren und herunterladen' },
  { page: 'models' as Page, icon: <FlaskConical size={20} className="text-purple-400" />, title: 'Modelle', desc: 'Alle 13 HLM-Modelle mit Beschreibung und Beispiel-Output' },
  { page: 'rcode' as Page, icon: <Code2 size={20} className="text-green-400" />, title: 'R-Code', desc: 'Vollständige lme4-Syntax für alle Modelle, kopierbar' },
  { page: 'output' as Page, icon: <FileText size={20} className="text-cyan-400" />, title: 'Ausgabe', desc: 'Eigenen Output einfügen und parsen' },
  { page: 'training' as Page, icon: <Target size={20} className="text-amber-400" />, title: 'Training', desc: 'Adaptives Fragentraining mit Bewertung und Feedback' },
  { page: 'mastery' as Page, icon: <Trophy size={20} className="text-yellow-400" />, title: 'Mastery', desc: 'Fortschritt über alle 13 Modelle verfolgen' },
];

export default function HomePage({ mastery, onNavigate }: HomePageProps) {
  const totalAnswered = mastery.totalQuestionsAnswered;
  const globalScore = mastery.globalAccuracy;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpen size={28} className="text-amber-400" />
          <h1 className="text-2xl font-bold text-slate-100">HLM Interpretation Trainer</h1>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed max-w-2xl">
          Prüfungsvorbereitung für Hierarchische Lineare Modelle (HLM/Mehrebenenanalyse) in Deutsch.
          Alle 13 Modelltypen — vom Intercept-Only-Modell bis zum Slope-as-Outcome-Kontrastmodell.
          Adaptives Training mit Rubric-basierter Bewertung, Prüfungsfallen und Masterytracking.
        </p>
        <div className="flex flex-wrap gap-3 mt-5">
          <button
            onClick={() => onNavigate('training')}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg transition-colors text-sm"
          >
            Training starten →
          </button>
          <button
            onClick={() => onNavigate('models')}
            className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-200 rounded-lg transition-colors text-sm"
          >
            Modelle ansehen
          </button>
        </div>
      </div>

      {/* Quick stats */}
      {totalAnswered > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-400">{totalAnswered}</p>
            <p className="text-slate-400 text-xs mt-1">Fragen beantwortet</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-400">{globalScore.toFixed(0)}%</p>
            <p className="text-slate-400 text-xs mt-1">Globale Genauigkeit</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-amber-400">
              {Object.values(mastery.models).filter(m => m.totalAnswered > 0).length}/13
            </p>
            <p className="text-slate-400 text-xs mt-1">Modelle trainiert</p>
          </div>
        </div>
      )}

      {/* Overall progress */}
      {totalAnswered > 0 && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
          <p className="text-sm text-slate-300 font-medium mb-3">Gesamtfortschritt</p>
          <ProgressBar value={globalScore} />
          <p className="text-xs text-slate-500 mt-2">Gewichteter Durchschnitt aller beantworteten Modelle</p>
        </div>
      )}

      {/* Feature cards */}
      <div>
        <h2 className="text-slate-300 text-sm font-semibold uppercase tracking-wider mb-3">Funktionen</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {FEATURES.map(f => (
            <button
              key={f.page}
              onClick={() => onNavigate(f.page)}
              className="text-left bg-slate-800 border border-slate-700 hover:border-slate-500 rounded-xl p-5 transition-colors group"
            >
              <div className="mb-3">{f.icon}</div>
              <p className="text-slate-200 font-medium text-sm group-hover:text-white transition-colors">{f.title}</p>
              <p className="text-slate-500 text-xs mt-1 leading-relaxed">{f.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Info box */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-5 text-sm text-slate-400 space-y-2">
        <p className="font-medium text-slate-300">Wichtige Hinweise</p>
        <ul className="space-y-1 list-disc list-inside text-xs leading-relaxed">
          <li>Kein R-Backend — alle Datensätze und Outputs sind simuliert</li>
          <li>Mastery-Fortschritt wird automatisch im Browser gespeichert (localStorage)</li>
          <li>A-Fragen und K-Prim werden freigeschaltet ab Mastery ≥ 60% (A-Fragen) bzw. ≥ 70% (K-Prim)</li>
          <li>Feedback und Fragen sind auf Deutsch; kurze italienische Tipps für häufige Prüfungsfehler</li>
        </ul>
      </div>
    </div>
  );
}
