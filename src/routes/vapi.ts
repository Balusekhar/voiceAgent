import { Router, Request, Response, NextFunction } from "express";
import { config } from "../config.js";
import { updateCallByVapiId, getCallByVapiId } from "../db/calls.js";
import { updateTaskStatus } from "../db/tasks.js";
import { createMessage } from "../db/messages.js";
import { sendWhatsApp } from "../twilio.js";
import type { VapiWebhookBody, VapiArtifact } from "../types/vapi.js";

export const vapiRouter = Router();

// Vapi endedReasons that mean the call didn't complete successfully. Anything
// else (normal hangups, assistant/customer ended, voicemail) counts as done.
const FAILURE_REASON = /error|failed|no-answer|did-not-answer|busy|rejected|forwarded/i;

/** Picks the best available recording URL from a Vapi artifact. */
function recordingUrlFrom(artifact?: VapiArtifact): string | null {
  return (
    artifact?.recordingUrl ??
    artifact?.recording?.recordingUrl ??
    artifact?.stereoRecordingUrl ??
    null
  );
}

/**
 * POST /webhook/vapi
 * Vapi server webhook. We act on two message types:
 *   - status-update: logged for visibility (our call enum has no in-progress state).
 *   - end-of-call-report: persist the outcome (status, recordingUrl, summary),
 *     mark the task done/failed, and relay the summary to the user on WhatsApp.
 * Always returns 200 quickly so Vapi doesn't retry.
 */
vapiRouter.post("/", async (req: Request, res: Response, next: NextFunction) => {
  // Optional shared-secret check.
  if (config.vapi.webhookSecret) {
    const provided = req.header("x-vapi-secret");
    if (provided !== config.vapi.webhookSecret) {
      return res.status(401).json({ error: "Invalid webhook secret" });
    }
  }

  const message = (req.body as VapiWebhookBody)?.message;
  if (!message) return res.status(200).json({ received: true });

  // Acknowledge immediately; do the work without blocking the response so Vapi
  // never times out and retries.
  res.status(200).json({ received: true });

  try {
    if (message.type === "status-update") {
      console.log(`Vapi call ${message.call?.id}: ${message.status}`);
      return;
    }

    if (message.type !== "end-of-call-report") return;

    const vapiCallId = message.call?.id;
    if (!vapiCallId) return;

    const failed = FAILURE_REASON.test(message.endedReason ?? "");
    const summary =
      message.analysis?.summary?.trim() ||
      message.artifact?.transcript?.trim() ||
      null;
    const recordingUrl = recordingUrlFrom(message.artifact);

    await updateCallByVapiId(vapiCallId, {
      status: failed ? "failed" : "completed",
      recordingUrl,
      summary,
    });

    // Resolve task → session → user to mark the task done and relay the result.
    const call = await getCallByVapiId(vapiCallId);
    const task = call?.task;
    if (!task) return;

    await updateTaskStatus(task.id, failed ? "failed" : "done");

    const user = task.session?.user;
    if (!user?.phone) return;

    const body = failed
      ? `I tried calling ${task.target ?? "them"} but couldn't get through (${message.endedReason ?? "no answer"}). Want me to try again?`
      : `Done — I called ${task.target ?? "them"}. Here's what happened:\n\n${summary ?? "The call completed, but I couldn't capture a summary."}`;

    await createMessage({ sessionId: task.sessionId, direction: "outbound", body });
    await sendWhatsApp({ to: user.phone, body });
  } catch (err) {
    // Response already sent; surface in logs (central handler can't run here).
    console.error("Vapi webhook handling failed:", err);
    if (!res.headersSent) next(err);
  }
});
