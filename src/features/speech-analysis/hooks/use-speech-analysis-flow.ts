import { FileUploadInfo, useUploadFile } from '@better-upload/client';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { toast } from 'sonner';
import {
  type AnalysisStage,
  useSpeechAnalysisStore,
} from '@/entities/speech-analysis';
import { USER_QUERY_KEYS } from '@/entities/user';
import { API_ENDPOINTS, API_URL, S3_API_ROUTES } from '@/shared/api';
import { joinPaths } from '@/shared/lib/utils';
import {
  MAX_POLLING_ERRORS,
  SPEECH_ANALYSIS_QUERY_KEYS,
  useNewSpeechAnalysisMutation,
  usePollingSpeechAnalysisQuery,
} from '../api';
import { SPEECH_ANALYSIS_ERRORS } from '../const';

export const useSpeechAnalysisFlow = () => {
  const {
    analysisId,
    analysisStatus,
    pollingErrorsCount,
    setAnalysisId,
    setAnalysisStatus,
    setErrorStage,
    incrementPollingErrorsCount,
  } = useSpeechAnalysisStore(
    'analysisId',
    'analysisStatus',
    'pollingErrorsCount',
    'setAnalysisId',
    'setAnalysisStatus',
    'setErrorStage',
    'incrementPollingErrorsCount'
  );

  const queryClient = useQueryClient();
  const newAnalysisMutation = useNewSpeechAnalysisMutation();

  const onPollingError = () => {
    incrementPollingErrorsCount();
  };

  const analysisQuery = usePollingSpeechAnalysisQuery(
    {
      analysisId: analysisId || '',
    },
    onPollingError
  );

  useEffect(() => {
    if (pollingErrorsCount >= MAX_POLLING_ERRORS) {
      setErrorStage('analyzing');
    }
  }, [pollingErrorsCount]);

  useEffect(() => {
    const queryAnalysisStatus = analysisQuery.data?.analysisStatus;

    if (queryAnalysisStatus === 'SUCCESS') {
      if (analysisStatus !== 'success') {
        setAnalysisStatus('success');
      }
    } else if (queryAnalysisStatus === 'ERROR') {
      if (analysisStatus !== 'analyzing') {
        setErrorStage('analyzing');
      }
    } else if (queryAnalysisStatus === 'PENDING') {
      if (analysisStatus !== 'analyzing') {
        setAnalysisStatus('analyzing');
      }
    }
  }, [analysisQuery.data, analysisStatus, setAnalysisStatus, setErrorStage]);

  const handleSetErrorStage = (stage: AnalysisStage) => {
    setErrorStage(stage);
    toast.error(SPEECH_ANALYSIS_ERRORS[stage]);
  };

  const createAnalysis = async (
    data: {
      metadata: unknown;
    } & {
      file: FileUploadInfo<'complete'>;
    }
  ) => {
    const fileKey = data.file.objectInfo.key;
    setAnalysisStatus('create-analysis');

    try {
      const { analysisId } = await newAnalysisMutation.mutateAsync({
        fileKey,
      });

      queryClient.invalidateQueries({ queryKey: USER_QUERY_KEYS.profile() });

      // start polling (it calls queryFn of usePollingSpeechAnalysisQuery)
      setAnalysisId(analysisId);
      setAnalysisStatus('analyzing');
    } catch (err) {
      handleSetErrorStage('create-analysis');
      console.error('Ошибка создания анализа:', err);
    }
  };

  const handleUploadError = (err: unknown) => {
    handleSetErrorStage('send-file');
    console.error('Ошибка отправки файла:', err);
  };

  const s3Uploader = useUploadFile({
    api: joinPaths(API_URL, API_ENDPOINTS.S3.UPLOAD),
    route: S3_API_ROUTES.SPEECH,
    onUploadComplete: createAnalysis,
    onError: handleUploadError,
  });

  const submitAudioFile = async (file: File) => {
    setAnalysisStatus('send-file');
    try {
      await s3Uploader.uploadAsync(file);
    } catch (err) {
      handleSetErrorStage('send-file');
      console.error('Ошибка отправки файла:', err);
    }
  };

  const resetApi = () => {
    if (analysisId) {
      queryClient.resetQueries({
        queryKey: SPEECH_ANALYSIS_QUERY_KEYS.analysis(analysisId),
      });
    }
    newAnalysisMutation.reset();
  };

  const isLoadingAnalysis = [
    'send-file',
    'create-analysis',
    'analyzing',
  ].includes(analysisStatus);

  return {
    submitAudioFile,
    resetApi,
    s3Control: s3Uploader.control,
    analysisData: analysisQuery.data || null,
    isLoadingAnalysis,
  };
};
