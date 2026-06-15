import { tool } from "ai";
import { z } from "zod";
import {
  saveTask,
  getTaskWithUser,
  getLatestPendingTask,
} from "./db/tasks.js";
import {
  saveCall,
  getPendingCallForTask,
  getLatestCallForSession,
} from "./db/calls.js";
import { createOutboundCall } from "./vapi.js";

/**
 * Returns the current date and time. The model can call this when it needs to
 * know "now" — something an LLM cannot determine on its own.
 *
 * An optional IANA timezone (e.g. "America/New_York", "Asia/Kolkata") can be
 * passed; it defaults to the server's timezone.
 */
export const currentDateTime = tool({
  description:
    "Get the current date and time. Use this whenever the user asks about the current date, time, day, or anything that depends on 'now'.",
  inputSchema: z.object({
    timezone: z
      .string()
      .optional()
      .describe(
        'Optional IANA timezone name, e.g. "America/New_York" or "Asia/Kolkata". Defaults to the server timezone.'
      ),
  }),
  execute: async ({ timezone }) => {
    const now = new Date();
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        dateStyle: "full",
        timeStyle: "long",
      }).format(now);

      return {
        iso: now.toISOString(),
        timezone:
          timezone ?? Intl.DateTimeFormat().resolvedOptions().timeZone,
        formatted,
      };
    } catch {
      // Invalid timezone — fall back to UTC rather than throwing.
      return {
        iso: now.toISOString(),
        timezone: "UTC",
        formatted: now.toUTCString(),
        note: `Unknown timezone "${timezone}", returned UTC instead.`,
      };
    }
  },
});

/**
 * Normalizes a US phone number to E.164 (`+1XXXXXXXXXX`). Accepts common
 * formats (spaces, dashes, parens, a leading "1" or "+1"). Returns `null` when
 * the input can't be a valid 10-digit US number, so the caller can re-ask.
 */
function toUsE164(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return `+1${digits}`;
  if (digits.length === 11 && digits.startsWith("1")) return `+${digits}`;
  return null;
}

/**
 * Builds the tools available to the agent for a single request, closing over
 * the request context (e.g. the current session) that tools can't receive as
 * call arguments.
 */
export function buildTools(ctx: { sessionId: number }) {
  /**
   * Records a phone call the agent should make on the user's behalf. The agent
   * collects the goal and (for a specific person) their name + number first,
   * then calls this to persist the task as "pending".
   */
  const addTask = tool({
    description:
      "Record a phone call the agent should make on the user's behalf. Call this ONLY when you have ALL THREE: a concrete goal (the purpose of the call), the target person's/business's name, and their phone number. If any is missing, ask the user instead — do not call this with placeholder or guessed values. Calling this again in the same conversation updates the existing task rather than creating a new one.",
    inputSchema: z.object({
      goal: z
        .string()
        .describe(
          "The concrete objective of the call — what to find out or get done, e.g. 'find out when Vamsi is coming to the party' or 'book a table for 2 at 7pm'. NOT a vague phrase like 'call my friend'."
        ),
      target: z.string().describe("Name of the person or business to call."),
      number: z
        .string()
        .describe("The target's US phone number, any format; it will be normalized to E.164 (+1...)."),
    }),
    execute: async ({ goal, target, number }) => {
      const e164 = toUsE164(number);
      if (!e164) {
        return {
          saved: false,
          reason: "invalid_number",
          message: "That doesn't look like a valid US phone number.",
        };
      }
      const task = await saveTask({
        sessionId: ctx.sessionId,
        goal,
        target,
        number: e164,
      });
      return {
        saved: true,
        taskId: task.id,
        goal: task.goal,
        target: task.target,
        number: task.number,
        status: task.status,
      };
    },
  });

  /**
   * Places the actual outbound phone call for a recorded task via Vapi. This
   * dials a real person, so the agent must confirm with the user first and only
   * call this once they've said to go ahead.
   */
  const placeCall = tool({
    description:
      "Place the actual outbound phone call for a task that was already recorded with addTask. This DIALS A REAL PHONE, so only call it AFTER the user has explicitly confirmed they want the call made now. If no taskId is given, the most recent pending task in this conversation is used. Do not call this to merely record or change details — use addTask for that.",
    inputSchema: z.object({
      taskId: z
        .number()
        .optional()
        .describe(
          "The id returned by addTask. Omit to use the most recent pending task in this conversation."
        ),
    }),
    execute: async ({ taskId }) => {
      // Resolve the task: explicit id, else the latest pending task.
      const resolvedId = taskId ?? (await getLatestPendingTask(ctx.sessionId))?.id;
      if (!resolvedId) {
        return {
          placed: false,
          reason: "no_task",
          message: "There's no recorded call to place yet. Record it with addTask first.",
        };
      }

      const task = await getTaskWithUser(resolvedId);
      if (!task || task.sessionId !== ctx.sessionId) {
        return { placed: false, reason: "not_found", message: "Couldn't find that task." };
      }
      if (!task.number || !task.target) {
        return {
          placed: false,
          reason: "incomplete",
          message: "That task is missing the target's name or number.",
        };
      }

      // Guard against double-dialing the same task while a call is in flight.
      const inFlight = await getPendingCallForTask(task.id);
      if (inFlight) {
        return {
          placed: false,
          reason: "already_in_progress",
          callId: inFlight.vapiCallId,
          message: "A call for this task is already in progress.",
        };
      }

      const userName = task.session.user.name ?? "my client";
      const call = await createOutboundCall({
        number: task.number,
        targetName: task.target,
        userName,
        goal: task.goal,
      });
      await saveCall({ taskId: task.id, vapiCallId: call.id });

      return {
        placed: true,
        callId: call.id,
        status: call.status ?? "queued",
        target: task.target,
        number: task.number,
      };
    },
  });

  /**
   * Reports the status (and summary, once available) of the most recent call in
   * this conversation, so the agent can answer "did the call go through?".
   */
  const getCallStatus = tool({
    description:
      "Check the status of the most recent phone call placed in this conversation. Use it when the user asks whether a call went through, what happened, or what the outcome was.",
    inputSchema: z.object({}),
    execute: async () => {
      const call = await getLatestCallForSession(ctx.sessionId);
      if (!call) {
        return { found: false, message: "No call has been placed yet." };
      }
      return {
        found: true,
        callId: call.vapiCallId,
        status: call.status,
        summary: call.summary ?? null,
        recordingUrl: call.recordingUrl ?? null,
      };
    },
  });

  return { currentDateTime, addTask, placeCall, getCallStatus };
}
