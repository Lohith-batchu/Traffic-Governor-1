# TrafficGovernor Landing + Demo Login

Run:

```sh
npm install
npm run dev
```

Open the address printed in the terminal (usually http://localhost:5173).

## What's new
- Responsive landing page: navy-blue hero, SVG animated API request tracks, features and how-it-works sections.
- Accessible demo login with a guest entry. The password is NEVER checked against a backend or saved. Do not enter real credentials.
- The Get Started button opens demo login; Explore Demo Dashboard skips login.
- Clicking the AM avatar in the dashboard returns to the landing page.
- Original dashboard, policy, simulator, metrics, search, notifications and reports remain intact.

## Animation
Blue request packets travel to a central rate limiter. Green paths depict allowed requests and pink paths depict HTTP 429 denials. This animation is illustrative, not backend data. Reduced-motion preference disables animations.

## Notes
This is a local educational prototype. It does not implement authentication or secure real user accounts.
