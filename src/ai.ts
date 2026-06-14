import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText, stepCountIs, type LanguageModel } from "ai";
import { config } from "./config.js";
import { tools } from "./tools.js";

// System prompt that frames the assistant's persona for inbound message replies.
const SYSTEM_PROMPT = "You are a helpful assistant.";

let provider: ReturnType<typeof createOpenRouter> | undefined;

// Construct the provider lazily so the server can boot before OPENROUTER_API_KEY
// is configured, matching the lazy-client convention used for Twilio and Drizzle.
function getProvider(): ReturnType<typeof createOpenRouter> {
  if (!provider) {
    provider = createOpenRouter({ apiKey: config.openrouter.apiKey });
  }
  return provider;
}

/**
 * Returns a Vercel AI SDK language model backed by OpenRouter. Pass to the
 * SDK's `generateText` / `streamText` helpers from the `ai` package.
 *
 * @param model OpenRouter model slug (https://openrouter.ai/models).
 *   Defaults to `config.openrouter.model`.
 */
export function getModel(model: string = config.openrouter.model): LanguageModel {
  return getProvider()(model);
}

/**
 * Generates an assistant reply for an inbound message using the configured
 * OpenRouter model. The model is framed as a helpful assistant.
 *
 * @param message The inbound user message to respond to.
 * @returns The assistant's reply text.
 */
export async function generateReply(message: string): Promise<string> {
  const { text } = await generateText({
    model: getModel(),
    system: SYSTEM_PROMPT,
    prompt: message,
    tools,
    // Allow the model to call a tool and then use its result in a follow-up step.
    stopWhen: stepCountIs(5),
  });
  return text;
}
