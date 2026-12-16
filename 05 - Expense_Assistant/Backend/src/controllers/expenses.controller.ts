import type { Request, Response } from "express";
import { expenseSchema } from "../validators/expenses.schema.js";
import { askExpenses } from "../providers/expenses.agent.js";

export async function createExpenseReply(req: Request, res: Response) {
    try {
        // Validate request
        const result = expenseSchema.safeParse(req.body);

        if (!result.success) {
            return res.status(400).json({
                errors: result.error.issues
            });
        }

        // Ask the agent (it decides which tools to call)
        const response = await askExpenses(result.data);

        return res.status(200).json({
            response
        });

    } catch (error) {
        console.error("Expense error:", error);

        return res.status(502).json({
            error: "Unable to generate expense answer. The AI model may be unavailable or not configured (check GEMINI_API_KEY)."
        });
    }
}
