import type { Request, Response } from "express";
import { helpdeskSchema } from "../validators/helpdesk.schema.js";
import { askHelpdesk } from "../providers/helpdesk.agent.js";

export async function createHelpdeskReply(req: Request, res: Response) {
    try {
        // Validate request
        const result = helpdeskSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Ask the agent (it decides which tools to call)
        const response = await askHelpdesk(result.data);

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Helpdesk error:", error);

        return res.status(502).json({
            error: "Unable to generate helpdesk answer. The AI model may be unavailable or not configured (check GEMINI_API_KEY)."
        });
    }
}
