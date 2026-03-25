import { useCallback, useState } from 'react';

export const useDialog = () => {
  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  const openDialog = useCallback(() => {
    setIsDialogOpen(true);
  }, []);
  const closeDialog = useCallback(() => {
    setIsDialogOpen(false);
  }, []);
  const toggleDialog = useCallback(() => {
    setIsDialogOpen((prev) => !prev);
  }, []);

  return {
    isDialogOpen,
    setIsDialogOpen,
    openDialog,
    closeDialog,
    toggleDialog,
  };
};
