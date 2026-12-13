
import { z } from "zod";

export const supportSchema = z.object({

    customerName: z
        .string()
        .trim()
        .min(1, "Customer name is required"),

    complaint: z
        .string()
        .trim()
        .min(1, "Complaint cannot be empty"),

    tone: z
        .enum(["professional", "friendly", "apologetic"])
        .default("professional")

});

export type SupportInput = z.infer<typeof supportSchema>;
