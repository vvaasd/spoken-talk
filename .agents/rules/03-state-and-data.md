---
trigger: always_on
---

# [STATE, DATA FETCHING & VALIDATION]

Основной стэк для данных: Zustand + TanStack Query + Zod.

## 1. Сегментация в Entities и Features

Стандартная структура слайса включает сегменты: `ui`, `types`, `model`, `api`.

## 2. Сегмент `model` (Стейт и Валидация)

- **Zustand:** Если слайсу нужен глобальный стейт, он создается здесь (например, `model/user-store.ts`).
- **Zod:** Вся логика валидации схем Zod должна лежать в этом сегменте (например, `model/validation.ts`).

## 3. Сегмент `api` (Работа с сервером)

- **TanStack Query:** Все хуки для работы с API лежат в этом сегменте (например, `use-session-query.ts`, `use-login-mutation.ts`) и используют apiClient вместо fetch.
- **Константы API:** Допускается создавать файл `const.ts` внутри сегмента `api` для хранения специфичных констант (например, ключей кэша TanStack Query: `export const USER_QUERY_KEYS = {...}`).
- **Эндпоинты:** Пути к API бери из глобальной константы `API_ENDPOINTS` (`shared/api/const`), дополняй её при необходимости.
