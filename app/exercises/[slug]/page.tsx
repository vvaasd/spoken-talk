import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getExerciseBySlug, getExerciseNeighbors } from '@/entities/exercise';
import { constructMetadata } from '@/shared/lib/seo';
import { ImageFigure } from '@/shared/ui';
import { Button } from '@/shared/ui/kit';

type ExercisePageProps = {
  params: Promise<{ slug: string }>;
};

const mdxComponents = {
  ImageFigure,
};

export async function generateMetadata({
  params,
}: ExercisePageProps): Promise<Metadata> {
  const { slug } = await params;
  const exercise = await getExerciseBySlug(slug);

  if (!exercise) {
    return { title: 'Упражнение не найдено' };
  }

  return constructMetadata({
    title: exercise.meta.title,
    description: exercise.meta.description,
  });
}

export default async function ExercisePage({ params }: ExercisePageProps) {
  const { slug } = await params;

  const exercise = await getExerciseBySlug(slug);

  if (!exercise) {
    notFound();
  }

  const { prev, next } = await getExerciseNeighbors(slug);

  return (
    <main className="container-sm pt-6 pb-10">
      <Button
        asChild
        variant="link"
        className="text-muted-foreground hover:text-foreground mb-4 px-0 hover:no-underline">
        <Link href="/exercises">
          <ArrowLeft />
          Назад к списку
        </Link>
      </Button>

      <h1 className="mb-6 text-3xl font-bold">{exercise.meta.title}</h1>

      <article className="prose prose-slate dark:prose-invert prose-headings:font-bold prose-a:text-blue-600 max-w-none">
        <MDXRemote source={exercise.content} components={mdxComponents} />
      </article>

      <div className="mt-6 flex justify-between gap-4">
        {prev?.slug ? (
          <Button asChild variant="outline" className="">
            <Link href={`/exercises/${prev.slug}`}>
              <ChevronLeft />
              {prev.title}
            </Link>
          </Button>
        ) : (
          <div />
        )}
        {next?.slug && (
          <Button asChild variant="outline" className="">
            <Link href={`/exercises/${next.slug}`}>
              {next.title}
              <ChevronRight />
            </Link>
          </Button>
        )}
      </div>
    </main>
  );
}
