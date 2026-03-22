import {
  calculateSpeechMetrics,
  mapTimecodes,
  RawSpeechTimecode,
} from '@/entities/speech-analysis';
import { updateSession } from '@/entities/speech-analysis/server';

export async function processAudioInBackground(sessionId: string) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    const aiResponse: RawSpeechTimecode[] = [];

    const timecodes = mapTimecodes(aiResponse);
    const metrics = calculateSpeechMetrics(timecodes);

    await updateSession(sessionId, {
      status: 'SUCCESS',
      ...metrics,
      timecodes,
    });
  } catch (error) {
    console.error(`[Background Job Error] Сессия ${sessionId}:`, error);
    try {
      await updateSession(sessionId, {
        status: 'ERROR',
      });
    } catch (dbError) {
      console.error(
        `Не удалось обновить статус ERROR для сессии ${sessionId}:`,
        dbError
      );
    }
  }
}
