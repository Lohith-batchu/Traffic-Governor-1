# TrafficGovernor notification center

Run `npm install` and `npm run dev` from this extracted project directory.

- Bell opens notification history, unread count and controls.
- Saving policy creates a demo policy event.
- Running a simulation creates a completion event, plus a denial alert when 429 results occur.
- Mark individual notifications read, mark all read, or clear all.
- Events persist in localStorage when enabled.

This is a local demo notification system. It does not monitor a live Python server.

Changed: `src/App.tsx` and `src/index.css`. Existing `vite.config.ts` remains corrected.
