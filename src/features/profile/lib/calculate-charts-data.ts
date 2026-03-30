import type {
  SpeechAnalysisListItem,
  SpeechSkillsChartItem,
  SpeechCompositionChartItem,
} from '@/entities/speech-analysis';
import { SCORING_CONFIG } from '@/entities/speech-analysis';

export const calculateChartsData = (
  analysisList: SpeechAnalysisListItem[]
): {
  skills: SpeechSkillsChartItem[];
  composition: SpeechCompositionChartItem[];
} => {
  if (!analysisList.length) {
    return { skills: [], composition: [] };
  }

  // Calculate averages
  const count = analysisList.length;
  const totals = analysisList.reduce(
    (acc, item) => ({
      wpm: acc.wpm + item.wpm,
      parasite: acc.parasite + item.parasitePercent,
      pauses: acc.pauses + item.pausesPercent,
      badIntonation: acc.badIntonation + item.badIntonationPercent,
    }),
    { wpm: 0, parasite: 0, pauses: 0, badIntonation: 0 }
  );

  const avgWpm = totals.wpm / count;
  const avgParasite = totals.parasite / count;
  const avgPauses = totals.pauses / count;
  const avgBadIntonation = totals.badIntonation / count;

  // 1. Skills (Radar chart 0-100)
  const clarity = Math.max(
    0,
    100 - avgParasite * SCORING_CONFIG.parasites.penaltyPerPercent * 3
  );

  const confidence = Math.max(
    0,
    100 - avgBadIntonation * SCORING_CONFIG.intonation.penaltyPerPercent * 3
  );

  const fluency = Math.max(
    0,
    100 - avgPauses * SCORING_CONFIG.pauses.penaltyPerPercent * 3
  );

  // Rhythm: subtract penalty if wpm outside ideal boundaries
  let wpmPenalty = 0;
  if (avgWpm < SCORING_CONFIG.wpm.idealMin) {
    wpmPenalty =
      (SCORING_CONFIG.wpm.idealMin - avgWpm) *
      SCORING_CONFIG.wpm.penaltyPerWord;
  } else if (avgWpm > SCORING_CONFIG.wpm.idealMax) {
    wpmPenalty =
      (avgWpm - SCORING_CONFIG.wpm.idealMax) *
      SCORING_CONFIG.wpm.penaltyPerWord;
  }
  const rhythm = Math.max(0, 100 - wpmPenalty);

  const skills: SpeechSkillsChartItem[] = [
    { label: 'Чистота', value: Math.round(clarity) },
    { label: 'Плавность', value: Math.round(fluency) },
    { label: 'Уверенность', value: Math.round(confidence) },
    { label: 'Ритм', value: Math.round(rhythm) },
  ];

  // 2. Composition (Pie chart)
  const totalBad = avgParasite + avgPauses + avgBadIntonation;

  const clear = Math.max(0, 100 - totalBad);

  const composition: SpeechCompositionChartItem[] = [
    {
      label: 'Чистая речь',
      value: Math.round(clear),
      fill: 'var(--color-clear, #10b981)', // emerald-500
    },
    {
      label: 'Слова-паразиты',
      value: Math.round(avgParasite),
      fill: 'var(--color-filler, #f43f5e)', // rose-500
    },
    {
      label: 'Длинные паузы',
      value: Math.round(avgPauses),
      fill: 'var(--color-pauses, #eab308)', // yellow-500
    },
    {
      label: 'Неподходящая интонация',
      value: Math.round(avgBadIntonation),
      fill: 'var(--color-badInt, #f59e0b)', // amber-500
    },
  ];

  return {
    skills,
    composition,
  };
};
