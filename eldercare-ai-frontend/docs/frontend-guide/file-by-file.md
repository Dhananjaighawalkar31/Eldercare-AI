# File-by-file and function reference

This reference includes every source file in `src/`, plus the important root configuration and guide files. JSX is ordinary JavaScript expressions written inside TypeScript components. A component function returns the UI; event handlers update React state or call a service.

## App entry and configuration

### `src/main.tsx`

Imports React, ReactDOM, `BrowserRouter`, `App`, `styles.css`, and `marketing.css`. `createRoot(...).render(...)` mounts the app. `React.StrictMode` helps surface development issues; `BrowserRouter` makes route links work. The non-null assertion on `getElementById('root')!` says the element is expected to exist because `index.html` defines it.

### `src/App.tsx`

- `WorkspaceApp()` is the data-owning shell for `/app/*`. `useCallback` keeps its elder loader stable for the data hook. `useApiResource(loadElders)` loads elder records. `useState` stores the selected ID. `useEffect` selects the first elder initially and replaces the selection if that record disappears.
- `handleElderCreated(elder)` selects a newly created elder and reloads the elder list.
- `App()` declares public routes under `PublicLayout`, workspace routes at `/app/*`, and redirects unmatched URLs to `/`.
- Child workspace routes are relative (`overview`, `elders`, etc.) because they are nested under `/app/*`.

### `src/vite-env.d.ts`

Vite-provided TypeScript declarations. It makes Vite client and environment types available to source files.

### `index.html`

The browser document shell. It sets language, viewport, theme color, description, page title, root element, and the `src/main.tsx` module entry.

### `package.json` and `package-lock.json`

`package.json` declares React, React DOM, React Router, Lucide icons, Vite, TypeScript, and commands. `npm run dev` starts Vite; `npm run build` type-checks and bundles; `npm run preview` serves the built output locally. The lock file pins the dependency resolution used by npm; commit it when changing dependencies.

### `vite.config.ts`

Registers the React plugin. Its development server forwards `/api` and `/ping` requests to `http://localhost:8080`, avoiding a browser cross-origin request in local development. This Vite proxy is not automatically part of production hosting.

### `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`

TypeScript project references and compiler settings. The app config checks browser application source; the node config checks Vite configuration. `tsc -b` runs through the build script.

### `.env.example` and `.gitignore`

`.env.example` documents optional `VITE_API_BASE_URL`; it is empty by default so local requests use Vite's proxy. `.gitignore` keeps generated dependencies, build output, and local environment files out of source control. Never put private credentials in `VITE_*` variables: those values are shipped to the browser.

## Shared components and layout

### `src/layouts/PublicLayout.tsx`

- `PublicLayout()` renders the public brand, navigation, mobile menu button, route outlet, and footer.
- `closeMenu()` closes the responsive menu after a link selection.
- `menuOpen` is local UI state. The button exposes `aria-expanded` and an accessible open/close label.

### `src/components/AppShell.tsx`

- `navigation` maps each workspace route to its visible label and Lucide icon.
- `AppShell(props)` renders the workspace sidebar, elder selector, active route outlet, and footer.
- The select calls `onSelectElder` with a number or `null`. `NavLink` marks the current workspace route. The public website link goes back to `/`.
- Props keep data ownership in `App.tsx`; the shell does not fetch or mutate backend records.

### `src/components/Feedback.tsx`

- `LoadingState({ label })` shows a spinner and text while a request is pending.
- `ErrorState({ message })` exposes a request problem with `role="alert"`.
- `EmptyState({ title, detail })` explains a valid zero-record state.
- `PageHeading({ eyebrow, title, detail })` provides the same heading pattern for workspace pages.

### `src/hooks/useApiResource.ts`

- `ApiResourceState<T>` describes `data`, `loading`, `error`, and `reload` for any response type.
- `useApiResource<T>(load, enabled)` stores the async resource state. `reload()` increments a revision so the effect requests fresh data. The effect clears state when disabled, starts a request when enabled, ignores completion after cleanup, and records success/error separately.
- A caller wraps `load` in `useCallback` to avoid refetching on every render because the hook effect depends on the loader function.

## Public and account pages

### `src/pages/public/HomePage.tsx`

- `features` and `steps` are local display data for the implemented service capabilities and the plain-language workflow.
- `HomePage()` builds the hero, CSS illustration, trust summary, how-it-works steps, feature cards, family section, FAQ, and closing calls to action.
- The visual is authored with HTML/CSS; no external photo, other company's logo, quote, or claimed partnership is used. Copy avoids saying the app diagnoses or delivers real alerts.

### `src/pages/auth/AuthPageFrame.tsx`

- `AuthPageFrame(props)` supplies a shared form card, heading, supporting panel, and optional compact sizing for all account pages. `children` lets each page provide its own form.
- `AuthUnavailableNotice({ message })` displays the actual account-service limitation returned from the auth service using an alert region.

### `src/pages/auth/LoginPage.tsx`

- State holds email, password, visibility, submit status, and service message.
- `handleSubmit(event)` prevents a full page reload, trims email, calls the auth service, catches and shows its explicit unavailable error, and always resets the submitting state.
- Native input validation checks email and required password length. The eye button only changes input visibility; it does not store credentials.

### `src/pages/auth/RegisterPage.tsx`

