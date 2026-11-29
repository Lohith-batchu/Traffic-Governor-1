# TrafficGovernor — interactive Figma demo

This retains the exported Figma Make React/TypeScript interface and extends the local demo interactions.

## Run

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually http://localhost:5173/).

## Functional controls

- Top search: click Search or press Cmd+K / Ctrl+K. Search pages, sample client IDs and demo endpoints; click a result to navigate. Press Escape to close.
- Metrics: case-insensitive client search, decision filters, sorting, live row count, working Previous/Next/page controls, reset on no results, CSV export of filtered data.
- Policy: validate positive whole-number settings; Save applies the demo policy to the dashboard's policy summary and to the simulator, and remembers it in browser localStorage. Reset restores values in the form; click Save to apply them.
- Simulator: simulates up to 500 requests locally with token bucket or sliding window based on the saved policy, and displays allow/deny decisions. No network traffic is sent.

## Important limits

This is an educational **frontend demo**. Dashboard aggregates, charts, per-client Metrics dataset, and Analysis Report are sample data. The simulator's result stream is separate and does not update the historical metrics dataset or charts. The search operates on locally included pages, clients and endpoint names, not on a server. Policy persistence is local to this browser, not a production deployment. No authentication or backend connection is present.

## Original structure

- `src/App.tsx`: React components and interactive demo state
- `src/index.css`: Figma theme + global-search styling
- `vite.config.ts`: ordinary Vite React/Tailwind config (no missing `.figma` dependency)
