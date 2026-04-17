import {
  Clock,
  MessageSquare,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  SCORING_CONFIG,
  formatDuration,
  SpeechScoreGauge,
  SpeechProblemCard,
} from '@/entities/speech-analysis';
import { cn } from '@/shared/lib/utils';
import { KpiCard } from '@/shared/ui';
import type { SpeechAnalysisResultsProps } from './speech-analysis-results.types';

export const SpeechAnalysisResults = ({
  metrics,
}: SpeechAnalysisResultsProps) => {
  if (!metrics) return null;
  const {
    durationSec,
    overallScore,
    badIntonationCount,
    parasiteCount,
    pausesCount,
    badIntonationPercent,
    parasitePercent,
    pausesPercent,
    totalWords,
    wpm,
  } = metrics;

  const isWpmGood =
    wpm >= SCORING_CONFIG.wpm.idealMin && wpm <= SCORING_CONFIG.wpm.idealMax;

  const kpiCards = [
    {
      title: 'Длительность',
      icon: Clock,
      value: formatDuration(durationSec),
      subtitle: 'минуты : секунды',
      visualElement: (
        <div className="flex h-12 w-full items-end justify-center gap-1.5 opacity-[0.08] transition-opacity duration-500 group-hover:opacity-20">
          {[30, 70, 40, 90, 50, 100, 40, 80, 30].map((h, i) => (
            <div
              key={i}
              className="bg-primary w-2 rounded-t-sm"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      ),
    },
    {
      title: 'Всего слов',
      icon: MessageSquare,
      value: totalWords,
      subtitle: 'слов проанализировано',
      visualElement: (
        <div className="flex w-full flex-col items-center justify-center gap-2.5 opacity-[0.08] transition-opacity duration-500 group-hover:opacity-20">
          <div className="bg-primary h-2.5 w-16 rounded-full" />
          <div className="bg-primary h-2.5 w-24 rounded-full" />
          <div className="bg-primary h-2.5 w-12 rounded-full" />
        </div>
      ),
    },
    {
      title: 'Темп речи',
      icon: Info,
      value: wpm,
      valueLabel: 'слов в минуту',
      visualElement: (
        <Activity className="text-primary h-16 w-16 opacity-[0.04] transition-all duration-500 group-hover:opacity-20" />
      ),
      sideMarker: (
        <div
          className={cn(
            'absolute top-0 right-0 h-full w-1.5 transition-colors',
            isWpmGood ? 'bg-emerald-500/20' : 'bg-amber-500/20'
          )}
        />
      ),
      footer: (
        <div className="mt-2 flex items-center gap-1.5">
          {isWpmGood ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-600">
                Идеальный темп
              </span>
            </>
          ) : (
            <>
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              <span className="text-xs font-medium text-amber-600">
                Выходит за норму ({SCORING_CONFIG.wpm.idealMin}-
                {SCORING_CONFIG.wpm.idealMax})
              </span>
            </>
          )}
        </div>
      ),
    },
  ];

  const problemCards = [
    {
      title: 'Слова-паразиты',
      count: parasiteCount,
      percent: parasitePercent,
      allowedPercent: 0,
      pluralWords: ['слово', 'слова', 'слов'] as [string, string, string],
    },
    {
      title: 'Паузы',
      count: pausesCount,
      percent: pausesPercent,
      allowedPercent: SCORING_CONFIG.pauses.allowedPercent,
      pluralWords: ['раз', 'раза', 'раз'] as [string, string, string],
    },
    {
      title: 'Неподходящая интонация',
      count: badIntonationCount,
      percent: badIntonationPercent,
      allowedPercent: SCORING_CONFIG.intonation.allowedPercent,
      pluralWords: ['блок', 'блока', 'блоков'] as [string, string, string],
    },
  ];
  console.log(badIntonationPercent);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 flex flex-col gap-4 duration-500">
      <section className="flex flex-col gap-4">
        <h2 className="mt-4 text-2xl font-semibold tracking-tight">
          Общая сводка
        </h2>
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-[auto_1fr]">
          <SpeechScoreGauge score={overallScore} />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {kpiCards.map((card, idx) => (
              <KpiCard key={idx} {...card} />
            ))}
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="mt-6 text-2xl font-semibold tracking-tight">
          Детальный разбор
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problemCards.map((card, idx) => (
            <SpeechProblemCard key={idx} {...card} />
          ))}
        </div>
      </section>
    </div>
  );
};
