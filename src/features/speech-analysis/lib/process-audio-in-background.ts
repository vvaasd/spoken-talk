import {
  calculateSpeechMetrics,
  mapTimecodes,
  RawSpeechTimecode,
} from '@/entities/speech-analysis';
import { updateAnalysis } from '@/entities/speech-analysis/server';

const ML_REQUEST_TIMEOUT_MS = 60 * 60 * 1000; // 60 минут

export async function processAudioInBackground(
  analysisId: string,
  fileKey: string
) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(),
      ML_REQUEST_TIMEOUT_MS
    );

    const aiResponse = await fetch(process.env.ML_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fileKey }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!aiResponse.ok) {
      throw new Error('Ошибка ML сервиса');
    }

    const result = (await aiResponse.json()) as {
      items: RawSpeechTimecode[];
    };
    console.log(result.items);

    const timecodes = mapTimecodes(result.items);

    const metrics = calculateSpeechMetrics(timecodes);
    console.log(metrics);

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
