import { z } from "zod";

export const careerSchema = z.object({

    targetRole: z
        .string()
        .trim()
        .min(1, "Target role is required"),

    // Empty array = beginner. A non-array or non-string items fail validation.
    currentSkills: z
        .array(z.string().trim().min(1))
        .default([]),

    experienceLevel: z
        .string()
        .trim()
        .min(1)
        .default("Fresher"),

    location: z
        .string()
        .trim()
        .min(1)
        .default("India"),

    // Bonus: adapt the roadmap length when provided.
    weeksAvailable: z
        .number()
        .int()
        .min(1)
        .max(52)
        .optional()

});

export type CareerInput = z.infer<typeof careerSchema>;
