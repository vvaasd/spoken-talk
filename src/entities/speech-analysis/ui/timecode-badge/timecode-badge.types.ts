import type { SpeechTimecode } from '../../types';

export type TimecodeBadgeProps = {
  type: SpeechTimecode['type'];
  content: SpeechTimecode['content'];
  onClick?: () => void;
};
