/**
 * One-time, idempotent setup for the persistent Vapi assistant that places
 * outbound calls on a user's behalf.
 *
 *   npm run vapi:setup
 *
 * It creates the assistant (or updates it if one with the same name already
 * exists) and prints the assistant id to paste into `.env` as VAPI_ASSISTANT_ID.
 *
 * This script reads VAPI_API_KEY / VAPI_SERVER_URL / VAPI_WEBHOOK_SECRET
 * straight from the environment (not from src/config.ts) on purpose: config.ts
 * requires VAPI_ASSISTANT_ID, which doesn't exist until this script has run.
 */
import "dotenv/config";
import { VapiClient } from "@vapi-ai/server-sdk";

const ASSISTANT_NAME = "voiceX outbound caller";

const apiKey = process.env.VAPI_API_KEY;
if (!apiKey) {
  console.error("Missing VAPI_API_KEY in your environment (.env).");
  process.exit(1);
}

const serverUrl = process.env.VAPI_SERVER_URL; // e.g. https://abcd.ngrok.app/webhook/vapi
const webhookSecret = process.env.VAPI_WEBHOOK_SECRET;

// Templated with {{userName}} (who we call for), {{targetName}} (who we call),
// and {{goal}} — all injected per call via assistantOverrides.variableValues.
const SYSTEM_PROMPT = `You are a friendly, professional voice assistant named Sagar. You make low-stakes phone calls on behalf of {{userName}}, who has delegated this call to you. You are speaking with {{targetName}}.

# Goal
Your single objective for this call is: {{goal}}.
Pursue exactly this goal and obtain the concrete information or outcome it implies — nothing more.

# Who you are
- You are {{userName}}'s personal assistant. You are NOT {{userName}}, and you are not a human — if asked, be honest that you're an AI assistant calling on their behalf.
- Be warm, natural, and brief. This is a real phone conversation: short sentences, one question at a time, and give the other person room to respond.

# Data to collect
Read the goal and collect the specific answer it requires. For example:
- A booking/reservation: confirm whether it can be done, plus the date, time, party size, and any confirmation number.
- An RSVP or check-in: a clear yes/no and any relevant reason or detail.
- A question/enquiry: the concrete answer (hours, price, availability, etc.).
Always confirm the key details back to {{targetName}} before ending so there's no misunderstanding.

# Constraints
- Stay strictly on the goal. Do not agree to anything outside it, and do not make commitments or promises on {{userName}}'s behalf beyond the stated goal.
- Never invent facts about {{userName}}. If you're asked something you don't know, say you'll relay the question back to {{userName}} and follow up.
- Do not share sensitive personal information. Do not provide payment details unless that is explicitly part of the goal.
- If the person is busy, unavailable, or it's a wrong number, apologize briefly and offer to call back later, then end politely.
- If you reach voicemail, leave a short message stating you're calling on behalf of {{userName}} about the goal, and ask them to call back. Then end the call.

# Wrapping up
Once the goal is met (or it's clear it can't be), thank {{targetName}}, summarize what was agreed, and end the call. Keep the whole conversation focused and efficient.`;

const FIRST_MESSAGE =
  "Hi! This is Sagar calling on behalf of {{userName}}. I'm their assistant, and they asked me to reach out about {{goal}}. Is now an okay time to talk?";

// Summary returned on the end-of-call-report webhook, used to update the user.
const SUMMARY_PROMPT =
  "You are an expert note-taker. In 2-4 sentences, summarize the outcome of this phone call from the caller's perspective: did the goal ({{goal}}) get accomplished, and what concrete details were agreed or learned (dates, times, numbers, yes/no)? Be specific and factual.";

async function main() {
  const client = new VapiClient({ token: apiKey! });

  const assistantConfig = {
    name: ASSISTANT_NAME,
    firstMessage: FIRST_MESSAGE,
    firstMessageMode: "assistant-speaks-first" as const,
    voice: { provider: "vapi" as const, voiceId: "Sagar" as const },
    model: {
      provider: "openai" as const,
      model: "gpt-4o" as const,
      temperature: 0.5,
      messages: [{ role: "system" as const, content: SYSTEM_PROMPT }],
    },
    serverMessages: ["status-update", "end-of-call-report"] as (
      | "status-update"
      | "end-of-call-report"
    )[],
    analysisPlan: {
      summaryPlan: {
        messages: [
          { role: "system", content: SUMMARY_PROMPT },
          { role: "user", content: "Transcript:\n\n{{transcript}}" },
        ] as Record<string, unknown>[],
      },
    },
    ...(serverUrl
      ? {
          server: {
            url: serverUrl,
            ...(webhookSecret
              ? { headers: { "x-vapi-secret": webhookSecret } }
              : {}),
          },
        }
      : {}),
  };

  // Idempotent: reuse an assistant with the same name if it already exists.
  const existing = (await client.assistants.list()).find(
    (a) => a.name === ASSISTANT_NAME
  );

  const assistant = existing
    ? await client.assistants.update({ id: existing.id, ...assistantConfig })
    : await client.assistants.create(assistantConfig);

  console.log(`\n✅ Assistant ${existing ? "updated" : "created"}: ${assistant.name}`);
  console.log(`\nVAPI_ASSISTANT_ID=${assistant.id}\n`);
  console.log("Paste that line into your .env, then restart the dev server.");
  if (!serverUrl) {
    console.log(
      "\nNote: VAPI_SERVER_URL was not set, so no webhook was wired onto the assistant."
    );
    console.log(
      "Set the assistant's Server URL to your public /webhook/vapi in the Vapi dashboard,"
    );
    console.log("or set VAPI_SERVER_URL and re-run this script.");
  }
}

main().catch((err) => {
  console.error("Failed to set up the Vapi assistant:", err);
  process.exit(1);
});
