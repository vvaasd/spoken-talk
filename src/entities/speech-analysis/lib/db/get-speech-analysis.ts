import { prisma } from '@/shared/lib/db';
import { speechMetricsSchema } from '../../model';
import type { SpeechTimecode } from '../../types';

export const getSpeechAnalysis = async (analysisId: string) => {
  const dbAnalysis = await prisma.speechAnalysis.findUnique({
    where: { id: analysisId },
  });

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

  const metrics = speechMetricsSchema.parse({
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
};
