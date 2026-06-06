import { useState } from 'react';
import type { ModelType } from '../types';
import { MODEL_LABELS } from '../components/ModelSelector';
import { rCodeMap, modelDescriptions } from '../data/rCode';
import { sampleOutputs } from '../data/sampleOutputs';
import CodeBlock from '../components/CodeBlock';


const STANDARD_MODELS: ModelType[] = ['IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM'];
const RM_MODELS: ModelType[] = ['RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM', 'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM'];

export default function ModelsPage() {
  const [selected, setSelected] = useState<ModelType>('IOM');

  return (
    <div className="flex gap-5 h-full">
      {/* Sidebar */}
      <div className="w-52 shrink-0 space-y-1">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 px-2">Standard HLM</p>
        {STANDARD_MODELS.map(m => (
          <button
            key={m}
            onClick={() => setSelected(m)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selected === m
                ? 'bg-blue-600/20 text-blue-400 font-medium'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            {m.replace('_', ' ')}
          </button>
        ))}
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-2 px-2 pt-3">Messwiederholung</p>
        {RM_MODELS.map(m => (
          <button
            key={m}
            onClick={() => setSelected(m)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
              selected === m
                ? 'bg-purple-600/20 text-purple-400 font-medium'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            {m.replace(/RM_/g, '').replace(/_/g, ' ')}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 space-y-5 overflow-y-auto">
        <div>
          <h2 className="text-slate-200 font-semibold text-lg">{MODEL_LABELS[selected]}</h2>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">{modelDescriptions[selected]}</p>
        </div>

        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg px-4 py-3">
          <p className="text-amber-400 text-xs">
            Dieses Programm führt keinen R-Code aus. Fügen Sie Ihren eigenen Output unter "Ausgabe" ein, um ihn in Fragen zu verwenden.
          </p>
        </div>

        <div>
          <h3 className="text-slate-300 text-sm font-semibold mb-3">R-Code</h3>
          <CodeBlock code={rCodeMap[selected]} label="R" />
        </div>

        <div>
          <h3 className="text-slate-300 text-sm font-semibold mb-3">Beispiel-Output (simuliert)</h3>
          <div className="terminal-block">
            <pre className="text-green-400 text-xs leading-relaxed whitespace-pre-wrap">{sampleOutputs[selected]}</pre>
          </div>
        </div>
      </div>
    </div>
  );
}
