import { SpeechMetrics } from '../types';
import { DbSpeechMetrics } from '../types';

export const mapMetricsForDb = ({
  durationSec,
  totalWords,
  overallScore,
  wpm,
  badIntonation: { count: badIntonationCount, percent: badIntonationPercent },
  parasite: { count: parasiteCount, percent: parasitePercent },
  pauses: { count: pausesCount, percent: pausesPercent },
}: SpeechMetrics): DbSpeechMetrics => ({
  durationSec,
  totalWords,
  overallScore,
  wpm,
  badIntonationCount,
  badIntonationPercent,
  parasiteCount,
  parasitePercent,
  pausesCount,
  pausesPercent,
});

export const mapMetricsFromDb = ({
  durationSec,
  totalWords,
  overallScore,
  wpm,
  badIntonationCount,
  badIntonationPercent,
  parasiteCount,
  parasitePercent,
  pausesCount,
  pausesPercent,
}: DbSpeechMetrics): SpeechMetrics => ({
  durationSec: durationSec ?? 0,
  totalWords: totalWords ?? 0,
  overallScore: overallScore ?? 0,
  wpm: wpm ?? 0,
  badIntonation: {
    count: badIntonationCount ?? 0,
    percent: badIntonationPercent ?? 0,
  },
  parasite: { count: parasiteCount ?? 0, percent: parasitePercent ?? 0 },
  pauses: { count: pausesCount ?? 0, percent: pausesPercent ?? 0 },
});
