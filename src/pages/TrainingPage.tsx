import { useState, useCallback } from 'react';
import { ChevronRight, SkipForward, Eye } from 'lucide-react';
import type { ModelType, DifficultyLevel, TrainingSession, CorrectionResult } from '../types';
import type { MasteryState } from '../lib/masterySystem';
import { updateMastery } from '../lib/masterySystem';
import { selectNextQuestion, injectOutputContext } from '../lib/questionGenerator';
import { evaluateAnswer } from '../lib/answerEvaluator';
import { questionBank } from '../data/questions';
import ModelSelector from '../components/ModelSelector';
import DifficultySelector from '../components/DifficultySelector';
import QuestionCard from '../components/QuestionCard';
import CorrectionPanel from '../components/CorrectionPanel';
import ProgressBar from '../components/ProgressBar';
import MasteryBadge from '../components/MasteryBadge';

interface TrainingPageProps {
  mastery: MasteryState;
  onMasteryUpdate: (m: MasteryState) => void;
  onNavigateMastery: () => void;
  pastedOutput: string;
}

const INITIAL_SESSION: Omit<TrainingSession, 'selectedModel' | 'selectedDifficulty' | 'pastedOutput'> = {
  currentQuestion: null,
  userAnswer: '',
  score: null,
  correction: null,
  questionHistory: [],
};

export default function TrainingPage({ mastery, onMasteryUpdate, onNavigateMastery, pastedOutput }: TrainingPageProps) {
  const [selectedModel, setSelectedModel] = useState<ModelType>('IOM');
  const [selectedDifficulty, setSelectedDifficulty] = useState<DifficultyLevel>('leicht');
  const [session, setSession] = useState<Omit<TrainingSession, 'selectedModel' | 'selectedDifficulty' | 'pastedOutput'>>(INITIAL_SESSION);
  const [correction, setCorrection] = useState<CorrectionResult | null>(null);
  const [showIdealWithoutScore, setShowIdealWithoutScore] = useState(false);

  const recentIds = session.questionHistory.slice(-5).map(q => q.question.id);
  const modelMastery = mastery.models[selectedModel];

  const loadNextQuestion = useCallback(() => {
    const q = selectNextQuestion(questionBank, mastery, selectedModel, selectedDifficulty, recentIds);
    const injected = injectOutputContext(q, pastedOutput);
    setSession(prev => ({
      ...prev,
      currentQuestion: injected,
      userAnswer: '',
      score: null,
      correction: null,
    }));
    setCorrection(null);
    setShowIdealWithoutScore(false);
  }, [mastery, selectedModel, selectedDifficulty, recentIds, pastedOutput]);

  const handleSubmit = () => {
    if (!session.currentQuestion || session.userAnswer.trim() === '') return;
    const result = evaluateAnswer(session.currentQuestion, session.userAnswer);
    const newMastery = updateMastery(mastery, selectedModel, result.score, session.currentQuestion.format);
    onMasteryUpdate(newMastery);
    setCorrection(result);
    setSession(prev => ({
      ...prev,
      questionHistory: [
        ...prev.questionHistory,
        {
          question: session.currentQuestion!,
          userAnswer: session.userAnswer,
          score: result.score,
          timestamp: Date.now(),
        },
      ],
    }));
  };

  const handleModelChange = (m: ModelType) => {
    setSelectedModel(m);
    setSession(INITIAL_SESSION);
    setCorrection(null);
  };

  if (!session.currentQuestion) {
    return (
      <div className="flex flex-col gap-6">
        {/* Control bar */}
        <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-800 border border-slate-700 rounded-xl">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500 uppercase tracking-wider">Modell</label>
            <ModelSelector value={selectedModel} onChange={handleModelChange} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-slate-500 uppercase tracking-wider">Schwierigkeit</label>
            <DifficultySelector value={selectedDifficulty} onChange={setSelectedDifficulty} />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <p className="text-slate-400 text-sm">Wählen Sie ein Modell und starten Sie das Training.</p>
          <button
            onClick={loadNextQuestion}
            className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            Training starten <ChevronRight size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {/* Control bar */}
      <div className="flex flex-wrap gap-4 items-center p-4 bg-slate-800 border border-slate-700 rounded-xl">
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase tracking-wider">Modell</label>
          <ModelSelector value={selectedModel} onChange={handleModelChange} />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs text-slate-500 uppercase tracking-wider">Schwierigkeit</label>
          <DifficultySelector value={selectedDifficulty} onChange={setSelectedDifficulty} />
        </div>
      </div>

      {/* Mastery panel */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-4 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex-1 min-w-48">
          <div className="flex justify-between text-xs text-slate-400 mb-1">
            <span>Mastery {selectedModel}</span>
            <span>{modelMastery.score.toFixed(0)}%</span>
          </div>
          <ProgressBar
            value={modelMastery.score}
            color={modelMastery.score >= 75 ? 'bg-green-500' : modelMastery.score >= 50 ? 'bg-amber-500' : 'bg-blue-500'}
          />
          <p className="text-xs text-slate-500 mt-1">
            {modelMastery.correctlyAnswered}/{modelMastery.totalAnswered} korrekt
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <MasteryBadge label="A-Fragen" unlocked={modelMastery.aFragenUnlocked} />
          <MasteryBadge label="K-Prim" unlocked={modelMastery.kPrimUnlocked} />
          <button
            onClick={onNavigateMastery}
            className="text-xs text-slate-400 hover:text-amber-400 underline transition-colors"
          >
            Mastery-Übersicht
          </button>
        </div>
      </div>

      {/* Question */}
      <QuestionCard
        question={session.currentQuestion}
        userAnswer={session.userAnswer}
        onAnswerChange={answer => setSession(prev => ({ ...prev, userAnswer: answer }))}
        submitted={correction !== null}
      />

      {/* Action buttons */}
      {correction === null && !showIdealWithoutScore ? (
        <div className="flex flex-wrap gap-3 items-center">
          <button
            onClick={handleSubmit}
            disabled={session.userAnswer.trim() === ''}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            Antwort einreichen
          </button>
          <button
            onClick={() => setShowIdealWithoutScore(true)}
            className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors flex items-center gap-2"
          >
            <Eye size={16} /> Musterlösung anzeigen
          </button>
          <button
            onClick={loadNextQuestion}
            className="text-sm text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors"
          >
            <SkipForward size={14} /> Überspringen
          </button>
        </div>
      ) : showIdealWithoutScore && correction === null ? (
        <div className="space-y-4">
          <div className="bg-slate-800 border border-slate-700 rounded-lg p-4">
            <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Musterlösung</p>
            <pre className="text-slate-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">
              {session.currentQuestion.idealAnswer}
            </pre>
            {session.currentQuestion.examTrap && (
              <div className="mt-4 bg-amber-500/10 border border-amber-500/30 rounded-lg p-3">
                <p className="text-amber-400 text-xs font-semibold mb-1">Prüfungsfalle</p>
                <p className="text-amber-300 text-sm">{session.currentQuestion.examTrap}</p>
              </div>
            )}
          </div>
          <button
            onClick={loadNextQuestion}
            className="px-5 py-2.5 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-lg transition-colors flex items-center gap-2"
          >
            Nächste Frage <ChevronRight size={16} />
          </button>
        </div>
      ) : correction ? (
        <div className="space-y-4">
          <CorrectionPanel result={correction} question={session.currentQuestion ?? undefined} />
          <button
            onClick={loadNextQuestion}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-semibold rounded-lg transition-colors flex items-center gap-2"
          >
            Nächste Frage <ChevronRight size={16} />
          </button>
        </div>
      ) : null}
    </div>
  );
}
