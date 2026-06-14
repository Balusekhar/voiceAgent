import { Router, Request, Response, NextFunction } from "express";
import twilio from "twilio";
import { sendWhatsApp } from "../twilio.js";
import { generateReply } from "../ai.js";

export const whatsappRouter = Router();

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
 * Twilio's "When a message comes in" webhook. Generates a reply to the inbound
 * message with the AI model and returns it via TwiML.
 */
whatsappRouter.post("/incoming", async (req: Request, res: Response) => {
  // Twilio posts the inbound message text in the `Body` field.
  const incoming = typeof req.body?.Body === "string" ? req.body.Body.trim() : "";

  let reply: string;
  try {
    reply = incoming ? await generateReply(incoming) : FALLBACK_REPLY;
  } catch (err) {
    // Don't surface a 500 to Twilio — reply gracefully so the user sees something.
    console.error("AI reply failed:", err);
    reply = FALLBACK_REPLY;
  }

  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(reply);

  res.type("text/xml").send(twiml.toString());
});
