import { generateChatCompletion } from "../config/nvidia.js";
import { buildSupportMessages } from "../prompts/support.prompt.js";
import { COMPANY_POLICIES } from "../constants/policies.js";
import type { SupportInput } from "../validators/support.validator.js";

export async function generateSupportReply(input: SupportInput) {
    const messages = buildSupportMessages({
        ...input,
        policies: COMPANY_POLICIES,
    });

    return generateChatCompletion(messages);
}
