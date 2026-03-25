export type SpeechMetrics = {
  durationSec: number;
  totalWords: number;
  wpm: number;
  overallScore: number;
  parasite: {
    count: number;
    percent: number;
  };
  pauses: {
    count: number;
    percent: number;
  };
  badIntonation: {
    count: number;
    percent: number;
  };
};

export type DbSpeechMetrics = {
  durationSec: number | null;
  totalWords: number | null;
  wpm: number | null;
  parasiteCount: number | null;
  parasitePercent: number | null;
  pausesCount: number | null;
  pausesPercent: number | null;
  badIntonationCount: number | null;
  badIntonationPercent: number | null;
  overallScore: number | null;
};
