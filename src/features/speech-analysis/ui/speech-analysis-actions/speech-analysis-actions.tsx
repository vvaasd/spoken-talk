import { Mic, RotateCcw } from 'lucide-react';
import { ACCEPTED_AUDIO_FORMATS } from '@/entities/speech-analysis';
import { Button, UploadButton } from '@/shared/ui/kit';
import type { SpeechAnalysisActionsProps } from './speech-analysis-actions.types';

export const SpeechAnalysisActions = ({
  onUpload,
  onResetAll,
  showResetButton,
  uploadControl,
}: SpeechAnalysisActionsProps) => {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <Button
        type="button"
        disabled
        size="lg"
        className="shrink-0 gap-2 shadow-sm transition-all hover:-translate-y-0.5"
        variant="default">
        <Mic className="size-5" />
        <span className="font-semibold">Записать речь сейчас</span>
      </Button>

      <UploadButton
        control={uploadControl}
        uploadOverride={onUpload}
        accept={ACCEPTED_AUDIO_FORMATS.join(', ')}
        label="Загрузить аудиофайл"
        className="shrink-0"
      />
      {showResetButton && (
        <Button
          type="button"
          size="lg"
          variant="destructive"
          onClick={onResetAll}>
          <RotateCcw className="size-4" />
          Сброс
        </Button>
      )}
    </div>
  );
};
