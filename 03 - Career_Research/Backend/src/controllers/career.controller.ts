import type { Request, Response } from "express";
import { careerSchema } from "../validators/career.schema.js";
import { analyzeCareer } from "../providers/career.agent.js";

export async function createCareerAnalysis(req: Request, res: Response) {
    try {
        // Validate request
        const result = careerSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Research with the agent and return only its final text
        const response = await analyzeCareer(result.data);

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Career error:", error);

        return res.status(502).json({
            error: "Unable to generate career research. Search or the AI model may be unavailable or not configured (check GEMINI_API_KEY / TAVILY_API_KEY)."
        });
    }
}
