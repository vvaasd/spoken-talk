import { NextRequest, NextResponse } from 'next/server';
import {
  getRecentAnalysisList,
  getUserKpi,
  calculateChartsData,
  PROFILE_STATS_CONFIG,
  type GetUserStatsResponse,
} from '@/features/profile';
import { getAuthSessionFromRequest } from '@/entities/auth';
import { prisma } from '@/shared/lib/db';
import type { ApiResponse } from '@/shared/types';

export async function GET(request: NextRequest) {
  try {
    const payload = await getAuthSessionFromRequest(request);

    if (!payload) {
      return NextResponse.json<ApiResponse>(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId as string },
      select: { id: true, email: true, nickname: true },
    });

    if (!user) {
      return NextResponse.json<ApiResponse>(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    const [kpi, history] = await Promise.all([
      getUserKpi(user.id),
      getRecentAnalysisList(user.id),
    ]);

    const charts = calculateChartsData(
      history.slice(0, PROFILE_STATS_CONFIG.CURRENT_LEVEL_SESSIONS_COUNT)
    );

    return NextResponse.json<ApiResponse<GetUserStatsResponse>>({
      data: { kpi, charts, history },
    });
  } catch (error) {
    console.error('Profile error:', error);
    return NextResponse.json<ApiResponse>(
      { error: 'Ошибка сервера' },
      { status: 500 }
    );
  }
}
