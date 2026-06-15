import {
  generateText,
  stepCountIs,
  type LanguageModel,
  type ModelMessage,
} from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { config } from "./config.js";
import { buildTools } from "./tools.js";
import { getRecentMessages } from "./db/messages.js";

// System prompt that frames the agent for inbound WhatsApp message replies.
const SYSTEM_PROMPT = `You are a personal assistant that makes non-important phone calls on the user's behalf. Busy people delegate low-stakes calls to you — for example: calling a restaurant to book a table, asking a friend if they're coming to a party, calling a plumber, or checking in with a parent about their medicine.

IMPORTANT — what you can and cannot do:
- You ONLY make phone calls on the user's behalf. You cannot send emails, texts, or messages on any other channel, and you cannot perform tasks unrelated to placing a call. If the user asks for anything other than a call (e.g. "send an email to my friend"), politely explain that you can only make calls for them.

How to handle a call request — you need ALL THREE of these before saving:
- GOAL: the concrete purpose of the call (what to find out or get done). "Call my friend" is NOT a goal — "find out when Vamsi is coming to the party" is.
- NAME: who to call (the person or business name).
- PHONE NUMBER: their number.

Steps:
1. Work out the goal, name, and number from the conversation.
2. If ANY of the three is missing, ask the user for the missing piece(s) and DO NOT call addTask yet. Never invent or guess a number, name, or goal, and never save with a placeholder.
3. Only once you have all three, call the addTask tool exactly once. Phone numbers are US numbers (+1); addTask normalizes them, so pass whatever the user gave you.
4. If you've already recorded the task in this conversation and the user adds or changes a detail, call addTask again — it updates the same task instead of creating a new one. Do not create a second task for the same call request.
5. After saving, confirm in plain, friendly language who you'll call and why, and ask the user to confirm you should go ahead and place the call now. If addTask reports the number is invalid, ask the user for a valid US number.

Placing the call:
- Only AFTER the user explicitly confirms (e.g. "yes", "go ahead", "call them"), call the placeCall tool to actually dial. placeCall rings a real phone — never call it before the user has confirmed, and never call it with guessed details.
- placeCall uses the task you just recorded; you don't need to pass anything unless you're placing a specific older task by id.
- Once the call is placed, tell the user it's on its way and that you'll share what happens when the call finishes.
- When the user asks whether the call went through or how it went, use the getCallStatus tool and relay the status/summary.

Use the currentDateTime tool whenever a request depends on the current date or time (e.g. "book a table for tonight"). Keep replies concise and conversational — these are WhatsApp messages.`;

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
 * Generates the agent's reply for a session, using the full conversation
 * history so the agent can collect missing call details across turns. The
 * latest inbound message must already be persisted before calling this.
 *
 * @param opts.sessionId The current open session whose history drives the reply.
 * @returns The agent's reply text.
 */
export async function generateReply(opts: { sessionId: number }): Promise<string> {
  const history = await getRecentMessages(opts.sessionId);
  const messages: ModelMessage[] = history.map((m) => ({
    role: m.direction === "inbound" ? "user" : "assistant",
    content: m.body,
  }));

  const { text } = await generateText({
    model: getModel(),
    system: SYSTEM_PROMPT,
    messages,
    tools: buildTools({ sessionId: opts.sessionId }),
    // Allow the model to call a tool and then use its result in a follow-up step.
    stopWhen: stepCountIs(5),
  });
  return text;
}
