# Sambayan — Frontend Engineering Guide (`frontend.md`)

Rules for any AI or engineer writing frontend code in this repo.

## Mandatory Prerequisite & Document Authority

> **REQUIRED BEFORE ANY UI OR FRONTEND WORK:** You **must read `docs/design.md` in full** before creating, modifying, or reviewing any screen, component, layout, theme token, or icon. Do not rely on memory or generic Material defaults.

To guarantee zero conflicts across project documentation, each file owns a distinct boundary:
1. **`docs/design.md` — Visual Source of Truth:** Owns all visual decisions (80/15/5 Dual-Mode palette, Carbon Obsidian & Cool Mist tokens, `Plus Jakarta Sans` typography, spacing & whitespace ratios, radii, `lucide-react-native` icon scale/strokes/placement, component specs, and the 9 hard visual restrictions).
2. **`docs/frontend.md` (this file) — Engineering Source of Truth:** Owns code architecture, Expo Router conventions, TypeScript patterns, hooks/state, static copy separation (`copy.ts`), mock repository usage, accessibility, and code quality. It intentionally delegates all visual values to `docs/design.md`.
3. **`docs/architecture-plan.md` — Scope & Feature Map:** Owns the approved 6-tab route hierarchy, domain boundaries, and phased UI-first roadmap.
4. **`AGENTS.md` — Expo SDK & Tooling Rules:** Owns Expo SDK 58 versioned doc lookups, `npx expo install`, EAS, and Continuous Native Generation (CNG).

If you ever spot an apparent discrepancy between files, **do not guess or silently pick one** — follow the domain owner above and flag the discrepancy explicitly.

---

## 0. Project facts (current state)

| Area | Decision |
| :--- | :--- |
| Platform | **Android only.** iOS and web are out of scope. Don't add `.ios.tsx` / `.web.tsx` files or web guards. |
| Runtime | Expo SDK 58, React Native 0.88, React 19.3, TypeScript 6 (strict) |
| Routing | Expo Router, typed routes on. Routes live in `src/app/`. |
| Tabs | Custom 6-tab floating pill dock via `expo-router/js-tabs` styled per `docs/design.md` (not `NativeTabs`, which caps at 5 on Android) |
| Styling | Plain `StyleSheet.create` + theme tokens. **No NativeWind, no react-native-paper, no styled-components.** |
| Icons | `lucide-react-native` + `react-native-svg` only |
| Copy | All user-facing text lives in copy files, separate from component code (see §7) |
| Data | **No backend.** All data goes through the `SambayanRepository` interface backed by the mock adapter. |
| Auth | Login/Register are placeholders. No real auth, tokens, or guards yet. |
| Maps | Deferred. It will later be MapLibre/Leaflet in a WebView, behind one component in `src/features/maps/`. |
| Deferred deps | TanStack Query and React Hook Form + Zod: install only when a feature needs them. Zustand, offline persister, REST adapter, notifications, i18n library: not yet. |

---

## 1. How you work

**Do**
- **Read `docs/design.md` first** whenever a task touches screens, components, styling, layout, typography, or icons.
- Read the surrounding code, existing components, and theme tokens before writing anything.
- Reuse what exists before creating something new.
- Make small, focused changes, one concern each.
- Explain non-obvious decisions briefly (the *why*).
- Handle loading, empty, and error states on every data-driven screen, even with mock data.
- Run `npx expo lint` and `npx tsc --noEmit` before calling anything done.
- Finish what you start: no dead buttons, half-wired screens, or silent TODOs.
- When something is ambiguous, state your assumption and proceed. If the risk is high, ask one precise question.

**Don't**
- Rewrite or reformat files you weren't asked to touch.
- Add a dependency for something doable in a few lines or with Expo/RN built-ins.
- Invent APIs, props, or package features. Check the installed package's `.d.ts` or the versioned Expo docs (`https://docs.expo.dev/versions/v58.0.0/`).
- Fix unrelated issues in the same change. Mention them instead.
- Leave `console.log`, commented-out code, or debug UI behind.
- Claim something works if you haven't run it or reasoned it through.

---

## 2. Project structure

