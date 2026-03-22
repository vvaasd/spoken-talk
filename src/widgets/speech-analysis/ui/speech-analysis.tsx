'use client';

import { useUploadFile } from '@better-upload/client';
import { Mic } from 'lucide-react';
import { useState } from 'react';
import { useAuthState } from '@/features/auth';
import {
  useNewSpeechAnalysisMutation,
  usePollingSpeechAnalysisQuery,
} from '@/features/speech-analysis';
import { ACCEPTED_AUDIO_FORMATS } from '@/entities/speech-analysis';
import { API_ENDPOINTS, API_URL, S3_API_ROUTES } from '@/shared/api';
import { joinPaths } from '@/shared/lib/utils';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  UploadDropzone,
  UploadButton,
  Button,
  WaveTimeline,
} from '@/shared/ui/kit';

const mockHistory = [
  { id: '1', date: '21 марта 2026, 12:00' },
  { id: '2', date: '18 марта 2026, 15:30' },
  { id: '3', date: '15 марта 2026, 09:15' },
];

export const SpeechAnalysis = () => {
  const { isAuth } = useAuthState();
  console.log(isAuth);

  const [analysisId, setAnalysisId] = useState<string | null>(null);

  const { control, isError, isSuccess, error, progress, isPending } =
    useUploadFile({
      api: joinPaths(API_URL, API_ENDPOINTS.S3.UPLOAD),
      route: S3_API_ROUTES.SPEECH,
      onUploadComplete: async (data) => {
        const fileKey = data.file.objectInfo.key;

        try {
          const { analysisId } = await newAnalysisMutation.mutateAsync({
            fileKey,
          });

          setAnalysisId(analysisId);
        } catch (err) {
          //!: handle error
          console.error('Не удалось запустить нейронку:', err);
        }
      },
    });

  const newAnalysisMutation = useNewSpeechAnalysisMutation();
  const analysisQuery = usePollingSpeechAnalysisQuery(
    {
      analysisId: analysisId || '',
    },
    true
  );
  console.log(
    analysisQuery.data?.analysisId,
    analysisQuery.data?.analysisStatus
  );

  console.log(
    'isError',
    isError,
    'isSuccess',
    isSuccess,
    'error',
    error,
    'progress',
    progress,
    'isPending',
    isPending
  );

  return (
    <div className="flex min-h-full flex-col gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Анализ речи</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Запишите свое выступление прямо здесь или загрузите готовый
            аудиофайл. ИИ разберет вашу речь на атомы.
          </p>
        </div>

        <Select defaultValue="new">
          <SelectTrigger>
            <SelectValue placeholder="Выберите сессию" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="new">Новый анализ</SelectItem>
            {mockHistory.map((analysis) => (
              <SelectItem key={analysis.id} value={analysis.id}>
                Анализ от {analysis.date}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex min-h-[calc(100vh-4rem-1px-5rem-1px-4rem-92px-24px)] grow flex-col gap-6">
        <div className="flex flex-wrap items-center gap-4">
          <Button
            disabled
            size="lg"
            className="shrink-0 gap-2 shadow-sm transition-all hover:-translate-y-0.5"
            variant="default">
            <Mic className="size-5" />
            <span className="font-semibold">Записать речь сейчас</span>
          </Button>

          <UploadButton
            control={control}
            accept={ACCEPTED_AUDIO_FORMATS}
            label="Загрузить аудиофайл"
            className="shrink-0"
          />
        </div>
        <UploadDropzone
          control={control}
          multiple={false}
          accept={ACCEPTED_AUDIO_FORMATS}
          title="Бросайте файл сюда"
          description="Поддерживаем MP3, WAV, M4A до 50 МБ"
          className="h-full grow"
        />
        <div className="mx-auto w-full">
          <WaveTimeline
            src="/Дапошлишвышнах.mp3"
            title="Dual Timeline"
            topTimeline={{
              height: 20,
              primaryLabelInterval: 5,
              timeInterval: 0.5,
            }}
            bottomTimeline={{
              height: 14,
              primaryLabelInterval: 1,
              timeInterval: 0.1,
            }}
          />
        </div>
      </div>
    </div>
  );
};
