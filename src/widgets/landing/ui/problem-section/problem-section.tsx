import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/kit';
import { PROBLEM_CARDS } from './problem-section.const';

export const ProblemSection = () => {
  return (
    <section className="py-20">
      <div className="container px-4">
        <h2 className="mx-auto mb-12 max-w-3xl text-center text-3xl font-bold tracking-tight md:text-4xl">
          Коммуникация — это твой главный навык.{' '}
          <span className="text-muted-foreground">
            Не дай ошибкам испортить впечатление.
          </span>
        </h2>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {PROBLEM_CARDS.map((card) => {
            const Icon = card.icon;

            return (
              <Card
                key={card.title}
                className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                <CardHeader>
                  <div className="bg-primary/10 text-primary mb-2 flex size-10 items-center justify-center rounded-lg">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle className="text-lg font-semibold">
                    {card.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
