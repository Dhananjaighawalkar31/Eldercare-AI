# Elder Care AI Frontend

A standalone React and TypeScript service website for the existing Elder Care AI Spring Boot backend. It has a public home page, login/registration/password-reset screens, and the existing caregiver workspace for elder and caregiver records, medication schedules, daily logs, and backend-generated alerts.

This interface is a wellbeing monitor. It does not diagnose medical conditions or send real SMS/email notifications. The account pages are not connected to authentication routes: the current backend does not provide login, registration, or password reset. The `/app/*` workspace is not protected by authentication. Do not use it with real elder data on a public deployment until backend authentication and authorization exist.

## Requirements

- Node.js 20.19 or newer and npm
- The existing Spring Boot API running locally at `http://localhost:8080`
- The backend's configured PostgreSQL and Ollama services when those backend features are needed

## Run locally

From this folder:

```powershell
npm.cmd install
npm.cmd run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. `vite.config.ts` proxies `/api` and `/ping` to `http://localhost:8080` during local development. Start the backend separately using its existing instructions.

## API URL configuration

Copy `.env.example` to `.env` if you need a direct API base URL. The variable is `VITE_API_BASE_URL`; leave it blank for the local Vite proxy. Do not put passwords or private keys in this variable.

For a deployed frontend, the simplest setup is to serve or proxy `/api/*` from the frontend's domain to the deployed backend. If the browser calls a different backend domain directly, that backend must already allow the frontend origin through CORS. This frontend does not change backend CORS settings.

## Build and preview

```powershell
npm.cmd run build
npm.cmd run preview
```

The static production files are written to `dist/`. Deploy that folder with a static host such as Netlify, Vercel, or Cloudflare Pages. Configure a same-origin `/api/*` rewrite to the backend, or set `VITE_API_BASE_URL` to a reachable backend URL whose CORS policy allows the frontend domain. Configure the host's SPA fallback to serve `index.html` for frontend routes.

The cloud backend must have its own reachable PostgreSQL database and Ollama/model setup for those backend functions to work. The frontend cannot make a local laptop backend or Ollama instance available to a public site.

## Screens

- Overview for one selected elder, using the latest log, alert list, and medication schedules returned by the API
- Elder profile creation and profile list
- Caregiver record creation and caregiver-to-elder link action
- Medication schedule creation and list
- Daily log submission and 30-day history
- Alert list and acknowledgement

The current backend has no elder/caregiver relationship read endpoint and no edit/delete endpoints. The UI does not present controls for those unavailable operations.

For the detailed beginner guide to routes, every source file and function, account behavior, design decisions, API flow, and deployment, read the [frontend guide folder](./docs/frontend-guide/README.md). The original workspace walkthrough is also available in [FRONTEND_BUILD_GUIDE.md](./FRONTEND_BUILD_GUIDE.md).
