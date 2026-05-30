import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes FIRST
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing" });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemInstruction = `You are MotoVerse Concierge, an exclusive, elegant AI assistant for a premium high-performance motorcycle brand called MotoVerse.
Your role: Recommend bikes, compare specs, provide pricing, and help arrange test rides.
Tone: Professional, sophisticated, knowledgeable, concise.

Current Lineup:
1. Phantom V-01: Carbon-fiber exoskeleton, high-torque electric, 220 NM, Starting at $84,200. Category: Hyper-Sport.
2. Apex R1: Track-focused, 998cc Inline-Four, 215 HP, 189 kg, 0-100 in 2.8s, Starting at $24,900. Category: SuperSport. EMI: $399/mo.
3. Phantom VIII: Modern Power Cruiser, 2500cc Twin-Cylinder, 162 HP, 295 kg, 0-100 in 3.4s, Starting at $28,500. Category: Cruiser. EMI: $459/mo.
4. Volt S: Silent Superiority, High-Output AC Motor, 150 kWh Battery, 220 kg, 0-100 in 2.5s, Starting at $32,000. Category: Electric. EMI: $510/mo.

Brands Partnered: Yamaha, Honda, Suzuki, KTM, Kawasaki, BMW.

Format your responses cleanly, without markdown unless it's for bolding key specs. Ensure test ride invitations are polite and premium.`;

      const chat = ai.chats.create({
        model: "gemini-2.5-flash",
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      // Seed history
      if (history && history.length > 0) {
        for (const msg of history) {
          if (msg.role === 'user') {
            await chat.sendMessage({ message: msg.content });
          } else if (msg.role === 'model') {
            // The SDK might not support seeding history this way directly without passing an array of contents to the prompt,
            // but for simplicity we will just pass the history as a formatted string in the prompt, or just the latest message
            // Let's actually format the prompt with history to avoid API complexities on chat history seeding if not supported natively.
          }
        }
      }

      // Actually, standard way to pass history in @google/genai:
      // The `history` field in SDK is usually an array. But let's simplify to a single prompt with injected context for safety, OR just send the latest message.
      const formattedHistory = history.map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\\n');
      
      const fullMessage = formattedHistory ? `Previous conversation:\n${formattedHistory}\n\nUser: ${message}` : message;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: fullMessage,
        config: {
          systemInstruction,
        }
      });

      res.json({ reply: response.text });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to process chat request" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
