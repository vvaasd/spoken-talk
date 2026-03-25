import type { SpeechAnalysisResultsProps } from './speech-analysis-results.types';

export const SpeechAnalysisResults = ({
  metrics,
  ...props
}: SpeechAnalysisResultsProps) => {
  if (!metrics) return null;

  return <div {...props}>{JSON.stringify(metrics)}</div>;
};
