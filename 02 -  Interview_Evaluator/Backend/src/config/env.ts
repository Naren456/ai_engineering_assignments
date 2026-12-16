import dotenv from "dotenv";

// Same .env file as assignment 01 (run commands from this Backend folder).
dotenv.config({
    path: "../../01 - AI_Customer_Support/Backend/.env",
});

export const env = {
    port: Number(process.env.PORT) || 3000,
    nvidiaApiKey: process.env.NVIDIA_API_KEY,
    nvidiaModel: process.env.NVIDIA_MODEL || "minimaxai/minimax-m3.1-flash",
    frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
};
