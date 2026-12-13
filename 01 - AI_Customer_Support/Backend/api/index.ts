import app from "../src/app.js";

// Vercel serverless entry point: the Express app handles every route
// (see rewrites in vercel.json). Local dev still uses src/server.ts.
export default app;
