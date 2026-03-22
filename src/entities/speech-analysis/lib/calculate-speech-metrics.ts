import { SpeechMetrics, SpeechTimecode } from '../types';
import { calculateOverallScore } from './calculate-overall-score';

export const calculateSpeechMetrics = (
  timecodes: SpeechTimecode[]
): SpeechMetrics => {
  if (timecodes.length < 5) {
    return {
      durationSec: 0,
      totalWords: 0,
      wpm: 0,
      parasitePercent: 0,
      pausesPercent: 0,
      badIntonationPercent: 0,
      overallScore: 0,
    };
  }

  const lastTimecodeIndex = timecodes.length - 1;
  const durationSec = timecodes[lastTimecodeIndex].end - timecodes[0].start;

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

  const wpm = totalWords / (durationSec / 60);
  const parasitePercent = totalWords / Math.max(parasiteCount, 1);
  const pausesPercent = totalWords / Math.max(pausesCount, 1);
  const badIntonationPercent = totalWords / Math.max(badIntonationCount, 1);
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
    parasitePercent,
    pausesPercent,
    badIntonationPercent,
    overallScore,
  };
};
