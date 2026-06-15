import { VapiClient } from "@vapi-ai/server-sdk";
import { config } from "./config.js";
import type { CreateOutboundCallParams } from "./types/vapi.js";

let client: VapiClient | undefined;

// Construct the client lazily so the server can boot before VAPI_API_KEY is
// configured, matching the lazy-client convention used for Twilio and Drizzle.
function getVapiClient(): VapiClient {
  if (!client) {
    client = new VapiClient({ token: config.vapi.apiKey });
  }
  return client;
}

/**
 * Places an outbound phone call with the persistent Vapi assistant. The target's
 * name, the user's name, and the goal are injected into the assistant's
 * templated prompt/firstMessage via `assistantOverrides.variableValues` (the
 * `{{targetName}}`, `{{userName}}`, `{{goal}}` placeholders).
 *
 * @returns The Vapi call's id and status.
 */
export async function createOutboundCall(
  params: CreateOutboundCallParams
): Promise<{ id: string; status?: string }> {
  const { number, targetName, userName, goal } = params;

  const response = await getVapiClient().calls.create({
    assistantId: config.vapi.assistantId,
    phoneNumberId: config.vapi.phoneNumberId,
    customer: { number, name: targetName },
    assistantOverrides: {
      variableValues: { userName, targetName, goal },
    },
  });

  // A single `customer` returns a single Call; `customers[]` returns a batch.
  // Narrow the union — we only ever place one call here.
  const call = "results" in response ? response.results[0] : response;
  if (!call?.id) {
    throw new Error("Vapi did not return a call id");
  }
  return { id: call.id, status: call.status };
}
