import { SCORING_CONFIG } from '../const';
import type { SpeechMetrics } from '../types';

export const calculateOverallScore = ({
  wpm,
  parasite,
  pauses,
  badIntonation,
}: Pick<
  SpeechMetrics,
  'wpm' | 'parasite' | 'pauses' | 'badIntonation'
>): number => {
  const config = SCORING_CONFIG;
  let score = config.baseScore;

  // 1. Штраф за темп речи (WPM)
  if (wpm < config.wpm.idealMin) {
    score -= (config.wpm.idealMin - wpm) * config.wpm.penaltyPerWord;
  } else if (wpm > config.wpm.idealMax) {
    score -= (wpm - config.wpm.idealMax) * config.wpm.penaltyPerWord;
  }

  // 2. Штраф за слова-паразиты (начисляется всегда, идеала тут нет)
  score -= parasite.percent * config.parasites.penaltyPerPercent;

  // 3. Штраф за зависания (паузы, выходящие за рамки дозволенного)
  if (pauses.percent > config.pauses.allowedPercent) {
    score -=
      (pauses.percent - config.pauses.allowedPercent) *
      config.pauses.penaltyPerPercent;
  }

  // 4. Штраф за интонацию (сверх допустимой погрешности)
  if (badIntonation.percent > config.intonation.allowedPercent) {
    score -=
      (badIntonation.percent - config.intonation.allowedPercent) *
      config.intonation.penaltyPerPercent;
  }

  return Math.max(
    config.minScore,
    Math.min(config.maxScore, Math.round(score))
  );
};
