import type {
  SpeechAnalysisListItem,
  SpeechSkillsChartItem,
  SpeechCompositionChartItem,
} from '@/entities/speech-analysis';
import type { UserStatsKpi } from './user-stats-kpi';

export type GetUserStatsResponse = {
  // Total stats
  kpi: UserStatsKpi;

  // history + line charts (wpm, overallScore)
  history: SpeechAnalysisListItem[];

  charts: {
    // PieChart
    composition: SpeechCompositionChartItem[];

    //  RadarChart
    skills: SpeechSkillsChartItem[];
  };
};
