import { SpeechTimecode } from '@/entities/speech-analysis';
import { getAnalysisById } from '@/entities/speech-analysis/server';
import type { GetSpeechAnalysisResponse } from '../types';

export async function getSpeechAnalysis(
  analysisId: string
): Promise<GetSpeechAnalysisResponse | null> {
  const analysis = await getAnalysisById(analysisId);

  if (!analysis) {
    return null;
  }

  const {
    id,
    status: analysisStatus,
    updatedAt,
    durationSec,
    totalWords,
    wpm,
    parasitePercent,
    pausesPercent,
    badIntonationPercent,
    overallScore,
  } = analysis;

  return {
    analysisId: id,
    analysisStatus,
    updatedAt: updatedAt.toISOString(),
    ...(analysisStatus === 'SUCCESS'
      ? {
          timecodes: (analysis.timecodes as SpeechTimecode[]) ?? [],
          metrics: {
            durationSec: durationSec ?? 0,
            totalWords: totalWords ?? 0,
            wpm: wpm ?? 0,
            parasitePercent: parasitePercent ?? 0,
            pausesPercent: pausesPercent ?? 0,
            badIntonationPercent: badIntonationPercent ?? 0,
            overallScore: overallScore ?? 0,
          },
        }
      : {}),
  };
}
