import { SpeechMetrics, SpeechTimecode } from '../types';
import { calculateOverallScore } from './calculate-overall-score';
import { calculatePercent } from './calculate-percent';

export const countTypes = (timecodes: SpeechTimecode[]) => {
  let totalWords = 0;
  let parasiteCount = 0;
  let pausesCount = 0;
  let badIntonationCount = 0;
  timecodes.forEach(({ type }) => {
    if (type === 'word') {
      totalWords++;
    }

    if (type === 'word-parasite') {
      parasiteCount++;
      totalWords++;
    }

    if (type === 'long-pause') {
      pausesCount++;
    }

    if (type === 'bad-intonation') {
      totalWords++;
      badIntonationCount++;
    }
  });

  return {
    totalWords,
    parasiteCount,
    pausesCount,
    badIntonationCount,
  };
};

export const calculateSpeechMetrics = (
  timecodes: SpeechTimecode[]
): SpeechMetrics => {
  if (timecodes.length < 5) {
    return {
      durationSec: 0,
      totalWords: 0,
      wpm: 0,
      parasiteCount: 0,
      parasitePercent: 0,
      pausesCount: 0,
      pausesPercent: 0,
      badIntonationCount: 0,
      badIntonationPercent: 0,
      overallScore: 0,
    };
  }

  const lastTimecodeIndex = timecodes.length - 1;
  const durationSec = timecodes[lastTimecodeIndex].end - timecodes[0].start;

  const { totalWords, parasiteCount, pausesCount, badIntonationCount } =
    countTypes(timecodes);

  const wpm = Math.round(totalWords / (durationSec / 60));
  const parasitePercent = calculatePercent(parasiteCount, totalWords);
  const pausesPercent = calculatePercent(pausesCount, totalWords);
  const badIntonationPercent = calculatePercent(badIntonationCount, totalWords);

  const overallScore = calculateOverallScore({
    wpm,
    parasitePercent,
    pausesPercent,
    badIntonationPercent,
  });

  return {
    durationSec,
    totalWords,
    wpm,
    parasiteCount,
    parasitePercent,
    pausesCount,
    pausesPercent,
    badIntonationCount,
    badIntonationPercent,
    overallScore,
  };
};
