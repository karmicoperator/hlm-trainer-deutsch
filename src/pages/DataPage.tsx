import { useState } from 'react';
import { Download, RefreshCw, Search } from 'lucide-react';
import type { HLMDataset } from '../types';
import { generateSchulleistungDataset, generateLernverlaufDataset, datasetToCSV, computeSummaryStats } from '../lib/datasetGenerator';
import { parseOutput } from '../lib/outputParser';
import type { ParsedOutput } from '../lib/outputParser';

export default function DataPage({ onOutputParsed }: { onOutputParsed: (s: string) => void }) {
  const [activeTab, setActiveTab] = useState<'generate' | 'output'>('generate');
  const [dataset, setDataset] = useState<HLMDataset | null>(null);
  const [rawOutput, setRawOutput] = useState('');
  const [parsedOutput, setParsedOutput] = useState<ParsedOutput | null>(null);
  const [parseError, setParseError] = useState('');

  const handleGenerate = (type: 'standard' | 'rm') => {
    const ds = type === 'standard' ? generateSchulleistungDataset() : generateLernverlaufDataset();
    setDataset(ds);
  };

  const handleDownload = () => {
    if (!dataset) return;
    const csv = datasetToCSV(dataset);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${dataset.name.replace(/\s/g, '_').toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleParse = () => {
    try {
      const parsed = parseOutput(rawOutput);
      setParsedOutput(parsed);
      setParseError('');
      onOutputParsed(rawOutput);
    } catch {
      setParseError('Fehler beim Parsen. Bitte prüfen Sie das Format des Outputs.');
    }
  };

  const summaryStats = dataset ? computeSummaryStats(dataset) : null;

  return (
    <div className="space-y-5">
      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-700">
        {(['generate', 'output'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors -mb-px ${
              activeTab === tab
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab === 'generate' ? 'Datensatz generieren' : 'Ausgabe einfügen'}
          </button>
        ))}
      </div>

      {activeTab === 'generate' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => handleGenerate('standard')}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-600/20 border border-blue-600/40 text-blue-400 hover:bg-blue-600/30 rounded-lg text-sm transition-colors"
            >
              <RefreshCw size={15} /> Schulleistungsstudie generieren
            </button>
            <button
              onClick={() => handleGenerate('rm')}
              className="flex items-center gap-2 px-4 py-2.5 bg-purple-600/20 border border-purple-600/40 text-purple-400 hover:bg-purple-600/30 rounded-lg text-sm transition-colors"
            >
              <RefreshCw size={15} /> Lernverlaufsstudie generieren
            </button>
          </div>

          {dataset && (
            <div className="space-y-4">
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-5">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-slate-200 font-semibold">{dataset.name}</h3>
                    <p className="text-slate-400 text-sm mt-1">{dataset.description}</p>
                  </div>
                  <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-3 py-2 bg-amber-500 hover:bg-amber-400 text-black text-sm font-medium rounded-lg transition-colors"
                  >
                    <Download size={14} /> CSV
                  </button>
                </div>
                <div className="flex gap-6 text-sm text-slate-400">
                  <span>N = {dataset.data.length}</span>
                  <span>Gruppen: {dataset.nGroups}</span>
                  <span>Pro Gruppe: {dataset.nPerGroup}</span>
                </div>
              </div>

              {/* Variables */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                <p className="px-5 py-3 border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider font-medium">Variablen</p>
                <table className="w-full text-sm">
                  <thead className="bg-slate-900">
                    <tr>
                      {['Name', 'Level', 'Typ', 'Beschreibung'].map(h => (
                        <th key={h} className="px-4 py-2 text-left text-xs text-slate-500 font-medium">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {dataset.variables.map(v => (
                      <tr key={v.name} className="border-t border-slate-700/50">
                        <td className="px-4 py-2 font-mono text-amber-400 text-xs">{v.name}</td>
                        <td className="px-4 py-2 text-slate-400">L{v.level}</td>
                        <td className="px-4 py-2 text-slate-400">{v.type}</td>
                        <td className="px-4 py-2 text-slate-300">{v.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Summary stats */}
              {summaryStats && Object.keys(summaryStats).length > 0 && (
                <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                  <p className="px-5 py-3 border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider font-medium">Deskriptive Statistiken</p>
                  <table className="w-full text-sm">
                    <thead className="bg-slate-900">
                      <tr>
                        {['Variable', 'M', 'SD', 'Min', 'Max'].map(h => (
                          <th key={h} className="px-4 py-2 text-left text-xs text-slate-500 font-medium">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(summaryStats).map(([name, stats]) => (
                        <tr key={name} className="border-t border-slate-700/50">
                          <td className="px-4 py-2 font-mono text-amber-400 text-xs">{name}</td>
                          <td className="px-4 py-2 text-slate-300 font-mono text-xs">{stats.mean}</td>
                          <td className="px-4 py-2 text-slate-300 font-mono text-xs">{stats.sd}</td>
                          <td className="px-4 py-2 text-slate-300 font-mono text-xs">{stats.min}</td>
                          <td className="px-4 py-2 text-slate-300 font-mono text-xs">{stats.max}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Preview table */}
              <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                <p className="px-5 py-3 border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider font-medium">Vorschau (erste 10 Zeilen)</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead className="bg-slate-900">
                      <tr>
                        {Object.keys(dataset.data[0]).map(h => (
                          <th key={h} className="px-3 py-2 text-left text-slate-500 font-mono">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {dataset.data.slice(0, 10).map((row, i) => (
                        <tr key={i} className="border-t border-slate-700/50">
                          {Object.values(row).map((val, j) => (
                            <td key={j} className="px-3 py-2 text-slate-300 font-mono">{String(val)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'output' && (
        <div className="space-y-4">
          <div>
            <label className="block text-sm text-slate-300 mb-2">
              lmer-Output einfügen:
            </label>
            <textarea
              value={rawOutput}
              onChange={e => setRawOutput(e.target.value)}
              rows={12}
              placeholder="Fügen Sie hier den vollständigen Output von lmer / summary(m0) ein..."
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 font-mono text-green-400 text-xs placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-500 resize-y"
              aria-label="lmer Output einfügen"
            />
          </div>
          <button
            onClick={handleParse}
            disabled={rawOutput.trim() === ''}
            className="flex items-center gap-2 px-4 py-2.5 bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-black font-medium rounded-lg text-sm transition-colors"
          >
            <Search size={15} /> Output parsen
          </button>
          {parseError && <p className="text-red-400 text-sm">{parseError}</p>}
          {rawOutput.trim() && !parseError && (
            <p className="text-green-400 text-sm">Output wird im Training für Fragen mit [OUTPUT_*] verwendet.</p>
          )}

          {parsedOutput && (
            <div className="space-y-4">
              {parsedOutput.fixedEffects.length > 0 && (
                <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
                  <p className="px-5 py-3 border-b border-slate-700 text-xs text-slate-500 uppercase tracking-wider">Fixed Effects</p>
                  <table className="w-full text-xs font-mono">
                    <thead className="bg-slate-900">
                      <tr>
                        {['Parameter', 'Estimate', 'SE', 't'].map(h => (
                          <th key={h} className="px-4 py-2 text-left text-slate-500">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {parsedOutput.fixedEffects.map((fe, i) => (
                        <tr key={i} className="border-t border-slate-700/50">
                          <td className="px-4 py-2 text-amber-400">{fe.name}</td>
                          <td className="px-4 py-2 text-green-400">{fe.estimate.toFixed(3)}</td>
                          <td className="px-4 py-2 text-slate-300">{fe.se.toFixed(3)}</td>
                          <td className="px-4 py-2 text-slate-300">{fe.t.toFixed(3)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {parsedOutput.icc !== undefined && (
                <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-2">Berechneter ICC</p>
                  <p className="text-2xl font-mono font-bold text-amber-400">{parsedOutput.icc.toFixed(3)}</p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
