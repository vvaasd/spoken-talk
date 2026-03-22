import { NextRequest, NextResponse } from 'next/server';
import {
  GetSpeechAnalysisRequest,
  GetSpeechAnalysisResponse,
} from '@/features/speech-analysis';
import { getSpeechAnalysis } from '@/features/speech-analysis/server';
import { getAuthSessionFromRequest } from '@/entities/auth';
import { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);
    if (!payload)
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const searchParams = request.nextUrl.searchParams;
    const { analysisId } = Object.fromEntries(
      searchParams.entries()
    ) as GetSpeechAnalysisRequest;

    if (!analysisId)
      return NextResponse.json(
        { error: 'Missing analysisId' },
        { status: 400 }
      );

    const analysisData = await getSpeechAnalysis(analysisId);

    if (!analysisData) {
      return NextResponse.json<ApiResponse>(
        { error: 'Анализ не найден' },
        { status: 404 }
      );
    }

    return NextResponse.json<ApiResponse<GetSpeechAnalysisResponse>>({
      message: 'Анализ успешно получен',
      data: analysisData,
    });
  } catch (error) {
    console.error('Ошибка получения анализа:', error);
    return NextResponse.json({ error: 'Ошибка сервера' }, { status: 500 });
  }
}
