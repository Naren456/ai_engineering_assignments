# 05 - Expense Assistant

A smart expense assistant for one simulated month. All totals are calculated
in JavaScript by custom tools — the AI never does arithmetic or invents
amounts.

**Live:**

- Frontend: https://expense-assistant-frontend-theta.vercel.app
- Backend: https://expense-assistant-backend.vercel.app
- Health check: https://expense-assistant-backend.vercel.app/health

## Endpoint

`POST /expenses/chat`

```bash
curl -X POST http://localhost:3000/expenses/chat \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Where am I spending the most and how much budget is left?"}'
# -> {"response":"..."}  (final answer text only)
```

Tools: `get_total_expenses`, `get_category_expenses(category)`,
`get_expense_breakdown`, `get_budget_status(proposedAmount?)`, plus bonus
`add_expense(category, amount, authorized)` — requires explicit user
authorization in application logic; changes are in-memory and reset on
restart. Expected totals: Food 2,200 · Travel 1,800 · Shopping 5,500 ·
Entertainment 2,200 · Utilities 1,800 · Total 13,500 of 20,000 budget
(6,500 remaining), all INR. Tool executions are logged as `[tool] ...`.

## Setup

You need Node.js 20+ and a Gemini API key. Add `GEMINI_API_KEY` to
assignment 01's `Backend/.env` (the shared file loaded by
`Backend/src/config/env.ts`), then:

```bash
cd Backend
npm install
npm run dev            # http://localhost:3000
```

Without the key, validation still returns 400 for missing prompts and valid
prompts return a clear 502 disclosure.
