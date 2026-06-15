import { Router, Request, Response, NextFunction } from "express";
import twilio from "twilio";
import { sendWhatsApp } from "../twilio.js";
import { generateReply } from "../ai.js";
import { findOrCreateUser } from "../db/users.js";
import { getOrCreateSession } from "../db/sessions.js";
import { createMessage } from "../db/messages.js";

export const whatsappRouter = Router();

// Strips Twilio's "whatsapp:" channel prefix to get a bare E.164 number.
function parseFrom(raw: unknown): string {
  return typeof raw === "string" ? raw.replace(/^whatsapp:/, "").trim() : "";
}

// Empty TwiML — acknowledges the webhook with 200 without sending a TwiML reply
// (we reply out-of-band via the REST API in `sendWhatsApp`).
function ackTwiml(res: Response): void {
  res.type("text/xml").send(new twilio.twiml.MessagingResponse().toString());
}

// Reply used when the AI model is unavailable, so the webhook still returns
// valid TwiML to Twilio instead of an error.
const FALLBACK_REPLY = "Sorry, I'm having trouble responding right now. Please try again shortly.";

// E.164 format: + followed by up to 15 digits. Pass the bare number here;
// the `whatsapp:` channel prefix is added in the service layer.
const E164 = /^\+[1-9]\d{1,14}$/;

/**
 * POST /api/whatsapp
 * Body: { "to": "+19452684591", "body": "Hello there" }
 */
whatsappRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { to, body } = req.body ?? {};

    if (typeof to !== "string" || !E164.test(to)) {
      return res.status(400).json({
        error: "`to` is required and must be a phone number in E.164 format, e.g. +19452684591",
      });
    }

    if (typeof body !== "string" || body.trim().length === 0) {
      return res.status(400).json({ error: "`body` is required and must be a non-empty string" });
    }

    const result = await sendWhatsApp({ to, body });
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/whatsapp/incoming
 * Twilio's "When a message comes in" webhook.
 *
 * Workflow:
 *   1. parse `From` + `Body` from the webhook
 *   2. findOrCreateUser(from)            — upsert the customer by phone
 *   3. getOrCreateSession(user.id)       — reuse the open session or open a new one
 *   4. persist the inbound (user) message
 *   5. run the agent (LLM + tools)
 *   6. persist the outbound (assistant) message and send it via the REST API
 */
whatsappRouter.post("/incoming", async (req: Request, res: Response) => {
  // 1. Parse the webhook.
  const from = parseFrom(req.body?.From);
  const body = typeof req.body?.Body === "string" ? req.body.Body.trim() : "";
  const twilioSid = typeof req.body?.MessageSid === "string" ? req.body.MessageSid : undefined;

  // Nothing actionable — ack so Twilio doesn't retry.
  if (!from || !body) return ackTwiml(res);

  try {
    // 2 + 3. User and session.
    const user = await findOrCreateUser(from);
    const session = await getOrCreateSession(user.id);

    // 4. Persist the inbound message.
    await createMessage({ sessionId: session.id, direction: "inbound", body, twilioSid });

    // 5. Run the agent over the session's conversation history.
    const reply = await generateReply({ sessionId: session.id });

    // 6. Persist and send the outbound reply.
    await createMessage({ sessionId: session.id, direction: "outbound", body: reply });
    await sendWhatsApp({ to: from, body: reply });
  } catch (err) {
    console.error("WhatsApp inbound handling failed:", err);
    // Best-effort fallback so the user isn't left hanging.
    try {
      await sendWhatsApp({ to: from, body: FALLBACK_REPLY });
    } catch (sendErr) {
      console.error("Fallback send failed:", sendErr);
    }
  }

  // Always ack Twilio with 200; the reply was sent out-of-band above.
  return ackTwiml(res);
});
