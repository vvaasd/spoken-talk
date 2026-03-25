import { route, type Router } from '@better-upload/server';
import { toRouteHandler } from '@better-upload/server/adapters/next';
import { backblaze } from '@better-upload/server/clients';
import { getAuthSession } from '@/entities/auth';
import { MAX_AUDIO_SIZE_MB } from '@/entities/speech-analysis';

export async function POST(req: Request) {
  const s3 = backblaze({
    region: process.env.B2_REGION!,
    applicationKeyId: process.env.B2_KEY_ID!,
    applicationKey: process.env.B2_APPLICATION_KEY!,
  });

  const uploadRouter: Router = {
    client: s3,
    bucketName: process.env.B2_BUCKET_NAME!,
    routes: {
      speech: route({
        fileTypes: ['audio/*'],
        maxFileSize: MAX_AUDIO_SIZE_MB * 1024 * 1024,
        onBeforeUpload: async ({ file }) => {
          if (!file.type.startsWith('audio/')) {
            throw new Error('Разрешены только аудиофайлы');
          }

          const payload = await getAuthSession();
          if (!payload || !payload.userId) throw new Error('Unauthorized');

          return {
            metadata: {
              userId: payload.userId as string,
            },
          };
        },
      }),
    },
  };

  const { POST: handler } = toRouteHandler(uploadRouter);
  return handler(req);
}
