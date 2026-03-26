'use client';

import {
  ArrowRight,
  Clock,
  Gauge,
  Calendar,
  AudioWaveform,
  ChevronDown,
} from 'lucide-react';
import plural from 'plural-ru';
import { useState } from 'react';
import type { SpeechAnalysisListItem } from '@/entities/speech-analysis';
import { formatDuration, SCORING_CONFIG } from '@/entities/speech-analysis';
import { cn } from '@/shared/lib/utils';
import { Card, Badge, Button } from '@/shared/ui/kit';

const PAGE_SIZE = 6;

type SpeechAnalysisHistoryListProps = {
  history: SpeechAnalysisListItem[];
};

const getScoreBadgeVariant = (score: number) => {
  if (score >= 80) return 'default';
  if (score >= 50) return 'secondary';
  return 'destructive';
};

const formatSessionDate = (date: Date) => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const SpeechAnalysisHistoryList = ({
  history,
}: SpeechAnalysisHistoryListProps) => {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  if (!history.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <AudioWaveform className="text-muted-foreground/40 mb-4 h-12 w-12" />
        <p className="text-muted-foreground text-sm">
          Пока нет записей. Проведите первый анализ речи!
        </p>
      </div>
    );
  }

  const visibleSessions = history.slice(0, visibleCount);
  const hasMore = visibleCount < history.length;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {visibleSessions.map((session) => (
          <Card
            key={session.id}
            className="group border-border/50 hover:border-border hover:bg-accent/30 flex flex-col gap-3 p-4 transition-all duration-200">
            {/* Верх: дата + балл */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-muted flex h-9 w-9 shrink-0 items-center justify-center rounded-lg">
                  <AudioWaveform className="text-muted-foreground h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="text-muted-foreground h-3.5 w-3.5" />
                    <span className="text-sm font-medium">
                      {formatSessionDate(session.createdAt)}
                    </span>
                  </div>
                </div>
              </div>
              <Badge
                variant={getScoreBadgeVariant(session.overallScore)}
                className={cn('text-rose-500', {
                  'text-amber-500':
                    session.overallScore >= SCORING_CONFIG.maxScore * 0.5,
                  'text-emerald-500':
                    session.overallScore >= SCORING_CONFIG.maxScore * 0.8,
                })}>
                {session.overallScore}{' '}
                {plural(session.overallScore, 'балл', 'балла', 'баллов')}
              </Badge>
            </div>

            {/* Низ: метрики + кнопка */}
            <div className="flex items-center justify-between">
              <div className="text-muted-foreground flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {formatDuration(session.durationSec)}
                </span>
                <span className="flex items-center gap-1">
                  <Gauge className="h-3 w-3" />
                  {session.wpm} WPM
                </span>
                <span>{session.totalWords} слов</span>
              </div>
              <Button variant="outline" size="sm" disabled>
                Подробнее
                <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {hasMore && (
        <div className="mt-5 flex justify-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}>
            <ChevronDown className="mr-1.5 h-4 w-4" />
            Показать ещё
          </Button>
        </div>
      )}
    </div>
  );
};