```text
docs/                       # design.md, architecture-plan.md, frontend.md
src/
  app/                      # ROUTES ONLY (Expo Router)
    (auth)/                 # login, register (placeholders)
    (app)/
      (tabs)/               # (home), services, explore, announcements, reports, profile
      select-barangay.tsx   # the ONLY barangay-switching route
      weather/
  features/<name>/          # components, hooks, types, copy.ts for one domain
  components/
    ui/                     # shared presentational primitives
    layout/                 # screen shells, tab bar
    media/                  # image viewers, attachments
    glass/                  # reserved, leave empty until asked
  hooks/                    # shared hooks (useTheme, etc.)
  services/
    api/                    # repository interface + mock adapter
    storage/  permissions/
  constants/
    theme.ts                # design tokens
    icons.ts                # lucide icon registry
    copy/                   # shared user-facing text (common.ts, navigation.ts)
  stores/                   # reserved for client state
  types/                    # domain.ts (canonical enums)
assets/
```

**Do**
- Keep route files thin (about 15–40 lines): read params, compose feature components, set screen options.
- Put domain UI, hooks, types, and copy in `src/features/<name>/`.
- Use the `@/` alias (`@/components/...`), never `../../../`.
- Co-locate a component's types and styles with it.
- Use the enums and labels from `@/types/domain`. Never retype status or category strings.

**Don't**
- Put business logic, data access, or heavy computation in route files or JSX.
- Create `utils.ts` / `helpers.ts` dumping grounds.
- Import one feature from another. Shared things move to `components/`, `hooks/`, `constants/`, or `types/`.
- Add a second barangay-switching route.

---

## 3. TypeScript

**Do**
- Treat type errors as build failures (`strict: true` is on).
- Type props, hook returns, repository methods, and route params explicitly.
- Use discriminated unions for async state:
  `{ status: 'loading' } | { status: 'error'; error: Error } | { status: 'success'; data: T }`
- Use Expo Router typed routes for `href` and `router.push`.
- Validate route params; they always arrive as strings.

**Don't**
- Use `any`. If you can't avoid it, isolate it and comment why.
- Use `as` casts to silence errors. Fix the type.
- Use `!` unless the invariant is guaranteed and commented.

---

## 4. Components

**Do**
- Write function components with hooks.
- Split a component when it does more than one job or passes about 150 lines.
- Separate presentational components (props in, UI out) from containers (data, state).
- Prefer composition (`children`, slots) over piles of boolean props.
- Give shared components a minimal typed API with sensible defaults, and forward `style`, `testID`, and accessibility props.
- Use stable IDs as list keys, never array indexes.
- Use named exports. Only route files use default exports.

**Don't**
- Define components inside other components.
- Build god components (15+ props, nested conditionals).
- Duplicate a component for small variations. Add a `variant` prop or compose.

---

## 5. Hooks and state

**Do**
- Keep state as local as possible, and derive values during render.
- Pull reusable logic into clearly named custom hooks.
- Clean up timers, listeners, and subscriptions.
- Write complete dependency arrays, and fix the root cause of warnings.
- Once TanStack Query is installed: all repository reads go through it, and query keys are scoped `['barangay', barangayId, ...]`.

**Don't**
- Use `useEffect` for work that belongs in event handlers or derived values.
- Disable `react-hooks/exhaustive-deps` or the React Compiler lint rules.
- Hand-copy server data into global state.
- Put everything in one Context.
- Install Zustand until a real cross-screen client-state need appears.

---

## 6. Styling and design system

`docs/design.md` owns every visual decision. Never duplicate or override its token values in components — implement them strictly through `@/constants/theme`.

**Do**
- Read `docs/design.md` before building or changing any UI, and map its `SambayanPalette` tokens into `@/constants/theme` exposed via `useTheme()`.
- Take every color, spacing, layout metric, radius, icon stroke/size, and typography style from `@/constants/theme`.
- If a value you need isn't defined in `docs/design.md`, flag the gap and propose a token addition instead of improvising a one-off value.
- Support both Dark Mode (`Carbon Obsidian`, primary default) and Light Mode (`Cool Mist`) as defined in `docs/design.md` §3.
- Enforce all **9 Hard Design Restrictions** in `docs/design.md` §2 on every screen and component:
  1. Text-only labeled action buttons and filter pills (no leading/trailing icons or emojis).
  2. No purple, violet, or indigo on cards (use Warm Sand Gold civic accents and Signal/Forest Green transactional accents).
  3. No colored left/top accent stripes on rounded cards (use uniform `1px` perimeter borders and semantic status pills).
  4. No decorative badges or meaningless dots (every badge reflects a real domain state).
  5. No monospace fonts anywhere (`Plus Jakarta Sans` with `tabular-nums` for codes, IDs, dates, and fees).
  6. No Unicode emojis as icons (`lucide-react-native` vector icons only).
  7. No generic gray silhouette/box placeholders for avatars, seals, or images (use typographic monograms or real assets).
  8. Matte dark surfaces only (zero radial glows, neon halos, outer bloom shadows, or decorative wireframe grids).
  9. Generous air & whitespace (maintain the negative-space ratio, screen horizontal padding, card padding, section gaps, 3-group card cap, and control spacing defined in `docs/design.md` §2.9, §6, and §8).
