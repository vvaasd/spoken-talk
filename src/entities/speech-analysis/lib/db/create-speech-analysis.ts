import { prisma } from '@/shared/lib/db';

export async function createSpeechAnalysis(userId: string, fileKey: string) {
  const audioUrl = `https://${process.env.B2_BUCKET_NAME}.${process.env.B2_ENDPOINT}/${fileKey}`;

  const analysis = await prisma.speechAnalysis.create({
    data: { userId, audioUrl, status: 'PENDING' },
  });

  return analysis.id;
}
