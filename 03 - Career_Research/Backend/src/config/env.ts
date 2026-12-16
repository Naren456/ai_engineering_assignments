import dotenv from "dotenv";

// Same .env file as assignment 01 (run commands from this Backend folder).
// Add GEMINI_API_KEY and TAVILY_API_KEY there, or set them in deployment.
dotenv.config({
    path: "../../01 - AI_Customer_Support/Backend/.env",
});

export const env = {
    port: Number(process.env.PORT) || 3000,
    geminiApiKey:
        process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || undefined,
    geminiModel: process.env.GEMINI_MODEL || "gemini-2.5-flash",
    tavilyApiKey: process.env.TAVILY_API_KEY || undefined,
    frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
};
