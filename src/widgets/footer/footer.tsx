import { FasieLogo, UnivertechpredLogo } from '@/shared/assets/svg';

export const Footer = () => {
  return (
    <footer className="border-border/60 bg-background/95 supports-backdrop-filter:bg-background/60 w-full border-t backdrop-blur">
      <div className="container flex h-20 items-center gap-4">
        <FasieLogo className="h-16 w-32 shrink-0" />
        <UnivertechpredLogo className="h-16 w-20 shrink-0" />
        <p className="text-muted-foreground text-sm">
          Проект реализован при&nbsp;поддержке Фонда содействия инновациям
          в&nbsp;рамках программы «Студенческий стартап» мероприятия «Платформа
          университетского технологического предпринимательства» федерального
          проекта «Технологии».
        </p>
      </div>
    </footer>
  );
};
