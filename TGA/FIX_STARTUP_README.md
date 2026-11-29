# TrafficGovernor startup crash fix

The previous release referenced `page` in a React `useEffect` dependency array before `page` was initialized in `App.tsx`. This caused a JavaScript ReferenceError during the initial render, leaving a blank white screen before the landing page.

Fixed: moved the role guard `useEffect` below the `page` state declaration. No design changes made.

## Run

1. Open `TG_FINAL_RELEASE` in VS Code.
2. `npm install`
3. `npm run dev`
4. Navigate to the Vite local URL.

Use `npm run build` to confirm the full production compilation on your Mac.
