import type { SpeechTimecode } from '../../types';

export type TimecodesListProps = {
  loading: boolean;
  timecodes: SpeechTimecode[];
  onTimecodeClick?: (startTime: number) => void;
};
