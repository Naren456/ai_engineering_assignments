
import type { Request, Response } from "express";
import { supportSchema } from "../validators/support.validator.js";
import { generateSupportReply } from "../chains/support.chain.js";

export async function createSupportReply(req: Request, res: Response) {
    try {
        // Validate request
        const result = supportSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Generate AI response
        const response = await generateSupportReply(result.data);

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Support error:", error);

        return res.status(502).json({
            error: "Unable to generate support response"
        });
    }
}
