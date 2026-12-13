import express from "express";
import supportRoutes  from "./routes/support.routes.js"

const app = express();

// CORS for the Vite dev frontend + deployed Vercel frontends (no extra
// dependency needed). FRONTEND_ORIGIN pins the canonical production origin.
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:5173";

function isAllowedOrigin(origin: string | undefined): boolean {
  if (!origin) return true;
  return (
    origin === FRONTEND_ORIGIN ||
    origin === "http://localhost:5173" ||
    /^https:\/\/[^/]+\.vercel\.app$/.test(origin)
  );
}

app.use((req, res, next) => {
  const origin = req.headers.origin;
  res.setHeader(
    "Access-Control-Allow-Origin",
    isAllowedOrigin(origin) ? (origin ?? FRONTEND_ORIGIN) : FRONTEND_ORIGIN
  );
  res.setHeader("Vary", "Origin");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  return next();
});

app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

// Canonical mount per the frontend contract (POST /support/reply).
app.use("/support", supportRoutes);
// Legacy alias kept so existing /api/reply clients keep working.
app.use("/api", supportRoutes);

export default app;