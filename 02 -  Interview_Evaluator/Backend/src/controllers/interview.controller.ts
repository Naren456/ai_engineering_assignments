import type { Request, Response } from "express";
import { interviewSchema, interviewFeedbackSchema } from "../validators/interview.schema.js";
import { buildInterviewMessages } from "../prompts/interview.prompt.js";
import { generateChatCompletion } from "../providers/nvidia.js";

// The prompt asks for JSON only, but models sometimes wrap it in prose or
// fences. Extract the first {...} block and validate it; null on any failure.
function tryParseFeedback(text: string) {
    try {
        const start = text.indexOf("{");
        const end = text.lastIndexOf("}");
        if (start === -1 || end < start) return null;

        const parsed = interviewFeedbackSchema.safeParse(
            JSON.parse(text.slice(start, end + 1))
        );
        return parsed.success ? parsed.data : null;
    } catch {
        return null;
    }
}

export async function evaluateInterview(req: Request, res: Response) {
    try {
        // Validate request
        const result = interviewSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Generate AI response. Retry once: model JSON formatting is flaky.
        let feedback = tryParseFeedback(
            await generateChatCompletion(buildInterviewMessages(result.data))
        );

        if (!feedback) {
            feedback = tryParseFeedback(
                await generateChatCompletion(buildInterviewMessages(result.data))
            );
        }

        if (!feedback) {
            throw new Error("Model did not return valid feedback JSON");
        }

        return res.status(200).json({
            response: feedback
        });

    } catch (error) {
        console.error("Interview error:", error);

        return res.status(502).json({
            error: "Unable to generate interview evaluation"
        });
    }
}
