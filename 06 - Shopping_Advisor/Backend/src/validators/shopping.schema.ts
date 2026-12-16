import { z } from "zod";

export const shoppingSchema = z.object({

    prompt: z
        .string()
        .trim()
        .min(1, "Prompt is required")

});

export type ShoppingInput = z.infer<typeof shoppingSchema>;
