import { SpeechAnalysis } from '@/widgets/speech-analysis';
import { constructMetadata } from '@/shared/lib/seo';
import { Toaster } from '@/shared/ui/kit';

export const metadata = constructMetadata({
  title: 'Анализ речи',
  description:
    'Запишите свое выступление или загрузите аудиофайл для детального анализа речи искусственным интеллектом.',
});

export default function AnalysisPage() {
  return (
    <main className="container py-10">
      <Toaster />
      <div className="min-h-full">
        <div className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Анализ речи</h1>
          <p className="text-muted-foreground mt-2 max-w-xl">
            Запишите свое выступление прямо здесь или загрузите готовый
            аудиофайл. ИИ разберет вашу речь на атомы.
          </p>
        </div>
        <SpeechAnalysis />
      </div>
    </main>
  );
}
