# NeuroHire AI — v2.0

AI-powered interview preparation platform with full user authentication, session tracking, and performance analytics.

## Features

- **Register / Login** — Secure local auth with role & experience capture
- **Protected routes** — Dashboard, Practice, Interview, Results all require login
- **Interview modes** — Behavioral, Technical, HR, Leadership
- **AI Feedback** — Per-question scoring across Clarity, Relevance, Structure, Confidence, Depth
- **Results page** — Radar chart, bar chart, detailed score breakdown, per-question expansion
- **Profile persistence** — All sessions saved to user profile in localStorage
- **Dashboard stats** — Live avg score, best score, total sessions, total time
- **Skill radar** — Built from your last 3 sessions

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173

## User Flow

1. Landing page → Register (or Sign in)
2. Dashboard — see your stats and choose an interview type
3. Interview — answer questions, get per-question AI feedback
4. Results — full session breakdown with charts
5. Data saved → Dashboard stats update automatically

## Tech Stack

- React 18 + Vite
- React Router v6
- Recharts (radar + bar charts)
- Lucide React (icons)
- CSS Modules
- localStorage for persistence (no backend required)
