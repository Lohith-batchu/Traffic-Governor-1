# TrafficGovernor — final frontend handoff

## Run

1. Extract this archive and open the `TG_FINAL_RELEASE` folder in VS Code.
2. Run `npm install` followed by `npm run dev` (separate commands).
3. Open the URL Vite reports, normally http://localhost:5173.
4. Verify `npm run build` on your Mac before handing off.

## Frontend updates included

- Landing page: identical stronger blue gradients for the two light sections (Showcase and Traffic Demo), with the original navy hero, workflow, and CTA retained.
- Dashboard: light/dark mode toggle in header; choice saved in localStorage.
- Demo role selector: Infrastructure Engineer / Network Ops. Policy Settings is hidden and blocked for Network Ops in this **frontend demo**.
- React error boundary on console pages: recoverable error message instead of a blank screen if a page component crashes.
- Existing demo login, animations, search, notifications, policies, simulator, sample history, metrics, and export retained.

## Important limitations

- Authentication is NOT implemented. Existing login is a demo. Never enter real passwords.
- Role-based rules are UI-only; your teammate's backend must enforce permissions on /policy and other protected endpoints.
- Frontend metrics/simulator responses are simulated; live API integration and server-backed reports remain pending.
- The theme and browser layout require visual verification on desktop and mobile.

## Smoke-test checklist

- Landing → Login → Dashboard loads (no blank screen).
- Toggle dark mode and back; reload and verify remembered theme.
- Set Network Ops; confirm Policy Settings disappears; Engineer restores it.
- Search dashboard pages and client IDs.
- Save sample policy, run a demo burst, open notifications, inspect Dashboard and Metrics updates.
- Test Metrics filter/sort/export; review Analysis Report and Help.
- Check responsive layout and console errors at phone width.

## Later (backend integration)

- Authenticate via trusted backend or provider and protect routes.
- Enforce engineer/ops permissions server-side.
- Integrate GET/POST policy, request check, and metrics endpoints and add reliable loading/retry states.
- Generate real analysis charts from trace CSV, replacing sample imagery.
