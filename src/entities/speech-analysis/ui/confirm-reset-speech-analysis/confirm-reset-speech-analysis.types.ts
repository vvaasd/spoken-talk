import type { AlertDialogWrapperProps } from '@/shared/ui';

export type ConfirmResetSpeechAnalysisProps = Pick<
  AlertDialogWrapperProps,
  'onConfirm' | 'open' | 'onOpenChange'
> & {
  saved?: boolean;
};
