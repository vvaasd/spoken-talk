import type { SpeechTimecode } from '@/entities/speech-analysis';

export type SpeechAnalysisTimelineProps = {
  timecodes?: SpeechTimecode[];
  fileUrl: string;
  isLoadingTimecodes: boolean;
};
