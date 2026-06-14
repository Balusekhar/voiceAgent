import { Router, Request, Response, NextFunction } from "express";
import twilio from "twilio";
import { sendWhatsApp } from "../twilio.js";

export const whatsappRouter = Router();

// Constant auto-reply sent for every inbound WhatsApp message (demo).
const AUTO_REPLY = "Thanks for your message! This is an automated demo reply from voiceX. 🤖";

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
 * Twilio's "When a message comes in" webhook. Replies to every inbound
 * message with a constant message via TwiML.
 */
whatsappRouter.post("/incoming", (_req: Request, res: Response) => {
  const twiml = new twilio.twiml.MessagingResponse();
  twiml.message(AUTO_REPLY);

  res.type("text/xml").send(twiml.toString());
});
