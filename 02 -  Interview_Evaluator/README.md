# 02 - Interview Evaluator

**InterviewAI** — practice technical interview questions and get instant AI
feedback: score out of 10, verdict, strengths, missing concepts, an improved
answer, and a follow-up question.

**Live:**

- Frontend: https://interview-evaluator-frontend.vercel.app
- Backend: https://interview-evaluator-backend.vercel.app
- Health check: https://interview-evaluator-backend.vercel.app/health

![InterviewAI practice screen](docs/screenshots/interview-feedback.png)

## Setup

You need Node.js 20+ and an NVIDIA API key (from assignment 01's backend
`.env` — 02 shares that file by default).

**Backend**

```bash
cd Backend
npm install
npm run dev            # http://localhost:3000
```

No local `.env` needed: `src/config/env.ts` loads
`../../01 - AI_Customer_Support/Backend/.env` when run from the `Backend`
folder. Create a local `Backend/.env` only to override. Check it:
http://localhost:3000/health → `{"status":"ok"}`

**Frontend** (second terminal)

```bash
cd Frontend
cp .env.example .env   # VITE_API_URL=http://localhost:3000
npm install
npm run dev            # http://localhost:5173
```

Then open http://localhost:5173.

Notes:

- 01 and 02 both use port 3000 — run one backend at a time, or use
  `PORT=3001 npm run dev` and set `VITE_API_URL=http://localhost:3001`
  in this frontend's `.env`.
- If startup fails with `NVIDIA_API_KEY is missing`, set it in assignment
  01's `Backend/.env` (this backend shares that file).
- 502 errors usually mean a model/API problem — check the backend log.

Saved evaluations (History) are stored in the browser. Question Bank and
Tips & Guides are built in.
