import { AlertDialogWrapper } from '@/shared/ui';
import type { ConfirmResetSpeechAnalysisProps } from './confirm-reset-speech-analysis.types';

export const ConfirmResetSpeechAnalysis = ({
  onConfirm,
  open,
  onOpenChange,
  saved,
}: ConfirmResetSpeechAnalysisProps) => {
  return (
    <AlertDialogWrapper
      open={open}
      onOpenChange={onOpenChange}
      onConfirm={onConfirm}
      title="Начать заново?"
      description={
        saved
          ? 'Это очистит текущий экран. Не\u00A0волнуйтесь\u00A0— результаты текущего анализа уже сохранены, вы\u00A0найдете их в\u00A0личном кабинете.'
          : 'Данные будут утеряны. Вы уверены, что\u00A0хотите продолжить?'
      }
    />
  );
};
