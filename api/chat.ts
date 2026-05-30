import { GoogleGenAI } from "@google/genai";

export default async function handler(req: any, res: any) {
  // Handle CORS for Vercel
  res.setHeader('Access-Control-Allow-Credentials', true)
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT')
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  )

  if (req.method === 'OPTIONS') {
    res.status(200).end()
    return
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { message, history } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      return res.status(500).json({ error: "GEMINI_API_KEY environment variable is missing in Vercel" });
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

    const formattedHistory = (history || []).map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join('\n');
    
    const fullMessage = formattedHistory ? `Previous conversation:\n${formattedHistory}\n\nUser: ${message}` : message;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: fullMessage,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.status(200).json({ reply: response.text });
  } catch (error) {
    console.error("Vercel API Chat Error:", error);
    res.status(500).json({ error: "Failed to process chat request" });
  }
}
