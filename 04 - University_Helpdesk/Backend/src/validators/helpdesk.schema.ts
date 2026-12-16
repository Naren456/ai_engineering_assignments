import { z } from "zod";

export const helpdeskSchema = z.object({

    prompt: z
        .string()
        .trim()
        .min(1, "Prompt is required")

});

export type HelpdeskInput = z.infer<typeof helpdeskSchema>;
