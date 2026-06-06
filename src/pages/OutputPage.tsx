import { useState } from 'react';
import { Search } from 'lucide-react';
import type { ModelType } from '../types';
import { MODEL_LABELS } from '../components/ModelSelector';
import { sampleOutputs } from '../data/sampleOutputs';
import { parseOutput } from '../lib/outputParser';
import type { ParsedOutput } from '../lib/outputParser';

const ALL_MODELS: ModelType[] = [
  'IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM',
  'RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM',
  'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM',
];

interface OutputPageProps {
  onOutputParsed: (s: string) => void;
  currentOutput: string;
}

export default function OutputPage({ onOutputParsed, currentOutput }: OutputPageProps) {
  const [activeTab, setActiveTab] = useState<'samples' | 'paste'>('samples');
  const [selectedModel, setSelectedModel] = useState<ModelType>('IOM');
  const [pastedText, setPastedText] = useState(currentOutput);
  const [parsed, setParsed] = useState<ParsedOutput | null>(null);
  const [error, setError] = useState('');

  const handleParse = () => {
    try {
      const result = parseOutput(pastedText);
      setParsed(result);
      setError('');
      onOutputParsed(pastedText);
    } catch {
      setError('Parse-Fehler. Bitte prüfen Sie das Format.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex gap-2 border-b border-slate-700">
        {(['samples', 'paste'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors ${
              activeTab === tab
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'samples' ? 'Beispiel-Outputs' : 'Eigenen Output einfügen'}
          </button>
        ))}
      </div>

      {activeTab === 'samples' && (
        <div className="space-y-4">
          <select
            value={selectedModel}
            onChange={e => setSelectedModel(e.target.value as ModelType)}
            className="bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            {ALL_MODELS.map(m => (
              <option key={m} value={m}>{MODEL_LABELS[m]}</option>
            ))}
          </select>
          <div className="terminal-block">
            <pre className="text-green-400 text-xs leading-relaxed whitespace-pre-wrap">{sampleOutputs[selectedModel]}</pre>
          </div>
        </div>
      )}

      {activeTab === 'paste' && (
        <div className="space-y-4">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <p className="text-blue-400 text-sm">
              Fügen Sie Ihren eigenen lmer-Output ein. Er wird dann in Trainingsfragen mit [OUTPUT_*]-Platzhaltern verwendet.
            </p>
          </div>
          <textarea
            value={pastedText}
            onChange={e => setPastedText(e.target.value)}
            rows={14}
            placeholder="Fügen Sie hier den Output von summary(m0) o.ä. ein..."
            className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 font-mono text-green-400 text-xs placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-y"
            aria-label="lmer Output"
          />
          <div className="flex gap-3">
            <button
              onClick={handleParse}
              disabled={pastedText.trim() === ''}
              className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-medium rounded-lg text-sm"
            >
              <Search size={15} /> Parsen & speichern
            </button>
            {currentOutput && (
              <span className="flex items-center text-green-400 text-sm">✓ Output aktiv im Training</span>
            )}
          </div>
          {error && <p className="text-red-400 text-sm">{error}</p>}

          {parsed && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                <p className="px-4 py-3 border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider">Fixed Effects</p>
                <table className="w-full text-xs font-mono">
                  <thead className="bg-slate-900">
                    <tr>
                      {['Parameter', 'Estimate', 'SE', 't'].map(h => (
                        <th key={h} className="px-3 py-2 text-left text-slate-500">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {parsed.fixedEffects.map((fe, i) => (
                      <tr key={i} className="border-t border-slate-700/50">
                        <td className="px-3 py-2 text-amber-400">{fe.name}</td>
                        <td className="px-3 py-2 text-green-400">{fe.estimate.toFixed(3)}</td>
                        <td className="px-3 py-2 text-slate-300">{fe.se.toFixed(3)}</td>
                        <td className="px-3 py-2 text-slate-300">{fe.t.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Modellgüte</p>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                    <div><span className="text-slate-500">AIC</span><br /><span className="text-slate-200">{parsed.aic.toFixed(1)}</span></div>
                    <div><span className="text-slate-500">BIC</span><br /><span className="text-slate-200">{parsed.bic.toFixed(1)}</span></div>
                    <div><span className="text-slate-500">logLik</span><br /><span className="text-slate-200">{parsed.logLik.toFixed(1)}</span></div>
                  </div>
                </div>
                {parsed.icc !== undefined && (
                  <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">ICC</p>
                    <p className="text-2xl font-mono font-bold text-amber-400">{parsed.icc.toFixed(3)}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
