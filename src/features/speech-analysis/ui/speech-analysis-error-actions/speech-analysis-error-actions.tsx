import { ExternalLink, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { Button } from '@/shared/ui/kit';
import type { SpeechAnalysisErrorActionsProps } from './speech-analysis-error-actions.types';

export const SpeechAnalysisErrorActions = ({
  onResetAll,
  disabled,
}: SpeechAnalysisErrorActionsProps) => {
  return (
    <div className="flex gap-4">
      <Button disabled={disabled} size="lg" type="button" onClick={onResetAll}>
        <RefreshCcw className="size-4" />
        Перезагрузить страницу
      </Button>
      <Button
        asChild
        disabled={disabled}
        size="lg"
        type="button"
        variant={'outline'}>
        <Link href={ROUTER_PATHS.HOME}>
          <ExternalLink className="size-4" />
          На главную
        </Link>
      </Button>
    </div>
  );
};
