import type { AnalysisStatus } from '@/entities/speech-analysis';

export const IN_PROGRESS_STAGES: AnalysisStatus[] = [
  'send-file',
  'create-analysis',
  'analyzing',
];

export const STAGE_MESSAGES: Partial<Record<AnalysisStatus, string>> = {
  'send-file': 'Отправляем файл',
  'create-analysis': 'Создаем анализ',
  analyzing: 'Анализируем речь',
};
