/**
 * ═══════════════════════════════════════════════════════════════════
 *   Adee's Assistant — Backend Server
 *   backend/server.js
 *
 *   Architecture:
 *     Express (ES Modules) + OpenRouter SDK + Server-Sent Events (SSE)
 *
 *   Flow:
 *     Frontend → POST /api/chat → OpenRouter (Gemma 4 31B) → SSE stream → Frontend
 * ═══════════════════════════════════════════════════════════════════
 */

import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";
import { OpenRouter } from "@openrouter/sdk";
import { getSystemPrompt } from "./data/myInfo.js";

// ─── Read Config from .env ───────────────────────────────────────────────────
const API_KEY = process.env.OPENROUTER_API_KEY;
const MODEL = process.env.MODEL || "google/gemma-4-31b-it:free";
const PORT = process.env.PORT || 5000;
const PLACEHOLDERS = new Set(["your_openrouter_api_key_here"]);
const isKeyConfigured = Boolean(API_KEY && !PLACEHOLDERS.has(API_KEY));

// ─── Startup Check ───────────────────────────────────────────────────────────
console.log("\n🎓 AITM College Assistant — Backend Starting...");
console.log("─".repeat(50));

if (!isKeyConfigured) {
  console.warn(
    "⚠️  WARNING: OPENROUTER_API_KEY is missing or still the placeholder!"
  );
  console.warn("   👉  Edit backend/.env and paste your real API key.");
  console.warn("   👉  Get a free key at: https://openrouter.ai/keys\n");
} else {
  console.log("✅ API key loaded successfully.");
}

console.log(`🤖 Model   : ${MODEL}`);
console.log(`🔌 Port    : ${PORT}`);
console.log("─".repeat(50) + "\n");

// ─── Express App ─────────────────────────────────────────────────────────────
const app = express();
app.set("trust proxy", 1);

/**
 * CORS — allow the Vite frontend on port 5173 to call this server.
 * The API key is NEVER sent to the frontend; it stays here on the server.
 */
const ALLOWED_ORIGINS = new Set(
  [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    ...(process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(",") : []),
  ]
    .map((o) => o.trim().replace(/\/+$/, ""))
    .filter(Boolean)
);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        ALLOWED_ORIGINS.has(origin) ||
        origin.endsWith(".onrender.com")
      ) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"],
  })
);

/**
 * Parse JSON bodies up to 50 KB (protects against huge payloads).
 */
app.use(express.json({ limit: "50kb" }));

/**
 * Rate Limiting — max 20 requests per IP per minute.
 * Prevents API key abuse if the app is accidentally exposed.
 */
const chatLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute window
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests. Please wait a moment and try again." },
});

// ─── Health Check ─────────────────────────────────────────────────────────────
/**
 * GET /api/health
 * Quick check to see if the backend is running and the key is configured.
 */
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    model: MODEL,
    apiKeySet: isKeyConfigured,
  });
});

// ─── Chat Route ───────────────────────────────────────────────────────────────
/**
 * POST /api/chat
 *
 * Request body (JSON):
 *   messages  — Array of { role: "user"|"assistant", content: string }
 *   language  — "English" | "Hindi" | "Kannada" | "Marathi"
 *
 * Response: Server-Sent Events (SSE) text/event-stream
 *   data: { "content": "..." }   ← one text chunk
 *   data: { "error":   "..." }   ← an error occurred
 *   data: [DONE]                 ← stream is finished
 *
 * SSE lets the browser receive tokens one-by-one, creating the
 * "typing" effect without waiting for the full response.
 */
