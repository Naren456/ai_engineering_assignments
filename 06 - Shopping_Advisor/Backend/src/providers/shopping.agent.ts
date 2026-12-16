import { createAgent } from "langchain";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { TavilySearch } from "@langchain/tavily";
import { env } from "../config/env.js";
import {
    calculateCombinedPriceTool,
    checkStockTool,
    filterProductsTool,
    searchProductTool,
} from "../tools/shopping.tools.js";
import {
    SHOPPING_SYSTEM_PROMPT,
    buildShoppingPrompt,
} from "../prompts/shopping.prompt.js";
import type { ShoppingInput } from "../validators/shopping.schema.js";

type ShoppingAgent = ReturnType<typeof createAgent>;

let cachedAgent: ShoppingAgent | null = null;

function getAgent(): ShoppingAgent {
    if (cachedAgent) return cachedAgent;

    const model = new ChatGoogleGenerativeAI({
        model: env.geminiModel,
        apiKey: env.geminiApiKey,
        temperature: 0.3,
    });

    cachedAgent = createAgent({
        model,
        tools: [
            searchProductTool,
            filterProductsTool,
            checkStockTool,
            calculateCombinedPriceTool,
            // External research only (price comparisons). Registered only
            // when a Tavily key is configured, so internal store questions
            // and general questions still work without one.
            ...(env.tavilyApiKey
                ? [
                      new TavilySearch({
                          maxResults: 5,
                          searchDepth: "basic",
                          topic: "general",
                          includeAnswer: false,
                      }),
                  ]
                : []),
        ],
        systemPrompt: SHOPPING_SYSTEM_PROMPT,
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

export async function askShopping(input: ShoppingInput): Promise<string> {
    if (!env.geminiApiKey) {
        throw new Error("GEMINI_API_KEY is missing");
    }
    // TAVILY_API_KEY is optional: without it the agent simply has no web
    // search tool and answers from the internal catalogue / general knowledge.

    const agent = getAgent();
    const result = await agent.invoke({
        messages: [{ role: "user", content: buildShoppingPrompt(input) }],
    });

    const text = extractFinalText(result.messages as unknown[]);

    if (!text) {
        throw new Error("Agent returned an empty answer");
    }

    return text;
}
