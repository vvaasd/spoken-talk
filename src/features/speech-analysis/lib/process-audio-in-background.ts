import {
  calculateSpeechMetrics,
  mapTimecodes,
  RawSpeechTimecode,
  MOCK_AI_RESPONSE,
} from '@/entities/speech-analysis';
import { updateAnalysis } from '@/entities/speech-analysis/server';

export async function processAudioInBackground(analysisId: string) {
  try {
    await new Promise((resolve) => setTimeout(resolve, 10000));
    const aiResponse: RawSpeechTimecode[] = MOCK_AI_RESPONSE;

    const timecodes = mapTimecodes(aiResponse);
    const metrics = calculateSpeechMetrics(timecodes);

    await updateAnalysis(analysisId, {
      status: 'SUCCESS',
      ...metrics,
      timecodes,
    });
  } catch (error) {
    console.error(`[Background Job Error] Анализ ${analysisId}:`, error);
    try {
      await updateAnalysis(analysisId, {
        status: 'ERROR',
      });
    } catch (dbError) {
      console.error(
        `Не удалось обновить статус ERROR для анализа ${analysisId}:`,
        dbError
      );
    }
  }
}
