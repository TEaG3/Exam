import "dotenv/config";
import express from "express";
import path from "path";
import fs from "fs";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = new Set(["Charon", "Kore", "Puck", "Fenrir", "Zephyr"]);
const MAX_CACHE_ENTRIES = 60;

// Module-scope Gemini TTS client configured for v1beta speechMetadata/speechConfig
const ttsAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

const audioCache = new Map<string, string>();

function setCache(key: string, value: string): void {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = audioCache.keys().next().value;
    if (firstKey) {
      audioCache.delete(firstKey);
    }
  }
  audioCache.set(key, value);
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, ttsConfigured: Boolean(ttsAi) });
  });

  app.post("/api/tts", async (req, res) => {
    try {
      if (!ttsAi) {
        res.status(503).json({
          error: "لم يتم ضبط مفتاح Gemini API في إعدادات الخادم (Secrets).",
        });
        return;
      }

      const rawText = typeof req.body?.text === "string" ? req.body.text.trim() : "";
      if (!rawText) {
        res.status(400).json({ error: "النص الصوتي مطلوب." });
        return;
      }
      if (rawText.length > 4000) {
        res.status(400).json({ error: "النص الصوتي طويل جداً." });
        return;
      }

      const requestedVoice = typeof req.body?.voiceName === "string" ? req.body.voiceName : "Charon";
      const voiceName = ALLOWED_VOICES.has(requestedVoice) ? requestedVoice : "Charon";
      const style =
        typeof req.body?.style === "string" && req.body.style.trim().length > 0
          ? req.body.style.trim().slice(0, 240)
          : "Clear, engaging Arabic university engineering lecturer explaining diagrams step-by-step on a whiteboard, moderate pace, warm academic tone";

      const cacheKey = crypto
        .createHash("sha256")
        .update(`${voiceName}::${style}::${rawText}`)
        .digest("hex");

      const cached = audioCache.get(cacheKey);
      if (cached) {
        res.json({ audioBase64: cached, mimeType: "audio/wav", cached: true });
        return;
      }

      const response = await ttsAi.models.generateContent({
        model: "gemini-3.8-flash-lite-tts",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: rawText,
                speechMetadata: {
                  style,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ["AUDIO"],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName,
              },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        res.status(502).json({
          error: "تعذر توليد الصوت من نموذج التحويل الصوتي.",
        });
        return;
      }

      setCache(cacheKey, base64Audio);
      res.json({ audioBase64: base64Audio, mimeType: "audio/wav", cached: false });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Unknown TTS error";
      console.error("TTS generation error:", message);

      if (message.includes("429") || message.includes("RESOURCE_EXHAUSTED")) {
        res.status(429).json({
          error: "تم تجاوز حد الطلبات الصوتي مؤقتاً. يمكنك إكمال المشاهدة أو المحاولة بعد قليل.",
        });
        return;
      }
      if (message.includes("403") || message.includes("PERMISSION_DENIED") || message.includes("API_KEY_INVALID")) {
        res.status(403).json({
          error: "مفتاح Gemini API غير صالح أو يفتقر للصلاحيات في Settings > Secrets.",
        });
        return;
      }

      res.status(500).json({
        error: `حدث خطأ أثناء توليد الصوت: ${message}`,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: "spa",
    });

    app.get("/@vite/client", async (_req, res, next) => {
      try {
        const result = await vite.transformRequest("/@vite/client");
        if (!result?.code) {
          next();
          return;
        }
        const safeCode = result.code.replace(
          "transport.connect(createHMRHandler(handleMessage));",
          "/* HMR WebSocket disabled in AI Studio middleware mode */",
        );
        res.setHeader("Content-Type", "application/javascript; charset=utf-8");
        res.setHeader("Cache-Control", "no-cache");
        res.send(safeCode);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, "0.0.0.0", () => {
    console.log(`Whiteboard Lecture server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
