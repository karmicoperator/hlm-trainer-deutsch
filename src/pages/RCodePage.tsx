import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { ModelType } from '../types';
import { MODEL_LABELS } from '../components/ModelSelector';
import { rCodeMap, modelDescriptions } from '../data/rCode';
import CodeBlock from '../components/CodeBlock';

const GROUPS: { label: string; models: ModelType[] }[] = [
  {
    label: 'Standard HLM — Schulleistungsstudie',
    models: ['IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM'],
  },
  {
    label: 'Messwiederholung — Lernverlaufsstudie',
    models: ['RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM', 'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM'],
  },
];

export default function RCodePage() {
  const [openModels, setOpenModels] = useState<Set<ModelType>>(new Set(['IOM']));

  const toggle = (m: ModelType) => {
    setOpenModels(prev => {
      const next = new Set(prev);
      if (next.has(m)) next.delete(m);
      else next.add(m);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      {GROUPS.map(group => (
        <div key={group.label}>
          <h2 className="text-slate-300 font-semibold text-sm uppercase tracking-wider mb-3">{group.label}</h2>
          <div className="space-y-2">
            {group.models.map(model => (
              <div key={model} className="border border-slate-700 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggle(model)}
                  className="w-full flex items-center justify-between px-5 py-3.5 bg-slate-800 hover:bg-slate-750 text-left transition-colors"
                  aria-expanded={openModels.has(model)}
                >
                  <div>
                    <span className="text-slate-200 font-medium text-sm">{MODEL_LABELS[model]}</span>
                    <p className="text-slate-500 text-xs mt-0.5 line-clamp-1">{modelDescriptions[model].slice(0, 80)}...</p>
                  </div>
                  {openModels.has(model) ? <ChevronDown size={16} className="text-slate-400 shrink-0" /> : <ChevronRight size={16} className="text-slate-400 shrink-0" />}
                </button>
                {openModels.has(model) && (
                  <div className="p-4 bg-slate-900 border-t border-slate-700 space-y-3">
                    <p className="text-slate-400 text-sm leading-relaxed">{modelDescriptions[model]}</p>
                    <CodeBlock code={rCodeMap[model]} label={`R — ${MODEL_LABELS[model]}`} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
