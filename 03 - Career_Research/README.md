# 03 - Career Research

**CareerAI** — an AI career research assistant. Enter a target role and your
current skills; it researches current job requirements with live web search,
compares them with your profile, and returns market requirements, skill
gaps, a week-by-week learning roadmap, project recommendations, and the
source URLs actually retrieved.

**Live:**

- Frontend: https://career-research-frontend.vercel.app
- Backend: https://career-research-backend.vercel.app
- Health check: https://career-research-backend.vercel.app/health

![CareerAI profile form](docs/screenshots/career-research.png)

## Setup

You need Node.js 20+, a Gemini API key and a Tavily API key. Add both to
assignment 01's `Backend/.env` (the shared file this backend loads by
default, see `Backend/src/config/env.ts`):

```
GEMINI_API_KEY=your_key
TAVILY_API_KEY=your_key
```

**Backend**

```bash
cd Backend
npm install
npm run dev            # http://localhost:3000
```

**Frontend** (second terminal)

```bash
cd Frontend
cp .env.example .env   # VITE_API_URL=http://localhost:3000
npm install
npm run dev            # http://localhost:5173
```

Then open http://localhost:5173.

Notes:

- Run the backend from the `Backend` folder so the shared `.env` path resolves.
- `POST /career/analyze` — the roadmap length adapts to the optional
  `weeksAvailable` field (default 4 weeks).
- If search or the model is unavailable, the API returns a clear 502
  disclosure instead of invented requirements — never trust a roadmap
  without checking its Sources section.
