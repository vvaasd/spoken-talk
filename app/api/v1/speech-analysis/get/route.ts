import { NextRequest, NextResponse } from 'next/server';
import {
  GetSpeechAnalysisRequest,
  GetSpeechAnalysisResponse,
} from '@/features/speech-analysis';
import { getAnalysisSession } from '@/features/speech-analysis/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);
    if (!payload)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const searchParams = request.nextUrl.searchParams;
    const { sessionId } = Object.fromEntries(
      searchParams.entries()
    ) as GetSpeechAnalysisRequest;

    if (!sessionId)
      return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });

    const sessionData = await getAnalysisSession(sessionId);

    if (!sessionData) {
      return NextResponse.json<ApiResponse>(
        { error: 'Сессия не найдена' },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<GetSpeechAnalysisResponse>>({
      message: 'Сессия успешно получена',
      data: sessionData,
    });
  } catch (error) {
    console.error('Ошибка получения анализа:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
