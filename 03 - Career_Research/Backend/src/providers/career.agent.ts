import { createAgent } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { TavilySearch } from "@langchain/tavily";
import { env } from "../config/env.js";
import {
    CAREER_SYSTEM_PROMPT,
    buildCareerPrompt,
} from "../prompts/career.prompt.js";
import type { CareerInput } from "../validators/career.schema.js";

type CareerAgent = ReturnType<typeof createAgent>;

let cachedAgent: CareerAgent | null = null;

function getAgent(): CareerAgent {
    if (cachedAgent) return cachedAgent;

    const model = new ChatGoogleGenerativeAI({
        model: env.geminiModel,
        apiKey: env.geminiApiKey,
        temperature: 0.3,
    });

    // Reads TAVILY_API_KEY from the environment (loaded in config/env.ts).
    const search = new TavilySearch({
        maxResults: 5,
        searchDepth: "basic",
        topic: "general",
        includeAnswer: false,
    });

    cachedAgent = createAgent({
        model,
        tools: [search],
        systemPrompt: CAREER_SYSTEM_PROMPT,
    });

    return cachedAgent;
}

function extractFinalText(messages: unknown[]): string {
    for (let i = messages.length - 1; i >= 0; i--) {
        const content = (messages[i] as { content?: unknown })?.content;

        if (typeof content === "string" && content.trim()) {
            return content.trim();
        }

        if (Array.isArray(content)) {
            const text = content
                .filter(
                    (block) =>
                        typeof block === "object" &&
                        block !== null &&
                        (block as { type?: unknown }).type === "text"
                )
                .map((block) => String((block as { text?: unknown }).text ?? ""))
                .join("");

            if (text.trim()) return text.trim();
        }
    }

    return "";
}

export async function analyzeCareer(input: CareerInput): Promise<string> {
    if (!env.geminiApiKey) {
        throw new Error("GEMINI_API_KEY is missing");
    }
    if (!env.tavilyApiKey) {
        throw new Error("TAVILY_API_KEY is missing");
    }

    const agent = getAgent();
    const result = await agent.invoke({
        messages: [{ role: "user", content: buildCareerPrompt(input) }],
    });

    const text = extractFinalText(result.messages as unknown[]);

    if (!text) {
        throw new Error("Agent returned an empty answer");
    }

    return text;
}
