import express, { Request, Response, NextFunction } from "express";
import { config } from "./config.js";
import { whatsappRouter } from "./routes/whatsapp.js";
import { vapiRouter } from "./routes/vapi.js";

const app = express();

app.use(express.json());
// Twilio posts webhooks as application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false }));

app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Hello from Express + TypeScript!" });
});

app.get("/health", (_req: Request, res: Response) => {
  res.json({ status: "ok", uptime: process.uptime() });
});

app.use("/api/whatsapp", whatsappRouter);
app.use("/webhook/vapi", vapiRouter);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "Not Found" });
});

// Error handler
app.use((err: Error & { status?: number; code?: number }, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  // Twilio REST errors carry a numeric `status` and `code`
  const status = typeof err.status === "number" ? err.status : 500;
  res.status(status).json({
    error: err.message || "Internal Server Error",
    ...(err.code ? { code: err.code } : {}),
  });
});

app.listen(config.port, () => {
  console.log(`Server running at http://localhost:${config.port}`);
});
