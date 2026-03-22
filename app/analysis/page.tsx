import { SpeechAnalysis } from '@/widgets/speech-analysis';
import { constructMetadata } from '@/shared/lib/seo';

export const metadata = constructMetadata({
  title: 'Анализ речи',
  description:
    'Запишите свое выступление или загрузите аудиофайл для детального анализа речи искусственным интеллектом.',
});

export default function AnalysisPage() {
  return (
    <main className="container py-8">
      <SpeechAnalysis />
    </main>
  );
}
