export const SCORING_CONFIG = {
  baseScore: 100,
  minScore: 0,
  maxScore: 100,

  wpm: {
    idealMin: 120, // Нижняя граница идеального темпа
    idealMax: 140, // Верхняя граница идеального темпа
    penaltyPerWord: 0.5, // Штраф за каждое слово вне диапазона
  },

  parasites: {
    penaltyPerPercent: 2.5, // Штраф за каждый 1% паразитов в речи
  },

  pauses: {
    allowedPercent: 10, // Допустимый % времени на паузы (без штрафа)
    penaltyPerPercent: 1.5, // Штраф за каждый 1% пауз свыше нормы
  },

  intonation: {
    allowedPercent: 5, // Допустимый % плохой интонации (без штрафа)
    penaltyPerPercent: 2, // Штраф за каждый 1% плохой интонации свыше нормы
  },
} as const;
