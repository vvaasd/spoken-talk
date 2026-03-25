import type { SpeechMetrics } from '@/entities/speech-analysis';

export type SpeechAnalysisResultsProps =
  React.HTMLAttributes<HTMLDivElement> & {
    metrics: SpeechMetrics | undefined;
  };
