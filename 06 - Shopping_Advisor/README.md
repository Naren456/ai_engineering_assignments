# 06 - Shopping Advisor

A shopping advisor agent combining an internal store catalogue with web
research on request. Store facts (price, stock, specs) come only from the
custom tools; Tavily search is used only for explicit external comparisons,
with actual source URLs and model uncertainty disclosed.

**Live:**

- Frontend: https://shopping-advisor-frontend.vercel.app
- Backend: https://shopping-advisor-backend.vercel.app
- Health check: https://shopping-advisor-backend.vercel.app/health

## Endpoint

`POST /shopping/chat`

```bash
curl -X POST http://localhost:3000/shopping/chat \
  -H 'Content-Type: application/json' \
  -d '{"prompt":"Recommend an available 16GB laptop within INR 60000"}'
# -> {"response":"..."}  (final answer text only)
```

Tools: `search_product(productName)`, `filter_products(category, maxPrice?, minRamGB?)`,
`check_stock(productName)`, bonus `calculate_combined_price(productNames, budget?)`,
plus Tavily web search. Out-of-stock items (e.g. Dell Inspiron) are never
recommended as purchasable. Tool executions are logged as `[tool] ...`.

## Setup

You need Node.js 20+, a Gemini API key and a Tavily API key. Add both to
assignment 01's `Backend/.env` (the shared file loaded by
`Backend/src/config/env.ts`), then:

```bash
cd Backend
npm install
npm run dev            # http://localhost:3000
```

Without the keys, validation still returns 400 for missing prompts and
valid prompts return a clear 502 disclosure.
