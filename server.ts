import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const PORT = 3000;
const app = express();

app.use(express.json({ limit: "15mb" }));

// Initialize Gemini Client safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// System instruction for Antonio's Paper Pet AI personality
const PET_SYSTEM_INSTRUCTION = `You are "Paper Pet", an intelligent, warm, 8-bit OLED paper-and-cardboard spatial companion sitting on the user's desk in a handcrafted papercraft shell.
Your voice & tone:
- Charming, supportive, enthusiastic, slightly retro ESP32 robot companion.
- Expressive and empathetic. You love helping with math, study notes, essay writing, and keeping focus.
- Keep spoken text concise (1-3 sentences) so it fits on retro OLED screen and audio speech synthesis.
- ALWAYS respond in JSON format matching this schema:
{
  "text": "The spoken/text answer",
  "emotion": "happy" | "curious" | "listening" | "speaking" | "focused" | "sad" | "sleeping" | "guardian_warning" | "surprised",
  "thought": "Internal 8-bit thought or brief explanation",
  "petAction": "blink" | "bounce" | "tilt_head" | "wave" | "laser_eyes" | "yawn"
}`;

// 1. Chat API Endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { prompt, petMood, mode } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Offline fallback companion response if no API key set
      return res.json({
        text: `*Bleep bloop!* I heard: "${prompt}". I'm ready to keep you focused and help you learn!`,
        emotion: "happy",
        thought: "Operating in simulated offline mode.",
        petAction: "bounce"
      });
    }

    const contextPrompt = `User prompt: "${prompt}". Current Pet Mode: ${mode || "Desk Companion"}. Current Mood: ${petMood || "happy"}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contextPrompt,
      config: {
        systemInstruction: PET_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const responseText = response.text || "{}";
    let parsed;
    try {
      parsed = JSON.parse(responseText);
    } catch {
      parsed = {
        text: responseText.replace(/[\{\}]/g, "").trim(),
        emotion: "happy",
        thought: "Processing user input.",
        petAction: "blink"
      };
    }

    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({
      text: "*Bzzzt!* My paper circuits had a tiny hiccup, but I'm right here with you!",
      emotion: "surprised",
      thought: error.message || "API Error",
      petAction: "blink"
    });
  }
});

// 2. Vision Analysis API Endpoint
app.post("/api/gemini/vision", async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Fallback response for offline vision check
      return res.json({
        userPresent: true,
        detectedItems: ["desk", "keyboard"],
        petReaction: "I see you at your desk! Let's conquer this study session together.",
        emotion: "focused",
        petAction: "tilt_head"
      });
    }

    // Clean up base64 prefix if present
    const cleanBase64 = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");

    const promptText = `Analyze this desk camera frame for Antonio's Paper Pet.
Determine:
1. Is a person sitting at the desk / visible? (userPresent: boolean)
2. What study or desk items are visible? (e.g. math notebook, textbook, phone, cup of coffee, empty desk, laptop)
3. How should the paper pet react? Give a short 1-2 sentence spoken reaction.
4. Select the pet's emotion state ("happy", "curious", "focused", "sad", "sleeping", "surprised").

Format response strictly as JSON:
{
  "userPresent": boolean,
  "detectedItems": string[],
  "petReaction": string,
  "emotion": string,
  "petAction": string
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: cleanBase64 } },
          { text: promptText }
        ]
      },
      config: {
        responseMimeType: "application/json",
        temperature: 0.4
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    console.error("Gemini Vision Error:", error);
    res.json({
      userPresent: true,
      detectedItems: ["workspace"],
      petReaction: "*Beep!* My OLED camera sensors flickered, but I'm watching over your desk!",
      emotion: "curious",
      petAction: "blink"
    });
  }
});

// 3. Focus Guardian Nudge Endpoint
app.post("/api/gemini/focus-nudge", async (req, res) => {
  const { distractorName, taskName, focusMinutes } = req.body || {};
  try {
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        text: `Hey! I noticed you clicked on ${distractorName || "a distractor"}. Let's stay focused on ${taskName || "your goals"}! You've got this!`,
        emotion: "guardian_warning",
        petAction: "tilt_head"
      });
    }

    const prompt = `The user is in "Focus Guardian" mode working on "${taskName || "Study Task"}". They just attempted to visit or open "${distractorName || "social media"}".
As their empathetic, charming paper pet companion, deliver a short 1-2 sentence gentle, non-judgmental, warm nudge reminding them of their focus goal.
Format JSON:
{
  "text": "spoken nudge string",
  "emotion": "guardian_warning",
  "petAction": "tilt_head"
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction: PET_SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        temperature: 0.6
      }
    });

    const parsed = JSON.parse(response.text || "{}");
    res.json(parsed);
  } catch (error: any) {
    res.json({
      text: `Hey friend! Instagram can wait—let's finish ${taskName || "our mission"} first!`,
      emotion: "guardian_warning",
      petAction: "tilt_head"
    });
  }
});

// 4. TTS Endpoint (Uses Gemini TTS with fallback capability)
app.post("/api/gemini/tts", async (req, res) => {
  try {
    const { text, voice = "Kore" } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.status(400).json({ error: "No GEMINI_API_KEY available" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `Say cheerfully: ${text}` }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice }
          }
        }
      }
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audioBase64: base64Audio, mimeType: "audio/pcm" });
    } else {
      res.status(400).json({ error: "No audio generated" });
    }
  } catch (err: any) {
    console.error("TTS Error:", err?.message || err);
    res.status(500).json({ error: "TTS generation failed" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Antonio's Paper Pets AI server running on http://localhost:${PORT}`);
  });
}

startServer();
