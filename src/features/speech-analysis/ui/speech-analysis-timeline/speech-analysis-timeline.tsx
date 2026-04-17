'use client';

import { useRef } from 'react';
import { TimecodesList } from '@/entities/speech-analysis';
import { storageService } from '@/shared/lib/utils';
import { WaveTimeline, WaveTimelineRef } from '@/shared/ui/kit';
import { DEFAULT_TIMECODES } from '../../const';
import type { SpeechAnalysisTimelineProps } from './speech-analysis-timeline.types';

export const SpeechAnalysisTimeline = ({
  timecodes,
  fileUrl,
  isLoadingTimecodes,
}: SpeechAnalysisTimelineProps) => {
  const timelineRef = useRef<WaveTimelineRef>(null);

  const savedVolume = storageService.get<number>(
    'spoken-talk-player-default-volume'
  );
  console.log(timecodes);
  return (
    <WaveTimeline
      ref={timelineRef}
      src={fileUrl}
      title="Аудиофайл"
      defaultVolume={savedVolume ?? 0.2}
      topTimeline={{
        height: 20,
        primaryLabelInterval: 5,
        timeInterval: 0.5,
      }}
      bottomTimeline={{
        height: 14,
        primaryLabelInterval: 1,
        timeInterval: 0.1,
      }}>
      <TimecodesList
        timecodes={timecodes || DEFAULT_TIMECODES}
        loading={isLoadingTimecodes}
        onTimecodeClick={(time) => {
          if (timecodes) {
            timelineRef.current?.setTime(time);
          }
        }}
      />
    </WaveTimeline>
  );
};
