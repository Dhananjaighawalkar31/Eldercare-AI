# Kindred Care frontend learning guide

This guide explains the frontend redesign and the existing caregiver workspace. It is written for someone learning React and TypeScript. Start here, then follow the guides in this order:

1. [Architecture and routes](architecture.md)
2. [File-by-file and function reference](file-by-file.md)
3. [API and authentication behavior](api-and-auth.md)
4. [Design and accessibility](design-and-accessibility.md)
5. [Run, build, and deploy](run-and-deploy.md)
6. [Implementation phases and next steps](implementation-phases.md)

## What was built

- A public service landing page at `/` with original CSS artwork, service explanation, supported features, FAQ, and responsible-use notes.
- Login, registration, and password-reset presentation at `/login`, `/register`, and `/forgot-password`.
- The existing API-connected caregiver workspace under `/app/*`: overview, elders, caregivers, medication schedules, daily logs, and alerts.
- Responsive public navigation and the existing workspace shell, with clear separation between public pages and data pages.
- A frontend authentication service boundary that reports the backend's current limitation instead of pretending to sign in or register.

The source remains React, TypeScript, Vite, React Router, Lucide icons, and plain CSS. The existing Spring Boot backend was not changed.

## Important product boundary

The public account pages are presentation and client-side validation only. The backend currently has no login, registration, password-reset, authentication, or authorization routes. The `/app/*` workspace is not protected by authentication. Do not deploy it with real elder information until the backend has real authentication and authorization. Frontend route behavior cannot secure backend data.

The app records and displays routine information and backend wellbeing alerts. It is not medical advice, diagnosis, treatment, professional care, or emergency response. The backend notification code is simulated/logging-only, so this UI does not claim that SMS or email was delivered.

## Folder map

```text
src/
  App.tsx                    Route table and workspace data owner
  main.tsx                   React entry point and global CSS imports
  styles.css                 Existing caregiver workspace styling
  marketing.css              New public/auth styling and shared additions
  components/                 Workspace shell and reusable feedback pieces
  hooks/                     Reusable asynchronous API resource state
  layouts/                   Public page chrome around public routes
  pages/                     Existing workspace screens plus public/auth screens
  services/                  API calls and the unavailable auth integration seam
  types/                     TypeScript API request and response shapes
  utils/                     Small date/time/name formatting helpers
docs/frontend-guide/         This walkthrough
```

For exact exports, functions, and handler responsibilities, read [file-by-file.md](file-by-file.md). Existing project notes remain in [FRONTEND_BUILD_GUIDE.md](../../FRONTEND_BUILD_GUIDE.md); this folder extends that guide with the new public site and authentication screens.
