import { useCallback, useRef, useState } from 'react';

export const useConfirmDialog = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const pendingActionRef = useRef<(() => void) | null>(null);

  const withConfirm = useCallback(
    (callback: () => void, shouldSkip?: boolean) => {
      if (shouldSkip) {
        callback();
        return;
      }
      pendingActionRef.current = callback;
      setIsDialogOpen(true);
    },
    []
  );

  const handleConfirm = useCallback(() => {
    if (pendingActionRef.current) {
      pendingActionRef.current();
      pendingActionRef.current = null;
    }
    setIsDialogOpen(false);
  }, []);

  return { isDialogOpen, setIsDialogOpen, withConfirm, handleConfirm };
};
