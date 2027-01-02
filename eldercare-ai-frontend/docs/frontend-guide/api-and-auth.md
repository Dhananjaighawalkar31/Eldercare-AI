# API and authentication behavior

## Workspace API calls

`src/services/api.ts` is the one place that constructs requests. Its generic `request<T>()` helper uses `fetch`, adds JSON content type only when a request body exists, reads text once, handles non-2xx status, and parses JSON. A network failure becomes a message that suggests checking Spring Boot and the configured URL.

| UI action | Request |
| --- | --- |
| Load/create elders | `GET /api/elders`, `POST /api/elders` |
| Load/create caregivers | `GET /api/caregivers`, `POST /api/caregivers` |
| Link caregiver | `POST /api/elders/{elderId}/caregivers/{caregiverId}` |
| Load/create schedules | `GET/POST /api/elders/{elderId}/medications` |
| Load/create logs | `GET /api/elders/{elderId}/logs?days=30`, `POST /api/elders/{elderId}/logs` |
| Load alerts/acknowledge | `GET /api/elders/{elderId}/alerts`, `PATCH /api/alerts/{id}/acknowledge` |

The daily-log create payload uses `medicationTaken`, an array of `{ medicationScheduleId, wasTaken }`; that spelling is part of the backend contract. The API has no edit/delete actions, no endpoint to read elder-caregiver link state, and no global alert list. The UI therefore does not display those unsupported features.

## Authentication pages

The visual `/login`, `/register`, and `/forgot-password` pages exist. `authService.ts` is the seam intended for a future backend integration. Currently `login`, `register`, and `requestPasswordReset` all throw `AuthenticationUnavailableError`. No fake credentials, local storage token, session, or fake success is used.

To connect real auth in a future phase, first implement and verify the backend routes and agree on request/response types, token or cookie behavior, expiry, logout, password reset, role model, and API authorization. Then implement those confirmed calls in `authService.ts`, handle session lifecycle deliberately, and protect backend records server-side. Do not assume that hiding `/app` in React secures anything.

## Data safety and service claims

- `/app/*` is currently reachable without signing in. Treat the workspace as a local learning/demo interface with fictional data only.
- Do not put real elder information into a public deployment before authentication and authorization exist in the backend.
- The existing notification implementation is a logging stub. The frontend displays backend-generated alert records; it does not claim text/email delivery.
- Alerts are wellbeing signals, not a diagnosis, clinical decision, or emergency response.
- Never place private keys or database credentials in frontend source or `VITE_*` values. Vite environment values are bundled for browser access.
