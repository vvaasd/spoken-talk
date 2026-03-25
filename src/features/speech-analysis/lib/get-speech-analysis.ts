import { mapMetricsFromDb, SpeechTimecode } from '@/entities/speech-analysis';
import { getAnalysisById } from '@/entities/speech-analysis/server';
import type { GetSpeechAnalysisResponse } from '../types';

export async function getSpeechAnalysis(
  analysisId: string
): Promise<GetSpeechAnalysisResponse | null> {
  const dbAnalysis = await getAnalysisById(analysisId);

  if (!dbAnalysis) {
    return null;
  }

  const {
    id,
    status,
    timecodes,
    updatedAt,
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
  } = dbAnalysis;

  const metrics = mapMetricsFromDb({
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

  return {
    analysisId: id,
    analysisStatus: status,
    updatedAt: updatedAt.toISOString(),
    ...(status === 'SUCCESS'
      ? {
          timecodes: (timecodes as SpeechTimecode[]) ?? [],
          metrics: metrics,
        }
      : {}),
  };
}
