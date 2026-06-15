import "dotenv/config";

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const config = {
  port: process.env.PORT ?? 3000,
  // Neon Postgres connection string (postgresql://...). Used by Drizzle.
  databaseUrl: required("DATABASE_URL"),
  twilio: {
    accountSid: required("TWILIO_ACCOUNT_SID"),
    authToken: required("TWILIO_AUTH_TOKEN"),
    // WhatsApp sender in E.164. For the Twilio Sandbox this is +14155238886.
    whatsappNumber: required("TWILIO_WHATSAPP_NUMBER"),
  },
  openrouter: {
    apiKey: required("OPENROUTER_API_KEY"),
    // Default model slug passed to the OpenRouter provider. Override per-call as needed.
    model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini",
  },
  vapi: {
    apiKey: required("VAPI_API_KEY"),
    // The persistent assistant created by `npm run vapi:setup`. Fill this in
    // after running that script (it prints the id).
    assistantId: required("VAPI_ASSISTANT_ID"),
    // The Vapi phone number (id, not the E.164 string) outbound calls dial from.
    phoneNumberId: required("VAPI_PHONE_NUMBER_ID"),
    // Optional shared secret. When set, the webhook rejects requests whose
    // `x-vapi-secret` header doesn't match. Also sent on the assistant's server config.
    webhookSecret: process.env.VAPI_WEBHOOK_SECRET,
  },
};
