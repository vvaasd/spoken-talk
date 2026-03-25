import { Loader2, Clock, Check, X } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { SPEECH_ANALYSIS_ERRORS } from '../../const';
import { AnalysisStatus } from '../../types';
import type { SpeechAnalysisStatusProps } from './speech-analysis-status.types';

const spinner = <Loader2 className="animate-spin" />;

export const SpeechAnalysisStatus = ({
  status,
  errorStage,
}: SpeechAnalysisStatusProps) => {
  const STATUSES: Record<
    AnalysisStatus,
    { icon: React.ReactNode; message: string }
  > = {
    idle: {
      icon: <Clock className="text-muted-foreground" />,
      message: 'Ожидание запуска',
    },
    'send-file': {
      icon: spinner,
      message: 'Отправляем файл...',
    },
    'create-analysis': {
      icon: spinner,
      message: 'Создаем анализ...',
    },
    analyzing: {
      icon: spinner,
      message: 'Анализируем речь...',
    },
    success: {
      icon: <Check />,
      message: 'Анализ завершен!',
    },
    error: {
      icon: <X />,
      message: errorStage ? SPEECH_ANALYSIS_ERRORS[errorStage] : 'Ошибка',
    },
  };

  return (
    <div className="flex gap-2">
      {STATUSES[status].icon}
      <p className={cn({ 'text-muted-foreground': status === 'idle' })}>
        {STATUSES[status].message}
      </p>
    </div>
  );
};
