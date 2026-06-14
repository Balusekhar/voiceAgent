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
    phoneNumber: required("TWILIO_PHONE_NUMBER"),
    // WhatsApp sender in E.164. For the Twilio Sandbox this is +14155238886.
    whatsappNumber: required("TWILIO_WHATSAPP_NUMBER"),
  },
  openrouter: {
    apiKey: required("OPENROUTER_API_KEY"),
    // Default model slug passed to the OpenRouter provider. Override per-call as needed.
    model: process.env.OPENROUTER_MODEL ?? "openai/gpt-4o-mini",
  },
};
