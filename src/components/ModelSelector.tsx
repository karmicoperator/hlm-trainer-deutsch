import type { ModelType } from '../types';

const MODEL_LABELS: Record<ModelType, string> = {
  IOM: 'IOM — Intercept-Only',
  RIM: 'RIM — Random Intercept',
  RCM: 'RCM — Random Coefficients',
  IAOM_Kontext: 'IAOM Kontexteffekt',
  IAOM_Allgemein: 'IAOM Allgemein',
  SAOM: 'SAOM — Slope-as-Outcome',
  RM_IOM: 'RM IOM',
  RM_Trend_RI: 'RM Trend — Random Intercept',
  RM_Trend_RC: 'RM Trend — Random Coefficients',
  RM_Trend_SAOM: 'RM Trend — SAOM',
  RM_Kontrast_RI: 'RM Kontrast — Random Intercept',
  RM_Kontrast_RC: 'RM Kontrast — Random Coefficients',
  RM_Kontrast_SAOM: 'RM Kontrast — SAOM',
};

interface ModelSelectorProps {
  value: ModelType;
  onChange: (m: ModelType) => void;
}

export default function ModelSelector({ value, onChange }: ModelSelectorProps) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value as ModelType)}
      className="bg-slate-800 border border-slate-600 text-slate-200 text-sm rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-500"
      aria-label="Modell auswählen"
    >
      <optgroup label="Standard HLM">
        {(['IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM'] as ModelType[]).map(m => (
          <option key={m} value={m}>{MODEL_LABELS[m]}</option>
        ))}
      </optgroup>
      <optgroup label="Messwiederholung">
        {(['RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM', 'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM'] as ModelType[]).map(m => (
          <option key={m} value={m}>{MODEL_LABELS[m]}</option>
        ))}
      </optgroup>
    </select>
  );
}

export { MODEL_LABELS };
