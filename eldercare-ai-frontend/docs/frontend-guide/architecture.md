# Architecture and routes

## App startup

`index.html` provides the `#root` element. `src/main.tsx` finds that element, creates the React root, and renders `<App />` inside `<BrowserRouter>`. The router enables client-side links without asking the web server for a new page on each click. `main.tsx` imports both the workspace stylesheet and the marketing/auth stylesheet.

## Route tree

```text
/
├── /                         HomePage inside PublicLayout
├── /login                    LoginPage inside PublicLayout
├── /register                 RegisterPage inside PublicLayout
├── /forgot-password          ForgotPasswordPage inside PublicLayout
└── /app/*                    WorkspaceApp
    ├── /app/overview
    ├── /app/elders
    ├── /app/caregivers
    ├── /app/medications
    ├── /app/daily-logs
    └── /app/alerts
```

`PublicLayout` owns the public header, mobile menu, footer, and an `<Outlet />`. The public page route components render inside that outlet. The workspace does not use that shell: `WorkspaceApp` owns its elder selection and renders the existing `AppShell`, which provides workspace navigation and its own `<Outlet />` for operational pages.

The public and workspace routes are separated so that a visitor can read about the service without triggering the workspace's elder-list API request. Navigating to `/app/*` still loads the existing workspace. This route organization is for presentation and navigation only; it does not provide data security.

## State and data flow

1. `WorkspaceApp` calls `getElders()` through `useApiResource` and owns the selected elder ID.
2. `AppShell` receives the elder list and selected ID. Its select control updates the parent's selection.
3. Workspace pages receive the selected elder or ID as props.
4. A page calls typed functions from `services/api.ts`; list screens use `useApiResource` for loading, error, data, and reload state.
5. Create and acknowledge handlers send a request, show a result, and reload the relevant list when the backend succeeds.

Each request is tied to an existing Spring Boot route. The frontend does not infer unsupported edit/delete, auth, relationship-read, or real notification features.

## Where to make common changes

- Add a public route: add a route in `src/App.tsx`, then create a page under `src/pages/public/` or `src/pages/auth/`.
- Add a workspace route: add a child route in `WorkspaceApp` and a navigation item in `src/components/AppShell.tsx`.
- Change an API path or payload: update `src/services/api.ts` and the matching interfaces in `src/types/api.ts` together.
- Change shared workspace styling: `src/styles.css`.
- Change public/auth styling: `src/marketing.css`.
- Change copy on the landing page: `src/pages/public/HomePage.tsx`.
