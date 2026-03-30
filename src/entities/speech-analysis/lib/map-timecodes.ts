import { getSecondsByTimestamp } from '@/shared/lib/utils';
import { RawSpeechTimecode, SpeechTimecode } from '../types';

export const mapTimecodes = (
  timecodes: RawSpeechTimecode[]
): SpeechTimecode[] =>
  timecodes.map(({ start, end, ...rest }) => ({
    start: getSecondsByTimestamp(start),
    end: getSecondsByTimestamp(end),
    ...rest,
  }));
