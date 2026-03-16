# [ARCHITECTURE MODIFICATIONS (CRITICAL)]

We use a hybrid FSD + Next.js approach. The classic FSD `pages` (or `views`) layer is COMPLETELY REMOVED.

1. `/app` (Root Directory): This is the native Next.js App Router directory. It acts as our FSD `pages` layer. It contains routing, `page.tsx`, `layout.tsx`, `loading.tsx`, etc. Pages here are "dumb" and only compose components from lower layers.
2. `/src/app` (FSD Layer): This is the FSD `app` layer. It contains global initialization, global styles, and global providers (e.g., Redux Provider, Theme Provider).

# [DIRECTORY STRUCTURE & LAYERS]

The project structure is strictly divided into layers.
Hierarchy (from top to bottom): `app` (Next.js) -> `app` (FSD) -> `widgets` -> `features` -> `entities` -> `shared`.

- `/app` (Next.js pages): Routing, composing Widgets and Features.
- `/src/app`: Global app setup (styles, global providers, fonts).
- `/src/widgets`: Complex, independent blocks of pages (e.g., `Header`, `UserProfileBoard`). Composed of features and entities.
- `/src/features`: User interactions and business actions that bring value (e.g., `AuthForm`, `AddToCartButton`, `ThemeSwitcher`).
- `/src/entities`: Business entities (e.g., `User`, `Product`, `Order`). Contains domain schemas, data fetching (API), and "dumb" UI components representing the entity.
- `/src/shared`: Reusable infrastructure code disconnected from business logic (UI kits, generic utilities, Axios/database clients, types).

# [STRICT IMPORT RULES]

1. **Top-Down Imports Only:** A layer can ONLY import from layers strictly below it.
   - `/app` can import from `widgets`, `features`, `entities`, `shared`.
   - `widgets` can import from `features`, `entities`, `shared`.
   - `features` can import from `entities`, `shared`.
   - `entities` can import ONLY from `shared`.
   - `shared` can NEVER import from any higher layer.
2. **Cross-Slice Imports are FORBIDDEN:** Within `widgets`, `features`, and `entities`, modules (slices) cannot import from each other.
   - `features/auth` CANNOT import from `features/cart`.
   - If they need to share logic, that logic must be moved to `entities` or `shared`.
3. **Absolute Imports:** Use absolute paths (e.g., `@/entities/user`, `@/shared/ui`) instead of relative paths (`../../`) for cross-layer imports.

# [PUBLIC API & ENCAPSULATION (CRITICAL)]

Every slice (folder within a layer) MUST have an `index.ts` file at its root. This is the Public API.

1. **Re-exports only:** `index.ts` should only contain exports (e.g., `export { UserCard } from './ui/user-card';`).
2. **Strict Encapsulation:** Higher layers must ONLY import from the Public API (`index.ts`) of a lower slice.
   - ✅ ALLOWED: `import { UserCard } from '@/entities/user';`
   - ❌ FORBIDDEN: `import { UserCard } from '@/entities/user/ui/user-card';`
3. Internal files within a slice can import from each other using relative paths, but nothing outside the slice can reach inside directly.

# [NEXT.JS SPECIFICS]

- Server Components are preferred by default.
- Use `"use client"` only in components that require interactivity (hooks, state, DOM events) or context providers.
- Isolate `"use client"` components as low as possible in the tree (usually in `features` or `shared/ui`).
- Server Actions should be placed in the `features` layer (if they mutate state/business logic) or `entities` layer (if they are simple database queries).
