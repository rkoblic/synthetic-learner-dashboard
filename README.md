# Synthetic Learner Dashboard

Frontend for the [Synthetic Learner Agent](https://github.com/rkoblic/synthetic-learner-agent) — an autonomous AI system that evaluates AI tutors by roleplaying as realistic students.

This dashboard lets you launch evaluations, watch them happen live, and browse past results with scores and recommendations.

## Pages

- **Launch** (`/`) — Pick a learner persona, select evaluation objectives, set max turns, and run
- **Live** (`/live`) — Watch the evaluation in real-time: chat bubbles, agent observations, strategy pivots, and the final report
- **Results** (`/results`) — Browse all past evaluations with scores, then drill into any result for the full report and conversation replay
- **How It Works** (`/about`) — Explains the agentic architecture, the two-instance design, and what makes this a real agent

## Setup

```bash
npm install

# Set the backend API URL
echo 'NEXT_PUBLIC_API_URL=https://synthetic-learner-agent-production.up.railway.app' > .env.local

npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js 16 (App Router)
- React 19, TypeScript
- Tailwind CSS v4, shadcn/ui
- Custom SSE hook for real-time streaming via POST + ReadableStream

## How It Connects to the Backend

The dashboard talks to the backend API (FastAPI on Railway):

| Method | Endpoint | What it does |
|--------|----------|--------------|
| GET | `/personas` | Load available learner personas |
| GET | `/objectives` | Load evaluation objectives with rubrics |
| POST | `/evaluate` | Start an evaluation, returns SSE event stream |
| GET | `/results` | List past evaluations |
| GET | `/results/{id}` | Get a single evaluation with full report |

The SSE stream uses `fetch` + `ReadableStream` (not `EventSource`) because the evaluation is started with a POST request containing the configuration.

## Deployment

Deployed on Vercel. Set `NEXT_PUBLIC_API_URL` in Vercel environment variables.