- State holds name, email, password, confirmation, visibility, terms acceptance, submit state, validation error, and service error.
- `handleSubmit(event)` first checks that passwords match and terms are accepted. It then calls `register()`. Because the backend has no registration route, the service returns an honest unavailable message; it never creates an account locally.
- `validationError` is distinct from the account-service error so a password mismatch is not mislabeled as an API outage.

### `src/pages/auth/ForgotPasswordPage.tsx`

- State stores the email and result message.
- `handleSubmit(event)` prevents navigation, trims email, calls `requestPasswordReset()`, and displays why reset is unavailable. The form does not claim an email was sent.

### `src/services/authService.ts`

- `LoginInput` and `RegistrationInput` describe future request data.
- `AuthenticationUnavailableError` gives all account actions a typed, readable failure.
- `login()`, `register()`, and `requestPasswordReset()` are deliberate integration placeholders. Each rejects with the unavailable error. Replace their bodies only after backend routes and their request/response contracts are implemented and verified.

## Existing workspace pages

### `src/pages/OverviewPage.tsx`

- `OverviewPage({ elder })` derives the selected elder ID and uses three memoized loaders for logs, alerts, and medications.
- `latestLog` and `openAlerts` are derived from API data, not invented data.
- The component renders loading, error, empty, and populated states; summary counts reflect only the API records it fetched.

### `src/pages/EldersPage.tsx`

- `EldersPage({ elders, onCreated })` renders the create form and current elder records.
- `handleSubmit(event)` converts optional date/address/time controls into `CreateElderRequest`, calls `createElder`, informs the parent, and reports success or error.
- `apiTimeValue()` adds seconds when the browser time control returns `HH:mm`.

### `src/pages/CaregiversPage.tsx`

- `CaregiversPage({ selectedElderId })` loads caregiver records and holds the add form state.
- `handleCreate(event)` builds the typed request, calls `createCaregiver`, reloads the list, and clears the successful form.
- `handleLink(caregiverId, caregiverName)` links the chosen caregiver to the selected elder using the confirmed POST route and reports the response. There is no relationship-read route, so the page does not claim to know current link status.

### `src/pages/MedicationsPage.tsx`

- `MedicationsPage({ elderId })` loads schedules only when an elder is selected.
- `handleSubmit(event)` creates `CreateMedicationRequest`, sends it to the selected elder's route, reloads schedules, and resets the successful form.
- The page presents schedule records without making treatment or dosage recommendations.

### `src/pages/DailyLogsPage.tsx`

- `DailyLogsPage({ elderId })` loads 30 days of logs and medication schedules for the selected elder.
- `handleSubmit(event)` builds `CreateDailyLogRequest`, including the backend's exact `medicationTaken` array shape, posts it, reloads history, and resets form fields after success.
- `medicationStates` tracks “taken”, “missed”, or blank per schedule. Blank entries are omitted from the request.
- Counts are converted from input strings to numbers; times are converted to the backend time shape.

### `src/pages/AlertsPage.tsx`

- `AlertsPage({ elderId })` loads only the selected elder's alert list.
- `handleAcknowledge(alertId)` calls the PATCH operation, reloads alerts, and reports success or failure.
- `alertCount` and `openCount` are derived from returned alerts. Acknowledge is available only for unresolved alerts.

## Services, types, and helpers

### `src/services/api.ts`

- `request<T>(path, options)` adds JSON headers when there is a body, catches network errors, reads response text, reports backend error detail when available, and parses JSON.
- `getElders`, `createElder`, `getCaregivers`, `createCaregiver`, `linkCaregiver`, `getMedications`, `createMedication`, `getDailyLogs`, `createDailyLog`, `getAlerts`, and `acknowledgeAlert` map directly to the existing API contract.
- `API_BASE_URL` reads the optional Vite environment variable and removes a trailing slash. With a blank value, requests are relative and Vite's local proxy handles them.

### `src/types/api.ts`

Defines backend response and request interfaces: elder, caregiver, medication schedule, daily log, `MedicationTakenEntry`, create-request shapes, and alert severity/history. Keeping these types beside API calls helps the compiler catch mismatched field names such as `medicationTaken`.

### `src/utils/format.ts`

- `formatDate(value)` safely formats a date-only string at local noon to avoid timezone date shifts; empty values become “Not provided”.
- `formatTime(value)` converts an API `HH:mm[:ss]` value into a readable 12-hour time.
- `localDateInputValue()` returns the user's local date as `YYYY-MM-DD` for a date input.
- `apiTimeValue(value)` adds `:00` to an `HH:mm` control value.
- `initials(name)` returns up to two uppercase initials, with `E` as an empty-name fallback.

### `src/styles.css` and `src/marketing.css`

`styles.css` contains the operational dashboard layout, controls, tables, cards, and existing workspace responsive behavior. `marketing.css` contains the public header/hero/section/footer, CSS illustration, auth card/forms, shared public additions, mobile breakpoints, and reduced-motion override. Styles use named classes instead of a component CSS framework.

## Root docs

- `README.md` is the quick setup and deployment entry point.
- `FRONTEND_BUILD_GUIDE.md` is the original walkthrough for the API-connected workspace. This folder adds the new public/auth details and current route map.
- `.env.example` is a safe, blank configuration template.
