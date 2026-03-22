import { createSession } from '@/entities/speech-analysis/server';
import { processAudioInBackground } from './process-audio-in-background';

export async function createAnalysisSession(userId: string, fileKey: string) {
  const audioUrl = `https://${process.env.B2_BUCKET_NAME}.${process.env.B2_ENDPOINT}/${fileKey}`;
  const session = await createSession({
    userId,
    audioUrl,
    status: 'PENDING',
  });

  processAudioInBackground(session.id);

  return session.id;
}
