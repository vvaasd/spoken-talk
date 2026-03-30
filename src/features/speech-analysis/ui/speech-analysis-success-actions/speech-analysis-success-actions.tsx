import { ExternalLink, RefreshCcw } from 'lucide-react';
import Link from 'next/link';
import { ROUTER_PATHS } from '@/shared/const';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/kit';
import type { SpeechAnalysisSuccessActionsProps } from './speech-analysis-success-actions.types';

export const SpeechAnalysisSuccessActions = ({
  onResetAll,
  className,
}: SpeechAnalysisSuccessActionsProps) => {
  return (
    <div className={cn('flex gap-4', className)}>
      <Button size="lg" type="button" onClick={onResetAll}>
        <RefreshCcw className="size-4" />
        Новый анализ
      </Button>
      <Button asChild size="lg" type="button" variant={'outline'}>
        <Link href={ROUTER_PATHS.EXERCISES}>
          <ExternalLink className="size-4" />К упражнениям
        </Link>
      </Button>
    </div>
  );
};
