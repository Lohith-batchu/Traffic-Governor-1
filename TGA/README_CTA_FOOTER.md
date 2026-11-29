# TrafficGovernor landing page — CTA and footer update

This version is based on the previous `TrafficGovernor_Interactive_Demo_Enhanced` source.

Changed: only the final landing CTA and footer in `src/App.tsx`, plus dedicated rules appended to `src/index.css`.

The final CTA has a subtle request-flow animation and retains both routes: Get Started opens the existing demo login; Explore Demo Dashboard opens the existing dashboard. Footer links navigate to the existing landing sections and buttons use the current app navigation callbacks.

This is an educational prototype. The animated graphic represents simulated traffic, not a production gateway.

## Run

```sh
npm install
npm run dev
```

Open the localhost URL printed by Vite. Use the extracted folder containing `package.json`.
