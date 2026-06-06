import type { ModelType, ModelMastery, QuestionFormat } from '../types';

export interface MasteryState {
  models: Record<ModelType, ModelMastery>;
  totalQuestionsAnswered: number;
  globalAccuracy: number;
}

const ALL_MODELS: ModelType[] = [
  'IOM', 'RIM', 'RCM', 'IAOM_Kontext', 'IAOM_Allgemein', 'SAOM',
  'RM_IOM', 'RM_Trend_RI', 'RM_Trend_RC', 'RM_Trend_SAOM',
  'RM_Kontrast_RI', 'RM_Kontrast_RC', 'RM_Kontrast_SAOM',
];

function createInitialMastery(model: ModelType): ModelMastery {
  return {
    model,
    score: 0,
    totalAnswered: 0,
    correctlyAnswered: 0,
    openQuestionsAnswered: 0,
    aFragenUnlocked: false,
    kPrimUnlocked: false,
    currentLevel: 1,
  };
}

export function createInitialMasteryState(): MasteryState {
  const models = {} as Record<ModelType, ModelMastery>;
  for (const m of ALL_MODELS) {
    models[m] = createInitialMastery(m);
  }
  return { models, totalQuestionsAnswered: 0, globalAccuracy: 0 };
}

export function updateMastery(
  state: MasteryState,
  model: ModelType,
  score: number,
  format: QuestionFormat,
): MasteryState {
  const prev = state.models[model];
  // Weighted running average: new = 0.3 * new + 0.7 * old
  const pct = (score / 10) * 100;
  const newScore = prev.totalAnswered === 0
    ? pct
    : Math.round((0.3 * pct + 0.7 * prev.score) * 10) / 10;

  const openFormats: QuestionFormat[] = ['open', 'theory', 'calculation'];
  const openQuestionsAnswered =
    openFormats.includes(format)
      ? prev.openQuestionsAnswered + 1
      : prev.openQuestionsAnswered;

  const aFragenUnlocked = prev.aFragenUnlocked || (newScore >= 60 && openQuestionsAnswered >= 5);
  const kPrimUnlocked = prev.kPrimUnlocked || (newScore >= 70 && openQuestionsAnswered >= 8);

  const updated: ModelMastery = {
    ...prev,
    score: newScore,
    totalAnswered: prev.totalAnswered + 1,
    correctlyAnswered: prev.correctlyAnswered + (score >= 6 ? 1 : 0),
    openQuestionsAnswered,
    aFragenUnlocked,
    kPrimUnlocked,
    currentLevel: determineNextLevel({ ...prev, score: newScore }),
  };

  const totalAnswered = state.totalQuestionsAnswered + 1;
  const allScores = Object.values({ ...state.models, [model]: updated })
    .filter(m => m.totalAnswered > 0)
    .map(m => m.score);
  const globalAccuracy = allScores.length > 0
    ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length * 10) / 10
    : 0;

  return {
    models: { ...state.models, [model]: updated },
    totalQuestionsAnswered: totalAnswered,
    globalAccuracy,
  };
}

export function determineNextLevel(mastery: ModelMastery): 1 | 2 | 3 | 4 {
  if (mastery.score < 40) return 1;
  if (mastery.score < 60) return 2;
  if (mastery.score < 75) return 3;
  return 4;
}

export function getAvailableFormats(mastery: ModelMastery): QuestionFormat[] {
  const formats: QuestionFormat[] = ['open', 'calculation', 'theory'];
  if (mastery.aFragenUnlocked) formats.push('a-frage');
  if (mastery.kPrimUnlocked) formats.push('k-prim');
  return formats;
}

export function resetModelMastery(state: MasteryState, model: ModelType): MasteryState {
  return {
    ...state,
    models: { ...state.models, [model]: createInitialMastery(model) },
  };
}

export function resetAllMastery(): MasteryState {
  return createInitialMasteryState();
}
