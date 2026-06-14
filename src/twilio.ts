import twilio, { Twilio } from "twilio";
import { config } from "./config.js";
import type { SendSmsParams, SendWhatsAppParams, MessageResult } from "./types/messaging.js";

let client: Twilio | undefined;

// Construct the client lazily so the server can boot before credentials are
// configured; the Twilio SDK validates the account SID format eagerly.
function getClient(): Twilio {
  if (!client) {
    client = twilio(config.twilio.accountSid, config.twilio.authToken);
  }
  return client;
}

function toResult(message: {
  sid: string;
  status: string;
  to: string;
  from: string;
  body: string;
}): MessageResult {
  return {
    sid: message.sid,
    status: message.status,
    to: message.to,
    from: message.from,
    body: message.body,
  };
}

/**
 * Sends an SMS message via Twilio.
 * See https://www.twilio.com/docs/messaging/quickstart/node
 */
export async function sendSms({ to, body }: SendSmsParams): Promise<MessageResult> {
  const message = await getClient().messages.create({
    to,
    from: config.twilio.phoneNumber,
    body,
  });

  return toResult(message);
}

/**
 * Sends a WhatsApp message via Twilio. Both numbers are prefixed with the
 * `whatsapp:` channel scheme the Messaging API expects.
 * See https://www.twilio.com/docs/whatsapp/quickstart/node
 */
export async function sendWhatsApp({ to, body }: SendWhatsAppParams): Promise<MessageResult> {
  const message = await getClient().messages.create({
    to: `whatsapp:${to}`,
    from: `whatsapp:${config.twilio.whatsappNumber}`,
    body,
  });

  return toResult(message);
}
