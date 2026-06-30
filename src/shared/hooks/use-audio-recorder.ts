import { useRef, useState } from 'react';

type AudioRecorderStatus = 'idle' | 'recording';

type StartResult = { error?: string };

type UseAudioRecorderReturn = {
  status: AudioRecorderStatus;
  duration: number;
  start: () => Promise<StartResult>;
  stop: () => Promise<File | null>;
  cancel: () => void;
};

const RECORDER_MIME_TYPE = 'audio/webm';
const RECORDER_FALLBACK_MIME_TYPE = 'audio/ogg; codecs=opus';
const OUTPUT_FILE_NAME = 'recording.wav';
const OUTPUT_MIME_TYPE = 'audio/wav';
const TIMER_INTERVAL_MS = 1000;

const getSupportedMimeType = (): string => {
  if (MediaRecorder.isTypeSupported(RECORDER_MIME_TYPE)) {
    return RECORDER_MIME_TYPE;
  }
  if (MediaRecorder.isTypeSupported(RECORDER_FALLBACK_MIME_TYPE)) {
    return RECORDER_FALLBACK_MIME_TYPE;
  }
  return '';
};

export const useAudioRecorder = (): UseAudioRecorderReturn => {
  const [status, setStatus] = useState<AudioRecorderStatus>('idle');
  const [duration, setDuration] = useState(0);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const resolveStopRef = useRef<((file: File | null) => void) | null>(null);

  const cleanup = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    mediaRecorderRef.current = null;
    chunksRef.current = [];
    setDuration(0);
  };

  const start = async (): Promise<StartResult> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: OUTPUT_MIME_TYPE });
        const file = new File([blob], OUTPUT_FILE_NAME, {
          type: OUTPUT_MIME_TYPE,
        });

        cleanup();
        setStatus('idle');

        if (resolveStopRef.current) {
          resolveStopRef.current(file);
          resolveStopRef.current = null;
        }
      };

      recorder.onerror = () => {
        cleanup();
        setStatus('idle');

        if (resolveStopRef.current) {
          resolveStopRef.current(null);
          resolveStopRef.current = null;
        }
      };

      recorder.start();
      setStatus('recording');

      setDuration(0);
      timerRef.current = setInterval(() => {
        setDuration((prev) => prev + 1);
      }, TIMER_INTERVAL_MS);

      return {};
    } catch (err) {
      const error =
        err instanceof DOMException && err.name === 'NotAllowedError'
          ? 'Доступ к микрофону запрещён. Разрешите доступ в настройках браузера.'
          : 'Не удалось получить доступ к микрофону';

      cleanup();
      return { error };
    }
  };

  const stop = (): Promise<File | null> => {
    return new Promise((resolve) => {
      const recorder = mediaRecorderRef.current;

      if (!recorder || recorder.state !== 'recording') {
        resolve(null);
        return;
      }

      resolveStopRef.current = resolve;
      recorder.stop();
    });
  };

  const cancel = () => {
    const recorder = mediaRecorderRef.current;

    if (recorder && recorder.state === 'recording') {
      // Remove onstop handler to prevent file creation
      recorder.onstop = null;
      recorder.stop();
    }

    cleanup();
    setStatus('idle');
  };

  return {
    status,
    duration,
    start,
    stop,
    cancel,
  };
};