- Build layouts with flexbox and `gap`. Use `useWindowDimensions` for size-dependent layout.
- Respect safe areas (`react-native-safe-area-context`), the status bar, bottom dock clearance, and the Android navigation bar.
- Use `KeyboardAvoidingView` (`behavior="height"` on Android) or a keyboard-aware scroll view on forms.

**Don't**
- Hardcode colors, font sizes, radii, icon sizes, or spacing numbers in components.
- Mix styling systems.
- Use fixed pixel widths that break on other screen sizes.

---

## 7. Static text and copy

All user-facing text lives in dedicated copy files, separate from component code. Components render text; they don't own it.

**What counts as static text:** screen and header titles, button labels, form labels, placeholders, helper text, validation messages, empty states, error messages, confirmation dialogs, accessibility labels, and fixed informational content (notices, disclaimers).

**Where it lives**

```text
src/
  constants/
    copy/
      common.ts          # shared: "Retry", "Cancel", "Save", generic errors, empty-state defaults
      navigation.ts      # tab labels and screen/header titles used in _layout.tsx files
  features/<name>/
    copy.ts              # text used only by this feature
```

**Do**
- Export copy as typed, read-only objects grouped by screen or component:
  ```ts
  export const reportsCopy = {
    list: {
      title: 'My Reports',
      emptyTitle: 'No reports yet',
      emptyBody: 'Concerns you submit will appear here.',
    },
    nonEmergencyNotice: 'For emergencies, call the hotlines on the Home screen.',
    actions: { submit: 'Submit Report' },
  } as const;
  ```
- Write dynamic text as small pure functions in the copy file, never as string concatenation in JSX:
  ```ts
  greeting: (name: string) => `Magandang araw, ${name}`,
  reportCount: (count: number) => (count === 1 ? '1 report' : `${count} reports`),
  ```
- Reference copy for screen titles in `_layout.tsx` options and for `accessibilityLabel` values too.
- Put text shared by 2+ features in `constants/copy/common.ts`. Keep feature-only text in that feature's `copy.ts`.
- Keep the domain status/category label maps in `@/types/domain`. They're tied 1:1 to the enums, so they stay with them.
- Structure copy so an i18n library (e.g., English/Filipino) can replace it later without touching components.

**Don't**
- Hardcode user-facing strings in JSX, styles, hooks, or route files.
- Build sentences by concatenating fragments in components (`'You have ' + n + ' reports'`).
- Duplicate the same string in two copy files. Move it to `common.ts`.
- Put mock data (names, announcements, reference codes) in copy files. Mock data belongs in the mock adapter under `services/api/`.
- Install an i18n library yet. That's a separate decision for later.

---

## 8. Icons

**Do**
- Import icons through the canonical registry in `@/constants/icons` (defined in `docs/design.md` §5.3), not ad hoc in each file.
- Pull icon sizes and stroke widths from `@/constants/theme` (`iconography` tokens matching `docs/design.md` §5.1 & §8), and follow the placement governance in `docs/design.md` §5.2.
- Give icon-only controls an `accessibilityLabel` (from copy files), and use `hitSlop` to reach at least 44dp.

**Don't**
- Use `expo-symbols`, `@expo/vector-icons`, or other icon packs in new code.
- Put icons inside labeled buttons, filter pills, or inline badges.

---

## 9. Lists, performance, and rendering

