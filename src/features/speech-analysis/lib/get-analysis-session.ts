import { SpeechTimecode } from '@/entities/speech-analysis';
import { getSessionById } from '@/entities/speech-analysis/server';
import type { GetSpeechAnalysisResponse } from '../types';

export async function getAnalysisSession(
  sessionId: string
): Promise<GetSpeechAnalysisResponse | null> {
  const session = await getSessionById(sessionId);

  if (!session) {
    return null;
  }

  const {
    id,
    status: sessionStatus,
    updatedAt,
    durationSec,
    totalWords,
    wpm,
    parasitePercent,
    pausesPercent,
    badIntonationPercent,
    overallScore,
  } = session;

  return {
    sessionId: id,
    sessionStatus,
    updatedAt: updatedAt.toISOString(),
    ...(sessionStatus === 'SUCCESS'
      ? {
          timecodes: (session.timecodes as SpeechTimecode[]) ?? [],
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
