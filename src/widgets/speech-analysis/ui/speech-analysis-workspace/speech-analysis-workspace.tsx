'use client';

import { AuthLinks, AuthView } from '@/features/auth';
import {
  useSpeechAnalysisFlow,
  SpeechAnalysisStatus,
  SpeechAnalysisTimeline,
} from '@/features/speech-analysis';
import { useSpeechAnalysisStore } from '@/entities/speech-analysis';
import { Button } from '@/shared/ui/kit';
import { SpeechAnalysisWorkspaceProps } from './speech-analysis-workspace.types';

export const SpeechAnalysisWorkspace = ({
  errorSlot,
}: SpeechAnalysisWorkspaceProps) => {
  const { analysisData, isLoadingAnalysis, submitAudioFile } =
    useSpeechAnalysisFlow();
  const { fileUrl, analysisStatus, errorStage, file } = useSpeechAnalysisStore(
    'fileUrl',
    'analysisStatus',
    'errorStage',
    'file'
  );

  const hasFile = !!(file && fileUrl);

  const submitDisabled = !hasFile || isLoadingAnalysis;

  if (!hasFile) {
    return null;
  }

  return (
    <div className="flex size-full grow flex-col gap-4">
      <SpeechAnalysisTimeline
        fileUrl={fileUrl}
        timecodes={analysisData?.timecodes}
        isLoadingTimecodes={isLoadingAnalysis}
      />
      {analysisStatus !== 'success' && (
        <SpeechAnalysisStatus status={analysisStatus} errorStage={errorStage} />
      )}
      {analysisStatus === 'error' && errorSlot}
      {analysisStatus === 'idle' && (
        <AuthView
          fallback={
            <div className="border-border bg-muted/50 flex h-full grow flex-col items-center justify-center gap-2 rounded-md border px-4 py-12 text-center">
              <p className="text-muted-foreground text-sm text-balance">
                Для запуска анализа необходимо войти в аккаунт
              </p>
              <AuthLinks />
            </div>
          }>
          <Button
            disabled={submitDisabled}
            size="lg"
            type="button"
            onClick={() => submitAudioFile(file)}>
            Запустить анализ
          </Button>
        </AuthView>
      )}
    </div>
  );
};
