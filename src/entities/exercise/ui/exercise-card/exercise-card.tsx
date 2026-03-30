import { BookOpen, Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/shared/ui/kit';
import type { ExerciseCardProps } from './exercise-card.types';

export const ExerciseCard = ({ exercise }: ExerciseCardProps) => {
  const { coverImage, description, durationMin, slug, tags, title } = exercise;

  const hasCover = Boolean(coverImage);

  return (
    <Link
      href={`/exercises/${slug}`}
      className="group bg-card ring-foreground/10 flex flex-col overflow-hidden rounded-xl ring-1 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
      {/* Cover */}
      <div className="relative aspect-video w-full overflow-hidden">
        {hasCover ? (
          <Image
            width={400}
            height={220}
            src={coverImage!}
            alt={title}
            className="object-cover"
          />
        ) : (
          <div className="from-muted to-accent flex h-full w-full items-center justify-center bg-linear-to-br">
            <BookOpen className="text-muted-foreground/40 size-10" />
          </div>
        )}

        {/* Duration pill */}
        <span className="bg-background/80 text-foreground absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium backdrop-blur-sm">
          <Clock className="size-3" />
          {durationMin} мин
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 px-4 py-3">
        <h3 className="group-hover:text-primary text-base leading-snug font-semibold tracking-tight transition-colors">
          {title}
        </h3>

        <p className="text-muted-foreground line-clamp-2 text-sm">
          {description}
        </p>

        {/* Tags */}
        {tags.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[11px]">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
};
