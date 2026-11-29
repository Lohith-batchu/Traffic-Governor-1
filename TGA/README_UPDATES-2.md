# TrafficGovernor landing updates

- Fixed empty showcase by scoping its sidebar instead of inheriting global aside styles.
- Added real-looking static sample previews for Dashboard, Policies, Simulator and Metrics.
- Added animated token-bucket instant-burst illustration.
- The calculation uses min(requests, capacity) and max(0, requests-capacity); no real API requests are sent.
- Kept landing hero, login, application/dashboard interactions unchanged.

## Run
Open this folder in VS Code, then run `npm install` followed by `npm run dev`.
The localhost URL is printed in your terminal.