app.post("/api/chat", chatLimiter, async (req, res) => {
  const { messages, language } = req.body;

  // ── 1. Input Validation ──────────────────────────────────────────────────
  if (!messages || !Array.isArray(messages)) {
    return res
      .status(400)
      .json({ error: "Invalid request: messages must be an array." });
  }
  if (messages.length === 0) {
    return res
      .status(400)
      .json({ error: "Invalid request: messages array is empty." });
  }
  if (messages.length > 100) {
    return res
      .status(400)
      .json({ error: "Too many messages. Please start a new chat." });
  }
  for (const msg of messages) {
    if (!msg.role || !msg.content || typeof msg.content !== "string") {
      return res.status(400).json({ error: "Invalid message format." });
    }
    if (msg.content.length > 5000) {
      return res
        .status(400)
        .json({ error: "Message too long (max 5000 characters)." });
    }
  }

  // ── 2. API Key Guard ─────────────────────────────────────────────────────
  if (!isKeyConfigured) {
    return res.status(500).json({
      error: "API key not configured. Add your OpenRouter key to backend/.env",
    });
  }

  // ── 3. Set Up Server-Sent Events (SSE) ──────────────────────────────────
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.setHeader("X-Accel-Buffering", "no"); // disable nginx buffering
  res.flushHeaders(); // send headers immediately so browser knows streaming has started

  /** Helper: write one SSE event as JSON. */
  const send = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);

  // ── 4. Build Message Array ───────────────────────────────────────────────
  // Prepend the college-aware system prompt, then the conversation history.
  const systemPrompt = getSystemPrompt(language || "English");
  const fullMessages = [
    { role: "system", content: systemPrompt },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  // ── 5. Stream from OpenRouter ────────────────────────────────────────────
  try {
    const openrouter = new OpenRouter({ apiKey: API_KEY });
    const candidateModels = [
      MODEL,
      ...(MODEL !== "openrouter/free" ? ["openrouter/free"] : []),
    ];

    let streamedAny = false;
    let lastError = null;

    for (let i = 0; i < candidateModels.length; i++) {
      const candidateModel = candidateModels[i];
      try {
        const stream = await openrouter.chat.send({
          chatRequest: {
            model: candidateModel,
            messages: fullMessages,
            stream: true,
          },
        });

        // Forward each chunk to the frontend as it arrives (word-by-word streaming)
        for await (const chunk of stream) {
          const content = chunk.choices?.[0]?.delta?.content;
          if (content) {
            streamedAny = true;
            send({ content });
          }
        }

        if (streamedAny) break;
      } catch (err) {
        lastError = err;
        console.warn(
          `[OpenRouter Attempt] ${candidateModel} failed:`,
          err?.status,
          err?.message
        );
        const isLast = i === candidateModels.length - 1;
        if (err?.status === 401 || streamedAny || isLast) {
          throw err;
        }
      }
    }

    if (!streamedAny && lastError) {
      throw lastError;
    }

    // Signal that the stream is complete
    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error) {
    console.error("[OpenRouter Error]", error?.status, error?.message);

    // Map technical errors to friendly user-facing messages
    let userMessage = "An unexpected error occurred. Please try again.";

    const status = error?.status;
    const message = (error?.message || "").toLowerCase();

    if (
      status === 401 ||
      message.includes("401") ||
      message.includes("unauthorized")
    ) {
      userMessage =
        "Invalid API key. Please check your OpenRouter key in backend/.env";
    } else if (
      status === 429 ||
      message.includes("429") ||
      message.includes("rate limit")
    ) {
      userMessage = "The AI service is busy, please try again in a moment.";
    } else if (
      status === 503 ||
      message.includes("503") ||
      message.includes("unavailable") ||
      message.includes("provider") ||
      message.includes("no available")
    ) {
      // provider=google-ai-studio is busy or down (fallbacks disabled)
      userMessage = "The AI service is busy, please try again in a moment.";
    } else if (message.includes("timeout") || message.includes("etimedout")) {
      userMessage =
        "Request timed out. Please check your connection and try again.";
    } else if (
      message.includes("econnrefused") ||
      message.includes("network")
    ) {
      userMessage = "Network error. Please check your internet connection.";
    }

    send({ error: userMessage });
    res.write("data: [DONE]\n\n");
    res.end();
  }
});

// ─── Serve Built Frontend (Production) ───────────────────────────────────────
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendDistPath = path.resolve(__dirname, "../frontend/dist");

app.use(express.static(frontendDistPath));

app.get(/^(?!\/api).*/, (req, res, next) => {
  res.sendFile(path.join(frontendDistPath, "index.html"), (err) => {
    if (err) next();
  });
});

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

// ─── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🚀 Backend is live  → http://localhost:${PORT}`);
  console.log(`📡 Chat endpoint    → POST http://localhost:${PORT}/api/chat`);
  console.log(
    `🏥 Health check     → GET  http://localhost:${PORT}/api/health\n`
  );
});
