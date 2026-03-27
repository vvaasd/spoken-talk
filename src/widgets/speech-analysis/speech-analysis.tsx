'use client';

import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { toast } from 'sonner';
import {
  SpeechAnalysisActions,
  SpeechAnalysisErrorActions,
  useSpeechAnalysisFlow,
  useSpeechAnalysisStore,
  SpeechAnalysisSuccessActions,
} from '@/features/speech-analysis';
import {
  ACCEPTED_AUDIO_FORMATS,
  ConfirmResetSpeechAnalysis,
  MAX_AUDIO_SIZE_MB,
} from '@/entities/speech-analysis';
import { USER_QUERY_KEYS } from '@/entities/user';
import { useConfirmDialog } from '@/shared/hooks';
import { cn } from '@/shared/lib/utils';
import { UploadDropzone } from '@/shared/ui/kit';
import { SpeechAnalysisResults, SpeechAnalysisWorkspace } from './ui';

export const SpeechAnalysis = () => {
  const { file, analysisStatus, resetFile, setFile, resetAnalysis } =
    useSpeechAnalysisStore(
      'file',
      'analysisStatus',
      'resetFile',
      'setFile',
      'resetAnalysis'
    );
  const { resetApi, s3Control, analysisData, isLoadingAnalysis } =
    useSpeechAnalysisFlow();

  const queryClient = useQueryClient();

  const { withConfirm, handleConfirm, isDialogOpen, setIsDialogOpen } =
    useConfirmDialog();

  useEffect(() => {
    if (analysisStatus === 'success') {
      toast.success('Анализ завершен! Результаты доступны ниже');
      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEYS.profile() });
    }
  }, [analysisStatus]);

  const skipConfirm = !(isLoadingAnalysis || analysisStatus === 'success');
  const hasFile = !!file;

  const onUpload = (file: File) => {
    if (MAX_AUDIO_SIZE_MB * 1024 * 1024 < file.size) {
      toast.error(
        <>
          Размер файла ({Math.ceil(file.size / 1024 / 1024)}&nbsp;МБ) превышает
          максимально&nbsp;допустимый размер ({MAX_AUDIO_SIZE_MB}
          &nbsp;МБ)
        </>
      );
      return;
    }

    if (!ACCEPTED_AUDIO_FORMATS.includes(file.type)) {
      toast.error(<>Формат {file.type} не&nbsp;поддерживается</>);
      return;
    }

    withConfirm(() => {
      resetAnalysis();
      resetApi();
      setFile(file);
    }, skipConfirm);
  };

  const onResetAll = () => {
    withConfirm(() => {
      resetAnalysis();
      resetApi();
      resetFile();
    }, skipConfirm);
  };

  return (
    <>
      <ConfirmResetSpeechAnalysis
        onConfirm={handleConfirm}
        onOpenChange={setIsDialogOpen}
        open={isDialogOpen}
        saved={analysisStatus === 'success'}
      />
      <div className="relative flex min-h-[calc(100vh-5rem-1px-5rem-1px-4rem-92px-24px)] grow flex-col gap-4">
        <SpeechAnalysisActions
          showResetButton={hasFile}
          onResetAll={onResetAll}
          onUpload={onUpload}
          uploadControl={s3Control}
        />

        <UploadDropzone
          hidden={hasFile}
          uploadOverride={onUpload}
          control={s3Control}
          multiple={false}
          accept={ACCEPTED_AUDIO_FORMATS.join(', ')}
          title="Бросайте файл сюда"
          description={`Поддерживаем MP3, WAV, M4A до ${MAX_AUDIO_SIZE_MB} МБ`}
          className={cn('size-full grow', {
            'absolute inset-0 z-100': hasFile,
          })}
        />
        <SpeechAnalysisWorkspace
          errorSlot={
            <SpeechAnalysisErrorActions
              disabled={!hasFile || isLoadingAnalysis}
              onResetAll={onResetAll}
            />
          }
        />

        <SpeechAnalysisResults metrics={analysisData?.metrics} />
        {analysisStatus === 'success' && (
          <SpeechAnalysisSuccessActions
            onResetAll={onResetAll}
            className="mt-4"
          />
        )}
      </div>
    </>
  );
};
