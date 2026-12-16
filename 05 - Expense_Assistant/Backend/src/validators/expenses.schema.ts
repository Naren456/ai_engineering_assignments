import { z } from "zod";

export const expenseSchema = z.object({

    prompt: z
        .string()
        .trim()
        .min(1, "Prompt is required")

});

export type ExpenseInput = z.infer<typeof expenseSchema>;