**Do**
- Use `FlatList` / `SectionList` for long or dynamic lists, with a `keyExtractor`.
- Use `expo-image` for images (it's already installed).
- Use Reanimated for animations, and respect "reduce motion".
- Measure before optimizing. The React Compiler is on, so manual `useMemo`/`useCallback` is rarely needed.

**Don't**
- Render long lists with `ScrollView` + `.map()`.
- Do heavy computation in render, or animate with `setState` loops.
- Memoize everything without evidence.

---

## 10. Navigation

**Do**
- Define structure in the file system: groups, `_layout.tsx`, dynamic routes.
- Pass IDs in params and fetch by ID.
- Let the Android hardware back button behave naturally through the stacks.
- Add new screens to the owning tab's `_layout.tsx`, with a `title` from `constants/copy/navigation.ts`.

**Don't**
- Pass large objects through params.
- Build custom navigation logic that Expo Router already covers.
- Add auth redirects or guards until real auth exists.

---

## 11. Data access (mock phase)

**Do**
- Get all data from `@/services/api` (the `repository` export). Components never import mock fixtures directly.
- Add methods to the `SambayanRepository` interface first, then implement them in the mock adapter.
- Make mock data realistic (Philippine barangay context, real-looking names, reference codes like `REQ-2026-104`) and cover empty and error cases.
- Simulate latency in the mock adapter when a screen's loading state needs testing.

**Don't**
- Call `fetch`, Supabase, or any network API.
- Add API keys, `.env` secrets, or real auth.
- Swallow errors (`catch {}`) or show raw error text to users. User-facing error messages come from copy files.

---

## 12. Forms

**Do**
- For non-trivial forms, install and use React Hook Form + Zod (`npx expo install`).
- Show inline, specific validation messages (from copy files), plus disabled and submitting states.
- Set `keyboardType`, `autoComplete`, `autoCapitalize`, and `returnKeyType`, and support moving focus to the next field.
- Prevent double submission, and keep the user's input on error.

---

## 13. Accessibility

**Do**
- Give every interactive element `accessibilityRole`, `accessibilityLabel`, and `accessibilityState` where relevant.
- Keep touch targets ≥44×44dp.
- Meet WCAG AA contrast (the `design.md` tokens already do; don't override them).
- Support font scaling without clipping, and make sure TalkBack can complete every flow.
- Pair color with a text label to show state.

**Don't**
- Make pressable `View`s with no role or label.
- Disable font scaling globally.

---

## 14. Security and privacy

**Do**
- When sensitive storage is needed later, use `expo-secure-store`.
- Request Android permissions only when needed, explain why, and handle denial gracefully.
- Validate route and deep-link params.

**Don't**
- Use AsyncStorage for secrets, or log personal data.
- Commit `.env` files or credentials.

---

## 15. Errors and resilience

**Do**
- Wrap major sections in error boundaries (`ErrorBoundary` exported from routes).
- Show friendly, actionable error states with a retry option.
- Fail safe: one broken section must not crash the app.

**Don't**
- Leave a blank screen on failure, or ignore promise rejections.

---

## 16. Testing and quality

**Current gate (required):** `npx expo lint` and `npx tsc --noEmit` must both pass.

**Do**
- When the first logic-heavy hook or utility lands, set up Jest + React Native Testing Library (via `npx expo install`) and test behavior by role, label, or text.
- Add `testID` only where role/label queries can't reach.
- Add a regression test with every bug fix once testing is set up.

**Don't**
- Rely only on snapshot tests.
- Silence lint or type warnings.

---

## 17. Expo specifics

**Do**
- Use `npx expo install <pkg>` for every dependency.
- Prefer Expo SDK modules over community equivalents.
- Configure native behavior in `app.json` and config plugins. `/android` and `/ios` are generated, so never edit them.
- Use Expo Go while possible, and switch to a development build (`eas build --profile development`) once a native module needs it.
- Run `npx expo-doctor` when something looks off.

**Don't**
- Use `npm install` for Expo-managed packages.
- Ignore SDK deprecation warnings (example: import `Tabs` from `expo-router/js-tabs`, not `expo-router`).

---

## 18. Code style

**Do**
- Use descriptive names, short functions, and early returns.
- Use constants and enums instead of magic strings or numbers.
- Comment the *why*. Delete comments that restate the code.
- Keep imports ordered, and remove unused ones.
- Follow existing repo conventions even if you'd choose differently.

**Don't**
- Hardcode user-facing text (§7), colors, or spacing (§6).
- Add abstractions "just in case".
- Copy-paste blocks. Extract on the third repetition.
- Leave dead code, unused files, or unused dependencies.

---

## 19. Git

**Do**
- Make small, atomic commits with clear what/why messages.
- Note known limitations and follow-ups explicitly.

**Don't**
- Commit generated files, build output, or secrets.
- Mix refactors, features, and formatting in one commit.
