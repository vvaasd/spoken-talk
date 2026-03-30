'use client';

import type { UploadHookControl } from '@better-upload/client';
import { Loader2, Upload } from 'lucide-react';
import { useId } from 'react';
import { useDropzone } from 'react-dropzone';
import { useIsGlobalDragging } from '../../hooks';
import { cn } from '../../lib/utils';

type UploadDropzoneBaseProps = {
  id?: string;
  accept?: string;
  title?: string;
  className?: string;
  metadata?: Record<string, unknown>;
  hidden?: boolean;
  disabled?: boolean;
  description?:
    | {
        fileTypes?: string;
        maxFileSize?: string;
        maxFiles?: number;
      }
    | string;
};

type UploadDropzoneProps = UploadDropzoneBaseProps &
  (
    | {
        control: UploadHookControl<true>;
        multiple?: true;
        uploadOverride?: (
          ...args: Parameters<UploadHookControl<true>['upload']>
        ) => void;
      }
    | {
        control: UploadHookControl<false>;
        multiple: false;
        uploadOverride?: (
          ...args: Parameters<UploadHookControl<false>['upload']>
        ) => void;
      }
  );

export function UploadDropzone(props: UploadDropzoneProps) {
  const isGlobalDragActive = useIsGlobalDragging();

  const {
    control: { upload, isPending },
    multiple = true,
    id: _id,
    accept,
    title = 'Drag and drop files here',
    className,
    metadata,
    description,
    uploadOverride,
    hidden,
    disabled,
  } = props;
  const id = useId();

  const { getRootProps, getInputProps, isDragActive, inputRef } = useDropzone({
    onDrop: (files) => {
      if (files.length > 0 && !isPending) {
        if (!multiple) {
          if (uploadOverride) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (uploadOverride as any)(files[0], { metadata });
          } else {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (upload as any)(files[0], { metadata });
          }
        } else {
          if (uploadOverride) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (uploadOverride as any)(files, { metadata });
          } else {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            (upload as any)(files, { metadata });
          }
        }
      }
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    },
    noClick: true,
    multiple,
  });

  if (hidden && !isGlobalDragActive) return null;

  return (
    <div
      className={cn(
        'border-input text-foreground relative flex flex-col rounded-lg border border-dashed transition-colors',
        {
          'border-primary/80': isDragActive,
        },
        className
      )}>
      <label
        {...getRootProps()}
        className={cn(
          'dark:bg-input/10 flex h-full w-full min-w-72 grow cursor-pointer flex-col items-center justify-center rounded-lg bg-transparent px-2 py-6 transition-colors',
          {
            'text-muted-foreground cursor-not-allowed': isPending,
            'hover:bg-accent dark:hover:bg-accent/40': !isPending,
            'opacity-0': isDragActive,
          }
        )}
        htmlFor={_id || id}>
        <div className="my-2">
          {isPending ? (
            <Loader2 className="size-6 animate-spin" />
          ) : (
            <Upload className="size-6" />
          )}
        </div>

        <div className="mt-3 space-y-1 text-center">
          <p className="text-sm font-semibold">{title}</p>

          <p className="text-muted-foreground max-w-64 text-xs">
            {typeof description === 'string' ? (
              description
            ) : (
              <>
                {description?.maxFiles &&
                  `You can upload ${description.maxFiles} file${description.maxFiles !== 1 ? 's' : ''}.`}{' '}
                {description?.maxFileSize &&
                  `${description.maxFiles !== 1 ? 'Each u' : 'U'}p to ${description.maxFileSize}.`}{' '}
                {description?.fileTypes && `Accepted ${description.fileTypes}.`}
              </>
            )}
          </p>
        </div>

        <input
          {...getInputProps()}
          type="file"
          id={_id || id}
          accept={accept}
          disabled={isPending || disabled}
        />
      </label>

      {isDragActive && (
        <div className="pointer-events-none absolute inset-0 rounded-lg">
          <div className="dark:bg-accent/40 bg-accent flex size-full flex-col items-center justify-center rounded-lg">
            <div className="my-2">
              <Upload className="size-6" />
            </div>

            <p className="mt-3 text-sm font-semibold">{title}</p>
          </div>
        </div>
      )}
    </div>
  );
}
