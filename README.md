# TrafficGovernor

### Traffic Intelligence. Clear Decisions.

TrafficGovernor is a rate-limiting and traffic monitoring platform designed to help developers and infrastructure engineers understand, test, and manage API traffic.

It provides a visual dashboard where users can configure rate-limiting policies, simulate traffic spikes, observe allowed and denied requests, and analyze traffic patterns through metrics and reports.

The project aims to make rate-limiting behavior easier to understand and test without requiring users to manually inspect code or server logs.

### Key Features

- **Traffic Dashboard:** Monitor request volume, allowed and denied requests, and rate-limit decisions.
- **Policy Configuration:** Configure rate-limiting algorithms and request limits.
- **Traffic Simulator:** Generate synthetic requests to test how policies behave under different traffic conditions.
- **Metrics and Analytics:** Visualize request distribution, response latency, and rate-limit behavior.
- **Analysis Reports:** Summarize traffic patterns and provide insights for improving API reliability.

### Technology Stack

- **Frontend:** React, TypeScript, Vite (an earlier HTML/Bootstrap version is in `frontend/`)
- **Backend:** Python (`http.server`)
- **Data Analysis:** Pandas, Matplotlib

TrafficGovernor is being developed as an educational and testing prototype to demonstrate how rate limiting can help protect APIs from excessive traffic and improve service reliability.

## Run Locally

Run the backend from the project folder:

```bash
python3 backend/server.py
```

In a second terminal, start the frontend:

```bash
cd TG_FINAL_RELEASE
npm install
npm run dev
```

Open http://localhost:5173.

## Run Tests

From the project folder, with pandas and matplotlib installed:

```bash
python3 -m unittest backend.test_sliding_window backend.test_algorithm_integration backend.test_analysis backend.test_request_history
```
