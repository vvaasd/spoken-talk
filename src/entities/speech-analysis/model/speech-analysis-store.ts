import { create } from 'zustand';
import { useShallowPick } from '@/shared/lib/utils';
import type { SpeechAnalysisState } from './types';

export const baseSpeechAnalysisStore = create<SpeechAnalysisState>(
  (set, _, store) => ({
    file: null,
    fileUrl: null,
    analysisStatus: 'idle',
    analysisId: null,
    pollingErrorsCount: 0,
    errorStage: null,

    setFile: (file) =>
      set({ file, fileUrl: file ? URL.createObjectURL(file) : null }),
    resetFile: () => set({ file: null, fileUrl: null }),

    setAnalysisId: (analysisId) => set({ analysisId }),

    setAnalysisStatus: (analysisStatus) => set({ analysisStatus }),
    setErrorStage: (stage) => {
      return set({
        analysisStatus: 'error',
        errorStage: stage,
      });
    },

    resetAnalysis: () =>
      set({
        analysisStatus: 'idle',
        analysisId: null,
        pollingErrorsCount: 0,
        errorStage: null,
      }),

    incrementPollingErrorsCount: () =>
      set((state) => ({ pollingErrorsCount: state.pollingErrorsCount + 1 })),
    resetPollingErrorsCount: () => set({ pollingErrorsCount: 0 }),

    resetStore: () => set(store.getInitialState() as SpeechAnalysisState),
  })
);

export const useSpeechAnalysisStore = <K extends keyof SpeechAnalysisState>(
  ...keys: K[]
) => baseSpeechAnalysisStore(useShallowPick<SpeechAnalysisState, K>(...keys));
