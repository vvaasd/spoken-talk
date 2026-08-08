'use client';

import { Mic, Square, X } from 'lucide-react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'motion/react';
import { toast } from 'sonner';
import { useAudioRecorder } from '@/shared/hooks';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/kit';
import type { VoiceRecorderButtonProps } from './voice-recorder-button.types';

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

export const VoiceRecorderButton = ({
  onRecordingComplete,
}: VoiceRecorderButtonProps) => {
  const { status, duration, start, stop, cancel } = useAudioRecorder();

  const isRecording = status === 'recording';

  const handleStart = async () => {
    const { error } = await start();
    if (error) {
      toast.error(error);
    }
  };

  const handleStop = async () => {
    const file = await stop();
    if (file) {
      onRecordingComplete(file);
    }
  };

  const handleCancel = () => {
    cancel();
    toast.info('Запись отменена');
  };

  return (
    <LazyMotion features={domAnimation}>
      <AnimatePresence mode="wait">
        {!isRecording ? (
          <m.div
            key="idle"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}>
            <Button type="button" size="lg" onClick={handleStart}>
              <Mic className="size-5" />
              <span className="font-semibold">Записать речь сейчас</span>
            </Button>
          </m.div>
        ) : (
          <m.div
            key="recording"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="flex items-center gap-3">
            {/* Recording indicator */}
            <div className="border-destructive/20 bg-destructive/5 flex items-center gap-2.5 rounded-lg border px-4 py-2">
              <span className="relative flex size-2.5">
                <span className="bg-destructive absolute inline-flex size-full animate-ping rounded-full opacity-75" />
                <span className="bg-destructive relative inline-flex size-2.5 rounded-full" />
              </span>
              <span
                className={cn(
                  'font-mono text-sm font-medium tracking-wider tabular-nums',
                  'text-destructive'
                )}>
                {formatTime(duration)}
              </span>
            </div>

            <Button
              type="button"
              size="lg"
              variant="default"
              onClick={handleStop}>
              <Square className="size-4" />
              <span className="font-semibold">Завершить</span>
            </Button>

            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleCancel}>
              <X className="size-4" />
              <span className="font-semibold">Отмена</span>
            </Button>
          </m.div>
        )}
      </AnimatePresence>
    </LazyMotion>
  );
};
