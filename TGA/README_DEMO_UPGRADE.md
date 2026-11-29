# TrafficGovernor — Interactive Traffic Demo upgrade

Based on the previous How It Works layout-fixed project. The landing page's existing interactive Token Bucket example now includes three selectable scenarios (normal, burst, overload), a clearer result summary, percentages, and Reset demo. Each instant-burst simulation uses one request per token and no refill during the burst. No production requests are sent. All original dashboard, login, search, notifications, hero, and workflow files are preserved except for the targeted source/CSS changes.

Run from this folder:

```sh
npm install
npm run dev
```

Test: Normal (50, 100) -> 50 allowed / 0 denied; Burst (120, 100) -> 100 allowed / 20 denied; Heavy overload (200, 50) -> 50 allowed / 150 denied. Change sliders and rerun; Reset returns to 120/100.
