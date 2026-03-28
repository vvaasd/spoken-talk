import { Card, CardContent, CardHeader, CardTitle } from '@/shared/ui/kit';
import { EXERCISE_CARDS } from './exercises-section.const';

export const ExercisesSection = () => {
  return (
    <section className="py-20">
      <div className="container px-4">
        <h2 className="mx-auto mb-12 max-w-3xl text-center text-3xl font-bold tracking-tight md:text-4xl">
          Тренируй голос,{' '}
          <span className="text-muted-foreground">когда удобно</span>
        </h2>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-3">
          {EXERCISE_CARDS.map((card) => (
            <Card
              key={card.title}
              className="transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm">
              <CardHeader>
                <span className="mb-1 text-3xl">{card.emoji}</span>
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
          ))}
        </div>

        <p className="text-muted-foreground mx-auto mt-8 max-w-xl text-center text-sm">
          Библиотека упражнений постоянно пополняется на основе анализа ваших
          потребностей.
        </p>
      </div>
    </section>
  );
};
