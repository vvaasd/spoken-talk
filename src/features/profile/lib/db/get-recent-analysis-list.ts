import { z } from 'zod';
import { speechAnalysisListItemSchema } from '@/entities/speech-analysis';
import { prisma } from '@/shared/lib/db';
import { PROFILE_STATS_CONFIG } from '../../const';

export const getRecentAnalysisList = async (userId: string) => {
  const dbList = await prisma.speechAnalysis.findMany({
    where: { userId, status: 'SUCCESS' },
    orderBy: { createdAt: 'desc' },
    take: PROFILE_STATS_CONFIG.MAX_HISTORY_ANALYSES,
    select: {
      id: true,
      totalWords: true,
      durationSec: true,
      overallScore: true,
      wpm: true,
      parasitePercent: true,
      pausesPercent: true,
      badIntonationPercent: true,
      createdAt: true,
    },
  });

  return z.array(speechAnalysisListItemSchema).parse(dbList);
};
