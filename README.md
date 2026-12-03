# RouteBuddy — Commute & Fleet Transport Marketplace (Noida Pilot)

RouteBuddy connects individuals, parents, and companies needing regular transport (daily office commute, corporate employee shuttles, school vans, group van seats, and personal drivers) with verified independent drivers and vehicle owners across Noida (`Sector 52 ↔ Sector 62` pilot corridor, Expressway, and Central Noida).

## 1. Tech Stack

- **UI & Build:** React 18, Vite 6, TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
- **Styling & Primitives:** Tailwind CSS, Radix UI primitives (`src/components/ui`), `lucide-react`, `sonner`
- **Routing:** React Router v6 (`createBrowserRouter`) with `React.lazy` route-level code splitting
- **State:** TanStack Query v5 (`staleTime: 5m`, `gcTime: 15m`, `refetchOnWindowFocus: false`) + Zustand (auth session & UI preferences only)
- **Forms & Validation:** React Hook Form + Zod (`src/lib/env.ts` validates environment variables at startup)
- **PWA:** `vite-plugin-pwa` with install prompt (`usePwaInstall`), manifest, offline fallback (`public/offline.html`), and stale-while-revalidate caching for static Noida zone data (`public/data/noida-zones.json`)
- **Tooling:** ESLint, Prettier, Vitest + React Testing Library, `rollup-plugin-visualizer`

## 2. Architecture & Folder Structure

```text
src/
  app/            # Router, AppProviders, role-based guards, AuthLayout & PortalShell
  features/       # Domain modules: auth, routes, booking, subscriptions, trips, company, driver, admin, support
    <feature>/    # components/, hooks/, services/, schemas/, types.ts, index.ts
  services/       # Backend adapter contracts, Supabase client, image compression, realtime, & mock adapters
  components/
    ui/           # Radix-backed accessible base primitives (44px tap targets)
    shared/       # PageHeader, EmptyState, DataTable (desktop table / mobile cards), SeatPicker, RouteCard, TripStatusTimeline
  lib/            # env validation, queryClient, INR/date/phone formatters, Noida zone constants
  hooks/          # useDebounce (300ms), useThemeEffect, usePwaInstall
  stores/         # Zustand stores (authStore, uiStore)
  types/          # Global shared TypeScript types
```

### Key Architectural Decisions

1. **Zero direct backend calls in UI or hooks:** Every query and mutation calls feature services (`src/features/<feature>/services/`), which delegate exclusively to `/src/services/index.ts` typed via `ServiceAdapters` (`src/services/contracts.ts`).
2. **Egress & Bundle Optimization:**
   - All routes are lazy-loaded via `React.lazy` + `Suspense`.
   - Lists use narrow projections (no `select *` equivalent) and pagination (`page`, `pageSize`).
   - Driver verification images are compressed client-side to WebP (`<= 200KB` in `src/services/imageCompression.ts`) before upload, and document binaries are fetched strictly on demand when an admin opens the inspection drawer.
   - No background polling: realtime channels (`src/services/realtimeService.ts`) subscribe only to an active trip or driver request feed and unsubscribe on component unmount.
3. **Mobile-first 390px design:** Bottom navigation tabs on mobile, persistent sidebar on desktop (`md+`), and responsive `DataTable` rendering stacked cards on mobile and HTML tables on desktop.

## 3. Running Locally

```bash
npm install
npm run dev
```

### Verification Scripts

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint check
npm test            # Vitest + React Testing Library
npm run build       # Production build + PWA service worker
npm run analyze     # Generates dist/bundle-stats.html via rollup-plugin-visualizer
```

### Pilot Demo Accounts (OTP: `123456`)

Use the one-tap **Pilot Quick Demo Login** buttons on `/auth/login`, or enter any of these 10-digit Indian mobile numbers with OTP `123456`:
- **Commuter:** `9811045210` (`/app`)
- **Company / HR:** `9871234560` (`/company`)
- **Driver / Owner:** `9910334455` (`/driver`)
- **Admin Ops:** `9810011223` (`/admin`)

## 4. How to Add a New Feature

1. Create `src/features/<feature-name>/` with `types.ts`, `schemas/`, `services/`, `hooks/`, `components/`, and `index.ts`.
2. Add the backend contract methods to `ServiceAdapters` in `src/services/contracts.ts`.
3. Implement the mock adapter in `src/services/mock/` and register it in `src/services/index.ts`.
4. Add lazy-loaded routes in `src/app/router.tsx` under the appropriate role portal (`ProtectedRoute`).
5. Keep UI components pure—place validation in Zod schemas, server state in TanStack Query hooks, and data transformations in services/formatters.

## 5. Swapping Mock Adapters for Supabase

1. Configure `.env`:
   ```env
   VITE_USE_MOCK_API=false
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```
2. Create `src/services/supabase/` implementations matching `ServiceAdapters` in `src/services/contracts.ts` using `getSupabaseClient()` from `src/services/supabaseClient.ts`:
   - **Auth:** `supabase.auth.signInWithOtp({ phone: '+91' + phone })` and `supabase.auth.verifyOtp({ phone, token, type: 'sms' })`.
   - **Postgres Queries:** Select explicit columns (e.g., `.select('id, title, departure_time, monthly_price_inr, available_seats')`) and paginate with `.range(from, to)`.
   - **Storage:** `uploadDriverDocument` in `src/services/storageService.ts` already uploads WebP-compressed files to the `driver-documents` bucket when `VITE_USE_MOCK_API=false`. Fetch signed URLs only in `admin.getProviderDocumentsForReview`.
   - **Realtime:** `src/services/realtimeService.ts` already wires Supabase `postgres_changes` channels for `trips` and `booking_requests` when `VITE_USE_MOCK_API=false`.
3. Update `src/services/index.ts` to return `supabaseServices` when `env.VITE_USE_MOCK_API` is `false`.
