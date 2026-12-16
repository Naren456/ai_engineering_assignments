import { z } from "zod";

export const interviewSchema = z.object({

    topic: z
        .string()
        .trim()
        .max(60)
        .default("General"),

    difficulty: z
        .enum(["Beginner", "Intermediate", "Advanced"])
        .default("Beginner"),

    question: z
        .string()
        .trim()
        .min(1, "Question is required"),

    answer: z
        .string()
        .trim()
        .min(1, "Answer is required"),

    referenceAnswer: z
        .string()
        .trim()
        .max(10000)
        .optional()

});

export type InterviewInput = z.infer<typeof interviewSchema>;

// Shape the AI must return; the controller validates the model reply
// against this before sending it to the frontend.
export const interviewFeedbackSchema = z.object({

    score: z.number().min(0).max(10),

    verdict: z.enum(["Correct", "Partially Correct", "Incorrect"]),

    strengths: z.array(z.string()).default([]),

    missingConcepts: z.array(z.string()).default([]),

    improvedAnswer: z.string().default(""),

    followUpQuestion: z.string().default("")

});

export type InterviewFeedback = z.infer<typeof interviewFeedbackSchema>;
