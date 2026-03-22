import { createAnalysis } from '@/entities/speech-analysis/server';
import { processAudioInBackground } from './process-audio-in-background';

export async function createSpeechAnalysis(userId: string, fileKey: string) {
  const audioUrl = `https://${process.env.B2_BUCKET_NAME}.${process.env.B2_ENDPOINT}/${fileKey}`;
  const analysis = await createAnalysis({
    userId,
    audioUrl,
    status: 'PENDING',
  });

  processAudioInBackground(analysis.id);

  return analysis.id;
}
