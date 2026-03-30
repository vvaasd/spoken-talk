import type { AnalysisStage } from '@/entities/speech-analysis';

export const SPEECH_ANALYSIS_ERRORS: Record<AnalysisStage, string> = {
  'send-file': 'Ошибка отправки файла. Попробуйте позже',
  'create-analysis': 'Ошибка создания анализа. Попробуйте позже',
  analyzing: 'Ошибка анализа. Попробуйте позже',
};
