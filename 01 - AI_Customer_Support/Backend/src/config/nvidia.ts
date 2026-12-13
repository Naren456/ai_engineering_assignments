import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.NVIDIA_API_KEY;

if (!apiKey) {
    throw new Error("NVIDIA_API_KEY is missing");
}

const model = process.env.NVIDIA_MODEL || "minimaxai/minimax-m3.1-flash";
const NVIDIA_CHAT_COMPLETIONS_URL =
    "https://integrate.api.nvidia.com/v1/chat/completions";
const REQUEST_TIMEOUT_MS = 60_000;

export interface ChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

/**
 * Calls NVIDIA NIM (OpenAI-compatible chat completions) and returns the
 * assistant's reply text. Throws on HTTP errors, timeouts, or empty replies;
 * the support controller maps those failures to HTTP 502.
 */
export async function generateChatCompletion(messages: ChatMessage[]): Promise<string> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
        const response = await fetch(NVIDIA_CHAT_COMPLETIONS_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${apiKey}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model,
                messages,
                temperature: 0.3,
                // Headroom for models that reason before answering.
                max_tokens: 2048,
                stream: false,
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            const errorBody = await response.text().catch(() => "");
            throw new Error(
                `NVIDIA API error ${response.status}: ${errorBody.slice(0, 300)}`
            );
        }

        const data = (await response.json()) as {
            choices?: Array<{ message?: { content?: unknown } }>;
        };
        const content = data?.choices?.[0]?.message?.content;

        if (typeof content !== "string" || content.trim() === "") {
            throw new Error("NVIDIA API returned an empty response");
        }

        return content.trim();
    } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
            throw new Error("NVIDIA API request timed out");
        }
        throw error;
    } finally {
        clearTimeout(timeout);
    }
}
