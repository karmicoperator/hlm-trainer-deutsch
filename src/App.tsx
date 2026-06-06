import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import type { Page } from './components/Sidebar';
import HomePage from './pages/HomePage';
import DataPage from './pages/DataPage';
import ModelsPage from './pages/ModelsPage';
import RCodePage from './pages/RCodePage';
import OutputPage from './pages/OutputPage';
import TrainingPage from './pages/TrainingPage';
import MasteryPage from './pages/MasteryPage';
import { createInitialMasteryState } from './lib/masterySystem';
import type { MasteryState } from './lib/masterySystem';

const PAGE_TITLES: Record<Page, string> = {
  home: 'Übersicht',
  data: 'Datensatz',
  models: 'Modelle',
  rcode: 'R-Code',
  output: 'Ausgabe',
  training: 'Training',
  mastery: 'Mastery',
};

const MASTERY_STORAGE_KEY = 'hlm-trainer-mastery-v1';
const OUTPUT_STORAGE_KEY = 'hlm-trainer-output-v1';

function loadMastery(): MasteryState {
  try {
    const stored = localStorage.getItem(MASTERY_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as MasteryState;
    }
  } catch {
    // ignore
  }
  return createInitialMasteryState();
}

function saveMastery(state: MasteryState) {
  try {
    localStorage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export default function App() {
  const [page, setPage] = useState<Page>('training');
  const [mastery, setMastery] = useState<MasteryState>(loadMastery);
  const [pastedOutput, setPastedOutput] = useState<string>(() => {
    try { return localStorage.getItem(OUTPUT_STORAGE_KEY) ?? ''; } catch { return ''; }
  });

  useEffect(() => {
    saveMastery(mastery);
  }, [mastery]);

  useEffect(() => {
    try { localStorage.setItem(OUTPUT_STORAGE_KEY, pastedOutput); } catch {/* */}
  }, [pastedOutput]);

  const handleMasteryUpdate = (m: MasteryState) => {
    setMastery(m);
  };

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage mastery={mastery} onNavigate={setPage} />;
      case 'data':
        return <DataPage onOutputParsed={setPastedOutput} />;
      case 'models':
        return <ModelsPage />;
      case 'rcode':
        return <RCodePage />;
      case 'output':
        return <OutputPage onOutputParsed={setPastedOutput} currentOutput={pastedOutput} />;
      case 'training':
        return (
          <TrainingPage
            mastery={mastery}
            onMasteryUpdate={handleMasteryUpdate}
            onNavigateMastery={() => setPage('mastery')}
            pastedOutput={pastedOutput}
          />
        );
      case 'mastery':
        return <MasteryPage mastery={mastery} onMasteryUpdate={handleMasteryUpdate} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-900">
      <Sidebar current={page} onNavigate={setPage} />
      <main className="flex-1 flex flex-col overflow-y-auto min-h-screen">
        <div className="flex-1 p-6 md:p-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-slate-500 text-xs uppercase tracking-widest mb-5 font-medium">
              {PAGE_TITLES[page]}
            </p>
            {renderPage()}
          </div>
        </div>
        <footer className="py-3 px-6 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Max-Josef Amberg — HLM Interpretation Trainer</p>
        </footer>
      </main>
    </div>
  );
}
