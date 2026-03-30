import { UploadHookControl } from '@better-upload/client';

export type SpeechAnalysisActionsProps = {
  onUpload: (file: File) => void;
  onResetAll: () => void;
  showResetButton?: boolean;
  uploadControl: UploadHookControl<false>;
};
