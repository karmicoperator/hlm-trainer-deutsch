import type { Question, ModelType, DifficultyLevel } from '../types';
import type { MasteryState } from './masterySystem';
import { determineNextLevel, getAvailableFormats } from './masterySystem';
import { sampleOutputs } from '../data/sampleOutputs';

export function selectNextQuestion(
  questionBank: Question[],
  mastery: MasteryState,
  selectedModel: ModelType,
  selectedDifficulty: DifficultyLevel,
  recentQuestions: string[],
): Question {
  const modelMastery = mastery.models[selectedModel];
  const targetLevel = determineNextLevel(modelMastery);
  const availableFormats = getAvailableFormats(modelMastery);

  // Filter pool
  let pool = questionBank.filter(q =>
    q.model === selectedModel &&
    q.difficulty === selectedDifficulty &&
    availableFormats.includes(q.format) &&
    !recentQuestions.includes(q.id),
  );

  // Try to prefer target level
  let levelPool = pool.filter(q => q.level === targetLevel);
  if (levelPool.length === 0) {
    // Fall back to adjacent levels
    const adjacent = [targetLevel - 1, targetLevel + 1].filter(l => l >= 1 && l <= 4) as number[];
    levelPool = pool.filter(q => adjacent.includes(q.level));
  }
  if (levelPool.length === 0) {
    levelPool = pool;
  }

  // If still empty, relax model filter
  if (levelPool.length === 0) {
    levelPool = questionBank.filter(q =>
      q.difficulty === selectedDifficulty &&
      availableFormats.includes(q.format) &&
      !recentQuestions.includes(q.id),
    );
  }

  // Final fallback: any question for this model
  if (levelPool.length === 0) {
    levelPool = questionBank.filter(q => q.model === selectedModel);
  }

  if (levelPool.length === 0) {
    return questionBank[0];
  }

  // Random selection from filtered pool
  const idx = Math.floor(Math.random() * levelPool.length);
  return levelPool[idx];
}

export function injectOutputContext(
  question: Question,
  pastedOutput: string,
): Question {
  const output = pastedOutput.trim().length > 0
    ? pastedOutput
    : sampleOutputs[question.model];

  const injected = question.text.replace(/\[OUTPUT_\w+\]/g, output);
  return { ...question, text: injected, context: output };
}
