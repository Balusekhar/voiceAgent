import { tool } from "ai";
import { z } from "zod";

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

/** All tools available to the assistant. */
export const tools = {
  currentDateTime,
};
