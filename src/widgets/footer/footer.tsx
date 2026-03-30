import { FasieLogo } from '@/shared/assets/svg';

export const Footer = () => {
  return (
    <footer className="border-border/60 bg-background/95 supports-backdrop-filter:bg-background/60 w-full border-t backdrop-blur">
      <div className="container flex h-20 items-center gap-4">
        <FasieLogo className="h-16 w-32 shrink-0" />
        <p className="text-muted-foreground text-sm">
          Проект создан при&nbsp;поддержке Федерального государственного
          бюджетного учреждения &laquo;Фонд содействия развитию малых форм
          предприятий в&nbsp;научно-технической сфере в&nbsp;рамках программы
          &laquo;Студенческий стартап&raquo; федерального проекта
          &laquo;Платформа университетского технологического
          предпринимательства&raquo;.
        </p>
      </div>
    </footer>
  );
};
