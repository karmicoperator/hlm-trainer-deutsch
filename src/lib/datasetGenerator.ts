import type { HLMDataset } from '../types';

// Box-Muller transform for normally distributed random numbers
function randn(): number {
  let u = 0, v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function randnScaled(mean: number, sd: number): number {
  return mean + sd * randn();
}

export function generateSchulleistungDataset(): HLMDataset {
  const nGroups = 30;
  const nPerGroup = 15;
  const gamma00 = 500;
  const gamma10 = 4.2;
  const gamma01 = 35;
  const gamma11 = 2.8;
  const tau00 = 400;
  const tau11 = 5.5;
  const sigma2 = 900;

  const data: Record<string, number | string>[] = [];

  for (let g = 1; g <= nGroups; g++) {
    const schultyp = g <= 15 ? 0 : 1;
    const lehrererfahrung = randnScaled(0, 5);
    const u0j = randnScaled(0, Math.sqrt(tau00));
    const u1j = randnScaled(0, Math.sqrt(tau11));

    for (let i = 1; i <= nPerGroup; i++) {
      const motivation = randnScaled(0, 3);
      const ses_l1 = randnScaled(0, 2);
      const eij = randnScaled(0, Math.sqrt(sigma2));

      const leistung =
        gamma00 +
        gamma10 * motivation +
        gamma01 * schultyp +
        gamma11 * motivation * lehrererfahrung +
        u0j +
        u1j * motivation +
        eij;

      data.push({
        klasse_id: g,
        schultyp,
        lehrererfahrung: Math.round(lehrererfahrung * 100) / 100,
        motivation: Math.round(motivation * 100) / 100,
        ses_l1: Math.round(ses_l1 * 100) / 100,
        leistung: Math.round(leistung * 10) / 10,
      });
    }
  }

  return {
    name: 'Schulleistungsstudie',
    type: 'standard',
    description: 'Standarddatensatz für HLM mit 30 Klassen (je 15 Schüler*innen). Outcome: Schulleistung. Prädiktoren: Motivation (L1, gruppenmittelzentriert), SES (L1), Schultyp (L2: 0=Hauptschule, 1=Gymnasium), Lehrererfahrung (L2, großmittelzentriert).',
    nGroups,
    nPerGroup,
    variables: [
      { name: 'klasse_id', level: 2, type: 'categorical', description: 'Klassen-ID (Gruppenindikator)' },
      { name: 'schultyp', level: 2, type: 'categorical', description: 'Schultyp (0=Hauptschule, 1=Gymnasium)' },
      { name: 'lehrererfahrung', level: 2, type: 'numeric', description: 'Lehrererfahrung in Jahren (großmittelzentriert)' },
      { name: 'motivation', level: 1, type: 'numeric', description: 'Motivation (gruppenmittelzentriert)' },
      { name: 'ses_l1', level: 1, type: 'numeric', description: 'Sozioökonomischer Status (Level 1)' },
      { name: 'leistung', level: 1, type: 'numeric', description: 'Schulleistung (abhängige Variable)' },
    ],
    data,
    rCodeToGenerate: `# Datensatz laden
daten <- read.csv("schulleistung.csv")
library(lme4)
library(lmerTest)`,
  };
}

export function generateLernverlaufDataset(): HLMDataset {
  const nPersons = 60;
  const nTimepoints = 4;
  const data: Record<string, number | string>[] = [];

  for (let p = 1; p <= nPersons; p++) {
    const gruppe = p <= 30 ? 0 : 1;
    const vorwissen = randnScaled(0, 10);
    const u0 = randnScaled(0, 8);
    const u1 = randnScaled(0, 2);

    for (let t = 0; t < nTimepoints; t++) {
      const eij = randnScaled(0, 5);
      const leistung =
        50 +
        8 * t +
        15 * gruppe +
        5 * gruppe * t +
        0.8 * vorwissen +
        u0 +
        u1 * t +
        eij;

      const k1 = t >= 1 ? 1 : 0;
      const k2 = t >= 2 ? 1 : 0;
      const k3 = t >= 3 ? 1 : 0;

      data.push({
        person_id: p,
        gruppe,
        vorwissen: Math.round(vorwissen * 100) / 100,
        zeitpunkt: t,
        k1,
        k2,
        k3,
        leistung: Math.round(leistung * 10) / 10,
      });
    }
  }

  return {
    name: 'Lernverlaufsstudie',
    type: 'repeated-measures',
    description: 'Messwiederholungsdatensatz mit 60 Personen und 4 Messzeitpunkten (N=240). Outcome: Leistung. Prädiktoren: Zeitpunkt (L1, 0–3), Gruppe (L2: 0=Kontrollgruppe, 1=Treatmentgruppe), Vorwissen (L2, großmittelzentriert). k1–k3: Dummy-codierte Kontraste.',
    nGroups: nPersons,
    nPerGroup: nTimepoints,
    variables: [
      { name: 'person_id', level: 2, type: 'categorical', description: 'Person-ID (Gruppenindikator)' },
      { name: 'gruppe', level: 2, type: 'categorical', description: 'Gruppe (0=Kontrolle, 1=Treatment)' },
      { name: 'vorwissen', level: 2, type: 'numeric', description: 'Vorwissen (großmittelzentriert)' },
      { name: 'zeitpunkt', level: 1, type: 'numeric', description: 'Messzeitpunkt (0, 1, 2, 3)' },
      { name: 'k1', level: 1, type: 'categorical', description: 'Kontrast 1: Zeitpunkt ≥ 1' },
      { name: 'k2', level: 1, type: 'categorical', description: 'Kontrast 2: Zeitpunkt ≥ 2' },
      { name: 'k3', level: 1, type: 'categorical', description: 'Kontrast 3: Zeitpunkt ≥ 3' },
      { name: 'leistung', level: 1, type: 'numeric', description: 'Leistungswert (abhängige Variable)' },
    ],
    data,
    rCodeToGenerate: `# Datensatz laden
daten_rm <- read.csv("lernverlauf.csv")
library(lme4)
library(lmerTest)`,
  };
}

export function datasetToCSV(dataset: HLMDataset): string {
  if (dataset.data.length === 0) return '';
  const headers = Object.keys(dataset.data[0]);
  const rows = dataset.data.map(row => headers.map(h => row[h]).join(','));
  return [headers.join(','), ...rows].join('\n');
}

export function computeSummaryStats(dataset: HLMDataset): Record<string, { mean: number; sd: number; min: number; max: number }> {
  const numericVars = dataset.variables.filter(v => v.type === 'numeric').map(v => v.name);
  const stats: Record<string, { mean: number; sd: number; min: number; max: number }> = {};

  for (const varName of numericVars) {
    const values = dataset.data.map(row => Number(row[varName])).filter(v => !isNaN(v));
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / values.length;
    stats[varName] = {
      mean: Math.round(mean * 100) / 100,
      sd: Math.round(Math.sqrt(variance) * 100) / 100,
      min: Math.round(Math.min(...values) * 100) / 100,
      max: Math.round(Math.max(...values) * 100) / 100,
    };
  }

  return stats;
}
