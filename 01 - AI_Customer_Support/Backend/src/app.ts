import express from "express";
import supportRoutes  from "./routes/support.routes.js"

const app = express();

// CORS for the Vite dev frontend (no extra dependency needed).
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN ?? "http://localhost:5173";

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", FRONTEND_ORIGIN);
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

export default app;