---
trigger: always_on
---

# [SEO & METADATA (Next.js App Router)]

КРИТИЧЕСКИ ВАЖНО: Мы используем централизованную генерацию метаданных для всех страниц в Next.js App Router. ЗАПРЕЩЕНО писать сырые объекты `Metadata` вручную внутри `page.tsx` или `layout.tsx`.

## 1. Базовая утилита (constructMetadata)

- Для генерации объекта `Metadata` СТРОГО используй нашу функцию-помощник `constructMetadata`.
- Она находится в слое `shared/lib/seo` (или аналогичной директории утилит).
- Эта функция стандартизирует OpenGraph, Canonical URL, Robots (noindex/nofollow) и базовые теги, опираясь на глобальные константы `SITE_URL` и `SITE_NAME`.

## 2. Правила применения на страницах

- В каждом `page.tsx` или `layout.tsx` (в директории `app`), требующем SEO-оптимизации, экспортируй константу `metadata`.
- Вызывай `constructMetadata` и передавай туда только нужные параметры.
- При необходимости предлагай что еще сделать по SEO и дорабатывай `constructMetadata`.
