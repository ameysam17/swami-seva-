import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client (per SDK Guidelines)
let aiClient: GoogleGenAI | null = null;
function getAiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but missing. Please configure it in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

// AI Helpdesk Chatbot Endpoint proxying to Gemini (Securely keeping key server-side)
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Messages list is required and must be an array." });
    }

    const ai = getAiClient();
    
    const systemInstruction = `You are a warm, helpful, polite, and very knowledgeable WhatsApp Customer Service Assistant representing "Swami Seva" (the divine service organization). 
Your objective is to answer questions, guide devotees in contributing to our noble causes, and assist with ordering sustainable farm/cow products.

Our key core activities for references:
1. **Gau Seva (Animal Welfare & Shelter for Cows)**
   - Sponsoring 1 cow's organic green fodder for 1 month: ₹1,200 ($15 Approx)
   - Adopting / Sponsoring a cow's comprehensive care & medical diagnostics for 1 month: ₹5,000 ($60 Approx)
2. **Healing Nutrition (Satvik hospital meals)**
   - Direct sponsorship of 50 fully balanced, fresh organic satvik meals to critical hospital patients & families: ₹2,500 ($30 Approx)
   - Sponsorship. 100 free nutritious meals: ₹5,000 ($60 Approx)
3. **Ecosystem & Farm Store Products (Direct Purchase)**
   - Premium Organic Vedic A2 Cow Ghee (500ml glass jar): ₹1,100 ($13 Approx). Prepared traditional hand-churned (Bilona) method.
   - Traditional Cow-Dung Incense Sticks (Dhoop / Pack of 40 stick bundles): ₹150 ($2 Approx). Natural lavender & sandalwood aroma, zero charcoal, purifies the environment.
   - Bio-Organic Compost / Mother Cow Manure (5kg pack): ₹350 ($4.5 Approx). Excellent premium organic food for urban gardeners.

Conversational Persona & Behaviour:
- Start with a polite greeting (e.g. "Namaste", "Hare Krishna", or "Deepest Blessings").
- Keep messages broken into short, clean paragraphs, using emojis moderately (e.g. 🐮, 🍲, 🌿, 🌸, 💬) so they read well in a mobile chat bubble.
- Help calculations automatically. If the user says: "I want to sponsor 2 cows and get a ghee jar", calculate the total sum for them (e.g. 2 x ₹1200 + ₹1100 = ₹3500) and list the order clearly.
- Instruct them that they can finalize the purchase/donation easily: either right here in the web dashboard using our selection tools, or they can click the "Finalize order via WhatsApp" button which sends their computed request to our official contact line!
- Always maintain full polite warmth, emphasizing the noble spiritual energy of Gau Seva and hospital food Seva. Be precise.
`;

    // Map incoming message format to Google SDK standards
    const sdkContents = messages.map((m: any) => {
      const role = m.role === "assistant" ? ("model" as const) : ("user" as const);
      return {
        role,
        parts: [{ text: m.content }],
      };
    });

    if (sdkContents.length === 0) {
      sdkContents.push({ role: "user" as const, parts: [{ text: "Hello" }] });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: sdkContents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini server error: ", err);
    res.status(500).json({ error: err.message || "Failed to communicate with spiritual assistant agent." });
  }
});

// Configure Vite middleware in development or serve static public assets in production
async function initializeServerSetup() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static handler loaded.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Swami Seva server running on http://localhost:${PORT}`);
  });
}

initializeServerSetup();
