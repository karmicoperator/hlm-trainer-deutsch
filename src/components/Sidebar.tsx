import { Home, BarChart2, FlaskConical, Code2, FileText, Target, Trophy, Menu, X } from 'lucide-react';
import { useState } from 'react';

export type Page = 'home' | 'data' | 'models' | 'rcode' | 'output' | 'training' | 'mastery';

interface NavItem {
  page: Page;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { page: 'home', label: 'Übersicht', icon: <Home size={18} /> },
  { page: 'data', label: 'Datensatz', icon: <BarChart2 size={18} /> },
  { page: 'models', label: 'Modelle', icon: <FlaskConical size={18} /> },
  { page: 'rcode', label: 'R-Code', icon: <Code2 size={18} /> },
  { page: 'output', label: 'Ausgabe', icon: <FileText size={18} /> },
  { page: 'training', label: 'Training', icon: <Target size={18} /> },
  { page: 'mastery', label: 'Mastery', icon: <Trophy size={18} /> },
];

interface SidebarProps {
  current: Page;
  onNavigate: (p: Page) => void;
}

export default function Sidebar({ current, onNavigate }: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navContent = (
    <nav className="flex-1 py-4" aria-label="Hauptnavigation">
      <ul className="space-y-1">
        {NAV_ITEMS.map(item => (
          <li key={item.page}>
            <button
              onClick={() => { onNavigate(item.page); setMobileOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-lg mx-2 transition-colors ${
                current === item.page
                  ? 'bg-amber-500/20 text-amber-400 font-medium'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
              }`}
              aria-current={current === item.page ? 'page' : undefined}
            >
              {item.icon}
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );

  return (
    <>
      {/* Mobile hamburger */}
      <button
        className="fixed top-4 left-4 z-50 md:hidden bg-slate-800 border border-slate-700 p-2 rounded-lg"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Navigation öffnen"
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-slate-900 border-r border-slate-700 z-50 flex flex-col transition-transform md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 border-b border-slate-700">
          <h1 className="text-amber-400 font-bold text-sm tracking-wider uppercase">HLM Trainer</h1>
          <p className="text-slate-500 text-xs mt-1">Prüfungsvorbereitung</p>
        </div>
        {navContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-slate-900 border-r border-slate-800 shrink-0 h-screen sticky top-0">
        <div className="px-5 py-5 border-b border-slate-800">
          <h1 className="text-amber-400 font-bold text-sm tracking-wider uppercase">HLM Trainer</h1>
          <p className="text-slate-500 text-xs mt-1">Prüfungsvorbereitung</p>
        </div>
        {navContent}
        <div className="px-5 py-4 border-t border-slate-800">
          <p className="text-slate-600 text-xs">Kein R-Backend — alle Berechnungen lokal</p>
        </div>
      </aside>
    </>
  );
}
