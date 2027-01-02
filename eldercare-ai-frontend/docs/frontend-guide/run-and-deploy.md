# Run, build, and deploy

## Requirements

- Node.js 20.19 or newer and npm, matching the existing Vite toolchain.
- The existing Spring Boot backend at `http://localhost:8080` for workspace API actions.
- Backend database/model services only for features that depend on them.

## Windows PowerShell

PowerShell may block the `npm.ps1` shim because of the machine's script execution policy. Use the Windows command shim instead:

```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```

Run these commands from the `eldercare-ai-frontend` directory. Open the localhost address printed by Vite. Keep Spring Boot running separately. The configured Vite development proxy forwards `/api` and `/ping` to port 8080.

## Build output

`npm.cmd run build` runs `tsc -b` and then `vite build`. The output is static files in `dist/`. `npm.cmd run preview` serves that output locally for a production-style spot check.

## Production hosting

Deploy only the frontend project to a static host. Configure the host's SPA fallback to serve `index.html` for routes like `/login` and `/app/overview`. For workspace API calls, either:

1. Configure a same-origin host rewrite for `/api/*` and `/ping` to the deployed backend; or
2. Set `VITE_API_BASE_URL` at build time to a reachable backend URL whose existing CORS policy permits the frontend origin.

The Vite proxy only runs in development. This frontend change does not modify backend CORS. The backend and its database/model services need their own reachable deployment. The frontend cannot publish a backend running only on a local laptop.

**Do not expose the current unauthenticated workspace with real elder data.** Account UI is not connected to backend auth or API authorization.

## Common issues

- `npm.ps1 cannot be loaded`: use `npm.cmd` in PowerShell as above.
- `Could not reach the backend`: start Spring Boot, verify `http://localhost:8080/ping`, and check the dev proxy or `VITE_API_BASE_URL`.
- Backend returns `502`: inspect the backend console and its database/Ollama dependencies. A 502 means the request reached the API path but the server side returned an error; it is not a React build error.
- Refreshing a deployed nested route returns 404: configure an SPA fallback on the static host.
- Login/register says account access is not connected: expected until actual auth routes are provided by the backend.
