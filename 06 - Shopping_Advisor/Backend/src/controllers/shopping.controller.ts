import type { Request, Response } from "express";
import { shoppingSchema } from "../validators/shopping.schema.js";
import { askShopping } from "../providers/shopping.agent.js";

export async function createShoppingReply(req: Request, res: Response) {
    try {
        // Validate request
        const result = shoppingSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Ask the agent (it decides which tools to call)
        const response = await askShopping(result.data);

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Shopping error:", error);

        return res.status(502).json({
            error: "Unable to generate shopping answer. The AI model or web search may be unavailable or not configured (check GEMINI_API_KEY / TAVILY_API_KEY)."
        });
    }
}
