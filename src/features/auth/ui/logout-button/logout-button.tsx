'use client';

import { LogOut } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/kit';
import { useLogoutMutation } from '../../api';
import type { LogoutButtonProps } from './logout-button.types';

export const LogoutButton = ({ className, ...props }: LogoutButtonProps) => {
  const { mutate: logout, isPending } = useLogoutMutation();

  return (
    <Button
      type="button"
      variant="outline"
      className={cn(
        'group hover:text-destructive/80! hover:border-destructive/80!',
        className
      )}
      onClick={() => logout()}
      disabled={isPending}
      {...props}>
      <LogOut className="size-4" />
      Выйти
    </Button>
  );
};
