# 01 - AI Customer Support

**SupportAI** — turn customer complaints into professional, policy-compliant
replies with AI. Pick a tone, generate a reply draft, and copy it.

**Live:**

- Frontend: https://supportai-frontend-beta.vercel.app
- Backend: https://supportai-backend.vercel.app
- Health check: https://supportai-backend.vercel.app/health

![SupportAI dashboard](docs/screenshots/supportai-desktop.png)

![SupportAI generated reply](docs/screenshots/supportai-generated.png)

## Setup

You need Node.js 20+ and an NVIDIA API key.

**Backend**

```bash
cd Backend
cp .env.example .env   # set NVIDIA_API_KEY (and NVIDIA_MODEL if needed)
npm install
npm run dev            # http://localhost:3000
```

Check it: http://localhost:3000/health → `{"status":"ok"}`

**Frontend** (second terminal)

```bash
cd Frontend
cp .env.example .env   # VITE_API_URL=http://localhost:3000
npm install
npm run dev            # http://localhost:5173
```

Then open http://localhost:5173.

Notes:

- If startup fails with `NVIDIA_API_KEY is missing`, set it in `Backend/.env`.
- Run the backend from the `Backend` folder.
- 502 errors ("Unable to generate...") usually mean a model/API problem — check the backend terminal log.
