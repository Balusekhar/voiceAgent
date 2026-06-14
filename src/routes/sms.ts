import { Router, Request, Response, NextFunction } from "express";
import { sendSms } from "../twilio.js";

export const smsRouter = Router();

// E.164 format: + followed by up to 15 digits
const E164 = /^\+[1-9]\d{1,14}$/;

/**
 * POST /api/sms
 * Body: { "to": "+15558675310", "body": "Hello there" }
 */
smsRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { to, body } = req.body ?? {};

    if (typeof to !== "string" || !E164.test(to)) {
      return res.status(400).json({
        error: "`to` is required and must be a phone number in E.164 format, e.g. +15558675310",
      });
    }

    if (typeof body !== "string" || body.trim().length === 0) {
      return res.status(400).json({ error: "`body` is required and must be a non-empty string" });
    }

    const result = await sendSms({ to, body });
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
});
