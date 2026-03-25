import type { SpeechTimecode } from '@/entities/speech-analysis';

export const DEFAULT_TIMECODES: SpeechTimecode[] = [
  { start: 0, end: 1, content: 'после', type: 'word' },
  { start: 1, end: 2, content: 'анализа', type: 'word' },
  { start: 2, end: 3, content: 'здесь', type: 'word' },
  { start: 3, end: 4, content: 'появятся', type: 'word' },
  { start: 4, end: 5, content: 'таймкоды', type: 'word' },
];
