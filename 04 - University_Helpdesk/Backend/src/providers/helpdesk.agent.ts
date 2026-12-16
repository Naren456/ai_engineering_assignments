import { createAgent } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { env } from "../config/env.js";
import { getUniversityInformationTool } from "../tools/helpdesk.tools.js";
import {
    HELPDESK_SYSTEM_PROMPT,
    buildHelpdeskPrompt,
} from "../prompts/helpdesk.prompt.js";
import type { HelpdeskInput } from "../validators/helpdesk.schema.js";

type HelpdeskAgent = ReturnType<typeof createAgent>;

let cachedAgent: HelpdeskAgent | null = null;

function getAgent(): HelpdeskAgent {
    if (cachedAgent) return cachedAgent;

    const model = new ChatGoogleGenerativeAI({
        model: env.geminiModel,
        apiKey: env.geminiApiKey,
        temperature: 0.3,
    });

    cachedAgent = createAgent({
        model,
        tools: [getUniversityInformationTool],
        systemPrompt: HELPDESK_SYSTEM_PROMPT,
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

export async function askHelpdesk(input: HelpdeskInput): Promise<string> {
    if (!env.geminiApiKey) {
        throw new Error("GEMINI_API_KEY is missing");
    }

    const agent = getAgent();
    const result = await agent.invoke({
        messages: [{ role: "user", content: buildHelpdeskPrompt(input) }],
    });

    const text = extractFinalText(result.messages as unknown[]);

    if (!text) {
        throw new Error("Agent returned an empty answer");
    }

    return text;
}
