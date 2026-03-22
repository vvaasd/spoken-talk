import { SCORING_CONFIG } from '../const';
import type { SpeechMetrics } from '../types';

export const calculateOverallScore = ({
  wpm,
  parasitePercent,
  pausesPercent,
  badIntonationPercent,
}: Pick<
  SpeechMetrics,
  'wpm' | 'parasitePercent' | 'pausesPercent' | 'badIntonationPercent'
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
  score -= parasitePercent * config.parasites.penaltyPerPercent;

  // 3. Штраф за зависания (паузы, выходящие за рамки дозволенного)
  if (pausesPercent > config.pauses.allowedPercent) {
    score -=
      (pausesPercent - config.pauses.allowedPercent) *
      config.pauses.penaltyPerPercent;
  }

  // 4. Штраф за интонацию (сверх допустимой погрешности)
  if (badIntonationPercent > config.intonation.allowedPercent) {
    score -=
      (badIntonationPercent - config.intonation.allowedPercent) *
      config.intonation.penaltyPerPercent;
  }

  return Math.max(
    config.minScore,
    Math.min(config.maxScore, Math.round(score))
  );
};
