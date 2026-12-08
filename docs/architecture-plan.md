# Sambayan Resident Mobile App — Approved Architecture Plan

## Approved Architectural Decisions

- **Execution Strategy**: UI-first foundation; no backend integration or feature implementation during structural setup.
- **Target Platform**: **Android only** (skip iOS and Web platform branches).
- **Backend & Data Layer**: Repository interface (`src/services/api/repository.ts`) backed exclusively by a mock adapter (`src/services/api/mock-repository.ts`). No Supabase, REST adapter, API keys, or real authentication yet.
- **Auth Screens**: Placeholder `Login` and `Register` screens under `src/app/(auth)/` with no real auth logic.
- **Multi-Barangay Switching**: Single barangay-switching route (`src/app/(app)/select-barangay.tsx`) shared across initial selection and Profile context switching (never placed on Home).
- **Primary Navigation**: Custom 6-tab Android bottom bar (`Home`, `Services`, `Explore`, `Announcements`, `My Reports`, `Profile`) via `expo-router` `Tabs` so all six destinations remain directly accessible without native 5-tab overflow limits.
- **Styling**: Plain React Native `StyleSheet` with centralized theme tokens in `src/constants/theme.ts`. Civic purple palette is a temporary placeholder until official design tokens are added to `docs/`.
- **Glass UI Slot**: Reserved `src/components/glass/` directory (empty for now).
- **Maps**: Deferred; will be encapsulated later behind a single component in `src/features/maps/` using MapLibre or Leaflet inside a WebView.
- **Deferred Dependencies**: `@tanstack/react-query` and `react-hook-form` + `zod` remain in the target stack and will be installed only when a feature requires them. Zustand, offline query persisters, REST adapters, and push notifications are deferred.

## Directory Layout

- `docs/` — Official design specs, architecture plan, and project rules.
- `src/app/` — Thin Expo Router shell (`_layout.tsx` navigators + thin route screens only):
  - `(auth)/` — `login.tsx`, `register.tsx`
  - `(app)/` — `select-barangay.tsx`, `weather/index.tsx`, and `(tabs)/` (`(home)`, `services`, `explore`, `announcements`, `reports`, `profile`, each with its own `_layout.tsx`)
- `src/components/` — `glass/` (reserved), `layout/`, `media/`, `ui/`
- `src/constants/` — Theme tokens (`theme.ts`)
- `src/features/` — Vertical domain slices (`auth`, `barangay-context`, `dashboard`, `documents`, `assistance`, `barangay-info`, `facilities`, `maps`, `announcements`, `weather-safety`, `reports`, `resident-id`, `profile`)
- `src/hooks/` — Shared Android UI/theme hooks
- `src/services/` — `api/` (repository interface + mock adapter), `permissions/`, `storage/`
- `src/stores/` — Reserved for client state stores when needed
- `src/types/` — Canonical domain enums and contracts (`domain.ts`)
