import { Loader2, Clock, Check, X } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { SPEECH_ANALYSIS_ERRORS } from '../../const';
import {
  IN_PROGRESS_STAGES,
  STAGE_MESSAGES,
} from './speech-analysis-status.const';
import type { SpeechAnalysisStatusProps } from './speech-analysis-status.types';

export const SpeechAnalysisStatus = ({
  status,
  errorStage,
}: SpeechAnalysisStatusProps) => {
  if (status === 'idle') {
    return (
      <div className="text-muted-foreground flex items-center gap-2">
        <Clock className="size-4" />
        <p>Ожидание запуска</p>
      </div>
    );
  }

  if (status === 'success') {
    return (
      <div className="flex items-center gap-2 text-emerald-500">
        <Check className="size-4" />
        <p>Анализ завершен!</p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="flex items-center gap-2 text-rose-500">
        <X />
        <p>{errorStage ? SPEECH_ANALYSIS_ERRORS[errorStage] : 'Ошибка'}</p>
      </div>
    );
  }

  const currentIndex = IN_PROGRESS_STAGES.indexOf(status);

  return (
    <div className="border-border/50 bg-card animate-in fade-in flex flex-col gap-3 rounded-lg border p-4 shadow-sm duration-300">
      <p className="text-foreground mb-1 text-sm font-medium">
        Выполнение анализа...
      </p>
      <div className="flex flex-col gap-3">
        {IN_PROGRESS_STAGES.map((stage, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;
          const isPending = index > currentIndex;

          return (
            <div
              key={stage}
              className={cn(
                'flex w-fit items-center gap-3 text-sm transition-opacity duration-300',
                isCompleted && 'text-muted-foreground',
                isCurrent && 'text-foreground font-medium',
                isPending && 'text-muted-foreground opacity-50'
              )}>
              {isCompleted && <Check className="size-4 text-emerald-500" />}
              {isCurrent && (
                <Loader2 className="text-primary size-4 animate-spin" />
              )}
              {isPending && <Clock className="size-4" />}
              <span>{STAGE_MESSAGES[stage]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
