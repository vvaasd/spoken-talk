import {
  HeroSection,
  ProblemSection,
  HowItWorksSection,
  ProgressSection,
  ExercisesSection,
  FinalCtaSection,
} from '@/widgets/landing';
import { GravityStarsBackground } from '@/shared/ui/kit';

export default function Home() {
  return (
    <main className="relative">
      <GravityStarsBackground className="absolute inset-0 -z-10 flex items-center justify-center rounded-xl" />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <ExercisesSection />
      <ProgressSection />
      <FinalCtaSection />
    </main>
  );
}
