import { SpeechMetrics, SpeechTimecode } from '../types';
import { calculateOverallScore } from './calculate-overall-score';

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
      parasite: {
        count: 0,
        percent: 0,
      },
      pauses: {
        count: 0,
        percent: 0,
      },
      badIntonation: {
        count: 0,
        percent: 0,
      },
      overallScore: 0,
    };
  }

  const lastTimecodeIndex = timecodes.length - 1;
  const durationSec = timecodes[lastTimecodeIndex].end - timecodes[0].start;

  const { totalWords, parasiteCount, pausesCount, badIntonationCount } =
    countTypes(timecodes);

  const wpm = Math.round(totalWords / (durationSec / 60));
  const parasitePercent = +(totalWords / Math.max(parasiteCount, 1)).toFixed(2);
  const pausesPercent = +(totalWords / Math.max(pausesCount, 1)).toFixed(2);
  const badIntonationPercent = +(
    totalWords / Math.max(badIntonationCount, 1)
  ).toFixed(2);

  const parasite = {
    count: parasiteCount,
    percent: parasitePercent,
  };

  const pauses = {
    count: pausesCount,
    percent: pausesPercent,
  };

  const badIntonation = {
    count: badIntonationCount,
    percent: badIntonationPercent,
  };

  const overallScore = calculateOverallScore({
    wpm,
    parasite,
    pauses,
    badIntonation,
  });

  return {
    durationSec,
    totalWords,
    wpm,
    parasite,
    pauses,
    badIntonation,
    overallScore,
  };
};
