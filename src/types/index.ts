export type ModelType =
  | 'IOM' | 'RIM' | 'RCM' | 'IAOM_Kontext' | 'IAOM_Allgemein' | 'SAOM'
  | 'RM_IOM' | 'RM_Trend_RI' | 'RM_Trend_RC' | 'RM_Trend_SAOM'
  | 'RM_Kontrast_RI' | 'RM_Kontrast_RC' | 'RM_Kontrast_SAOM';

export type DifficultyLevel = 'leicht' | 'mittel' | 'schwer' | 'prüfungsnah';

export type QuestionFormat = 'open' | 'calculation' | 'theory' | 'a-frage' | 'k-prim';

export type QuestionType =
  | 'intercept_gamma00'
  | 'slope_gamma10'
  | 'level2_predictor_gamma01'
  | 'crosslevel_gamma11'
  | 'random_intercept_variance'
  | 'random_slope_variance'
  | 'random_effects_sd'
  | 'intercept_slope_correlation'
  | 'icc_compute_interpret'
  | 'r2_level1'
  | 'r2_level2'
  | 'r2_crosslevel'
  | 'lr_model_comparison'
  | 'hlm_needed'
  | 'random_slopes_needed'
  | 'within_between_effect'
  | 'trend_vs_contrast'
  | 'dummy_time_contrasts'
  | 'simple_slopes';

export interface Question {
  id: string;
  model: ModelType;
  type: QuestionType;
  format: QuestionFormat;
  difficulty: DifficultyLevel;
  level: 1 | 2 | 3 | 4;
  text: string;
  context?: string;
  rubric: RubricItem[];
  idealAnswer: string;
  examTrap?: string;
  options?: string[];
  correctOptions?: number[];
}

export interface RubricItem {
  keyword: string;
  weight: number;
  required: boolean;
  description: string;
}

export interface ModelMastery {
  model: ModelType;
  score: number;
  totalAnswered: number;
  correctlyAnswered: number;
  openQuestionsAnswered: number;
  aFragenUnlocked: boolean;
  kPrimUnlocked: boolean;
  currentLevel: 1 | 2 | 3 | 4;
}

export interface TrainingSession {
  currentQuestion: Question | null;
  userAnswer: string;
  score: number | null;
  correction: CorrectionResult | null;
  questionHistory: AnsweredQuestion[];
  selectedModel: ModelType;
  selectedDifficulty: DifficultyLevel;
  pastedOutput: string;
}

export interface CorrectionResult {
  score: number;
  matchedKeywords: string[];
  missedKeywords: string[];
  feedback: string;
  italianTip?: string;
  idealAnswer: string;
  examTrap?: string;
}

export interface AnsweredQuestion {
  question: Question;
  userAnswer: string;
  score: number;
  timestamp: number;
}

export interface HLMDataset {
  name: string;
  type: 'standard' | 'repeated-measures';
  description: string;
  nGroups: number;
  nPerGroup: number;
  variables: DatasetVariable[];
  data: Record<string, number | string>[];
  rCodeToGenerate: string;
}

export interface DatasetVariable {
  name: string;
  level: 1 | 2;
  type: 'numeric' | 'categorical';
  description: string;
}

export interface ModelOutput {
  model: ModelType;
  rCode: string;
  simulatedOutput: string;
  fixedEffects: FixedEffect[];
  randomEffects: RandomEffect[];
  modelFit: ModelFit;
}

export interface FixedEffect {
  parameter: string;
  estimate: number;
  se: number;
  tValue: number;
  pValue?: number;
}

export interface RandomEffect {
  parameter: string;
  variance: number;
  sd: number;
}

export interface ModelFit {
  logLik: number;
  aic: number;
  bic: number;
  deviance: number;
}
