'use client';

import type { UploadHookControl } from '@better-upload/client';
import { Loader2, Upload } from 'lucide-react';
import { useId } from 'react';
import { cn } from '../../lib/utils';
import { Button } from './button';

type UploadButtonProps = {
  control: UploadHookControl<false>;
  id?: string;
  accept?: string;
  label?: string;
  className?: string;
  metadata?: Record<string, unknown>;
  uploadOverride?: (
    ...args: Parameters<UploadHookControl<false>['upload']>
  ) => void;

  // Add any additional props you need.
  disabled?: boolean;
};

export function UploadButton({
  control: { upload, isPending },
  id: _id,
  accept,
  label = 'Upload file',
  className,
  metadata,
  disabled,
  uploadOverride,
}: UploadButtonProps) {
  const id = useId();

  return (
    <Button
      size="lg"
      disabled={isPending || disabled}
      className={cn('relative', className)}
      type="button">
      <label htmlFor={_id || id} className="absolute inset-0 cursor-pointer">
        <input
          id={_id || id}
          disabled={isPending}
          className="absolute inset-0 size-0 opacity-0"
          type="file"
          accept={accept}
          onChange={(e) => {
            if (e.target.files?.[0] && !isPending) {
              if (uploadOverride) {
                uploadOverride(e.target.files[0], { metadata });
              } else {
                upload(e.target.files[0], { metadata });
              }
            }
            e.target.value = '';
          }}
        />
      </label>
      {isPending ? (
        <>
          <Loader2 className="size-4 animate-spin" />
          {label}
        </>
      ) : (
        <>
          <Upload className="size-4" />
          {label}
        </>
      )}
    </Button>
  );
}
