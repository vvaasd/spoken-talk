import { NextRequest, NextResponse } from 'next/server';
import {
  NewSpeechAnalysisRequest,
  NewSpeechAnalysisResponse,
} from '@/features/speech-analysis';
import { processAudioInBackground } from '@/features/speech-analysis/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import { createSpeechAnalysis } from '@/entities/speech-analysis/server';
import { ApiResponse } from '@/shared/types';

export async function POST(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);
    if (!payload)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { fileKey } = (await request.json()) as NewSpeechAnalysisRequest;
    if (!fileKey)
      return NextResponse.json({ error: 'Missing fileKey' }, { status: 400 });

    const analysisId = await createSpeechAnalysis(
      payload.userId as string,
      fileKey
    );

    processAudioInBackground(analysisId, fileKey);

    return NextResponse.json<ApiResponse<NewSpeechAnalysisResponse>>({
      data: { analysisId },
    });
  } catch (error) {
    console.error('Ошибка старта анализа:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
