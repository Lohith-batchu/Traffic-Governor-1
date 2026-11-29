# TrafficGovernor — consolidated frontend demo

This is the single consolidated **React 19 + TypeScript + Vite + Tailwind** frontend from the latest approved design.

## How to run on Mac

1. Extract **TrafficGovernor_FINAL_Frontend.zip**.
2. In VS Code, choose **File > Open Folder** and select **TrafficGovernor_FINAL_Frontend** (do not open an older FRONTEND CHF folder).
3. Run these commands individually in the terminal:

   ```bash
   npm install
   npm run dev
   ```

4. Open the Local URL from Vite, ordinarily `http://localhost:5173/`.

No `.figma/make/site.json` file is needed. The package excludes `node_modules` and build artifacts.

## Final frontend checklist

- [x] Landing page: navy/soft-blue theme, animated traffic-flow hero, product showcase, workflow, interactive burst, CTA and footer
- [x] Login page: separate animated network scanner and clearly labeled **demo-only** access
- [x] Existing dashboard: Figma-style sidebar, KPI cards, illustrative chart and current-policy panel
- [x] Global search (`Cmd/Ctrl+K`) for pages and sample clients/endpoints
- [x] Notification bell for saved policy and simulated rate-limit events; read/clear; local persistence
- [x] Policy settings: positive integer validation and saved local demo policy
- [x] Browser-only traffic simulator: Token Bucket and Sliding Window decisions, HTTP 200/429, remaining capacity and calculated retry time
- [x] Dashboard and Metrics: simulation events update KPI totals, recent requests, and per-client table
- [x] Metrics: case-insensitive search, filters, sorting, pagination, CSV export, and reset local demo activity
- [x] Responsive styles and reduced-motion CSS
- [ ] Connect the Python backend (teammate is implementing it)
- [ ] Load live metrics, policy, and decisions from backend routes
- [ ] Add actual role authorization enforced on the backend
- [ ] Generate/read pandas + matplotlib analysis outputs for HTTP 200/503 and circuit-trip latency
- [ ] Browser-check layout on phone/tablet/desktop and run acceptance tests with real API

## Important data distinctions

- All initial numbers, history chart curves, P95 latency, and preloaded client rows are **illustrative**.
- New frontend simulation results are **locally computed** and **added to demo counts and Metrics**. A separate local activity bar on the Dashboard shows the simulated allowed/denied split.
- The main historical line chart does **not** use live API data or redraw per simulated request. It is explicitly labeled illustrative.
- The simulator does not send actual requests to Python. The demo login does not authenticate users. Do **not** enter real passwords.
- Local simulation history and notification history are stored in the browser's localStorage, capped at 5,000 simulation decisions and 40 notifications. Demo activity can be reset from Metrics.

## Suggested manual acceptance check

1. Start at the landing page; check the traffic animation and feature tabs.
2. Go to the login page; confirm the scanner looks different from the hero; choose *Continue without signing in*.
3. Open the notification bell. Save policy `Token Bucket / capacity 10 / refill 1`.
4. Open Traffic Simulator. Use a client ID such as `demo_client`, count `20`, rate `1000` req/sec; inspect decisions. (At a high finite rate, token refill can allow occasional extra requests; exact counts depend on rate and policy.)
5. Check the bell for the simulation and limit alerts; mark read, then clear.
6. Open Dashboard: KPI total and recent requests should reflect the simulated burst; the historical line chart stays illustrative.
7. Open Metrics: search `demo_client`, filter, sort, export CSV, and reset demo activity.
8. Refresh: policy, notifications, and demo history should persist where browser storage permits.
9. Use `Cmd+K` for page/client search. Test mobile layout as well.

## Python backend integration handoff

The uploaded PRD lists a Python limiter service exposing `/policy`, `/check`, and `/metrics` (see PRD component breakdown). Align exact request/response JSON with your teammate before wiring API calls.

Expected capabilities:
- **GET/POST `/policy`** — read and validate/safely save capacity, refill rate, algorithm and scope.
- **POST `/check`** — accept a client identifier and return allowed/denied with HTTP 200/429 and remaining token/retry information.
- **GET `/metrics`** — per-client totals, allowed/denied, latency and recent decisions.
- **Trace analysis** — separate dataset and scripts for HTTP 200 vs HTTP 503 distributions and circuit-trip latency. Rate-limit HTTP 429 is not the same as HTTP 503.

Do not assume backend routes or their JSON shapes match these proposals until you confirm them. Handle CORS, unavailable server, error responses and loading states at integration time. The frontend demo should remain clearly labeled until real data is connected.

## Verification done in this package

- ZIP verified after creation; checked `vite.config.ts` contains no Figma-only imports.
- TypeScript/JSX transpilation parser reported no syntax diagnostics.
- Could not run a full Vite build in the current environment because the npm dependency cache lacks some packages. Run `npm install && npm run build` on your Mac as a final check.
