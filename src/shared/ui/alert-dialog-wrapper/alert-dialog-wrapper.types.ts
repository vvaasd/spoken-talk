export type AlertDialogWrapperProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onConfirm: () => void;
  description: string;
  title?: string;
  actionText?: string;
  cancelText?: string;
};
