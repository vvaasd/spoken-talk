# СпокенТок

Веб-приложение для анализа устной речи.

Запишите выступление с микрофона или загрузите аудиофайл. В отчёте можно посмотреть темп речи, слова-паразиты, длинные паузы и замечания по интонации, а затем перейти к отмеченному месту записи. В профиле сохраняется история анализов.

## Демо

<p align="center">
  <img src="./docs/media/spokentalk.gif" alt="Аудиоплеер СпокенТока с отметками пауз и слов-паразитов, профиль и упражнения" width="640">
</p>

<p align="center"><em>Переход по отметке к фрагменту записи, разбор пауз и слов-паразитов, история занятий и упражнения.</em></p>

## Что реализовано

- **Запись и загрузка аудио.** Запись с микрофона и загруженный файл поступают в один плеер для предпрослушивания. При запуске анализа браузер отправляет файл напрямую в Backblaze B2 по подписанному URL, который выдаёт [серверный маршрут загрузки](./app/api/v1/s3/upload/route.ts).
- **Асинхронный анализ.** Сервер создаёт запись в PostgreSQL, возвращает её идентификатор и отправляет ключ аудиофайла во [внешний ML-сервис](./src/features/speech-analysis/lib/process-audio-in-background.ts). [Клиент опрашивает API](./src/features/speech-analysis/api/use-polling-speech-analysis-query.ts) до завершения анализа и показывает результат или ошибку.
- **Отчёт и аудиоплеер.** Сервер рассчитывает [показатели речи](./src/entities/speech-analysis/lib/calculate-speech-metrics.ts) по разметке ML-сервиса. Нажатие на отметку в отчёте [перематывает плеер](./src/features/speech-analysis/ui/speech-analysis-timeline/speech-analysis-timeline.tsx) к нужному фрагменту.
- **История и упражнения.** [Профиль](./app/api/v1/user/profile/route.ts) объединяет историю записей и показатели по завершённым анализам. [Раздел упражнений](./app/exercises/page.tsx) содержит материалы для самостоятельной практики.

## Стэк

**Клиент**: TypeScript · React 19 · Next.js 16 (App Router) · Tailwind CSS · shadcn/ui · FSD

**Данные и интерфейс**: TanStack Query · Zustand · React Hook Form · Zod · WaveSurfer.js · Recharts · MDX

**Сервер и интеграции**: Next.js Route Handlers · PostgreSQL · Prisma ORM · JWT · Better Upload · Backblaze B2 (S3 API) · внешний ML-сервис

**Разработка и инфраструктура**: pnpm · ESLint · Stylelint · Prettier · Plop · Husky · Commitlint · Docker Compose · GitHub Actions

## Локальный запуск

Понадобятся **Node.js LTS**, **pnpm** и запущенный **PostgreSQL**. Проверьте совместимость Node.js с Prisma. Версия из [`.nvmrc`](./.nvmrc) устарела.

1. Создайте пустую базу данных и файл `.env` в корне проекта. Подставьте адрес и учётные данные локальной базы, а для `JWT_SECRET` задайте свой секрет.

   ```dotenv
   NEXT_PUBLIC_DOMAIN_NAME=localhost:3000
   DATABASE_URL=postgresql://postgres:postgres@localhost:5432/spokentalk
   JWT_SECRET=replace-with-local-secret
   ```

2. Установите зависимости, примените миграции и запустите сервер разработки.

   ```bash
   pnpm install --frozen-lockfile
   pnpm db:generate
   pnpm exec prisma migrate deploy
   pnpm dev
   ```

3. Откройте [http://localhost:3000](http://localhost:3000). Для записи с микрофона разрешите доступ к нему в браузере.

Для полного сценария загрузки и анализа понадобятся доступный бакет Backblaze B2 и отдельный ML-сервис. Добавьте в `.env` параметры `B2_REGION`, `B2_KEY_ID`, `B2_APPLICATION_KEY`, `B2_BUCKET_NAME` и `ML_URL`. Для прямой загрузки из браузера бакет должен разрешать запросы с адреса локального приложения через CORS.

## Команды разработки

| Команда            | Что делает                            |
| ------------------ | ------------------------------------- |
| `pnpm dev`         | Запускает Next.js в режиме разработки |
| `pnpm build`       | Собирает приложение для деплоя        |
| `pnpm db:generate` | Генерирует Prisma Client              |
| `pnpm db:studio`   | Открывает Prisma Studio               |
| `pnpm lint:all`    | Запускает ESLint и Stylelint          |
| `pnpm format`      | Форматирует файлы через Prettier      |

Для деплоя [Dockerfile](./Dockerfile) упаковывает standalone-сборку Next.js. [Конфигурация Docker Compose](./docker-compose.yml) описывает контейнеры приложения и PostgreSQL.
