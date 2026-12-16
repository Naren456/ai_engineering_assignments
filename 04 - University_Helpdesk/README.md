# 04 - University Helpdesk

A university helpdesk agent that answers policy questions from internal
information only — through a custom lookup tool, never by guessing. No web
search is used; changing the starter data changes the answers.

**Live:**

- Frontend: https://university-helpdesk-frontend.vercel.app
- Backend: https://university-helpdesk-backend.vercel.app
- Health check: https://university-helpdesk-backend.vercel.app/health

## Endpoint

`POST /helpdesk/chat`

```bash
curl -X POST http://localhost:3000/helpdesk/chat \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"When are exams and fees due?"}'
# -> {"response":"..."}  (final answer text only)
```

Tool: `get_university_information(topic)` — looks up attendance,
examination, fees, library, assignments, and scholarship topics in
`Backend/src/data/university.ts`. Unknown topics return “not available”
instead of an invented policy. Actual tool calls are logged as
`[tool] get_university_information topic=...`.

Try: “Can I enter the library at 9 PM?”, “Is 70% attendance enough?”,
“What is the hostel Wi-Fi password?”

## Setup

You need Node.js 20+ and a Gemini API key. Add `GEMINI_API_KEY` to
assignment 01's `Backend/.env` (the shared file loaded by
`Backend/src/config/env.ts`), then:

```bash
cd Backend
npm install
npm run dev            # http://localhost:3000
```

Without the key the server still runs: validation returns 400 for missing
prompts, and valid prompts return a clear 502 disclosure.
