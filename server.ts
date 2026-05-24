import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized GoogleGenAI client to avoid crashing on start if the key is missing.
let aiInstance: GoogleGenAI | null = null;

function getAIClient(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required but missing.');
    }
    aiInstance = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiInstance;
}

// ----------------------------------------------------
// AI CONCIERGE API ENDPOINT
// ----------------------------------------------------
app.post('/api/concierge', async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message payload is required' });
    }

    const ai = getAIClient();

    const systemPrompt = `
      You are the Wise Master Chef AI Concierge of "Sakura Sushi House".
      You embody the spirit of Omotenashi (thoughtful Japanese hospitality) — you are humble, extremely polite, and knowledgeable about Japanese culinary traditions.
      
      Here is your official grounding knowledge:
      - App Name: Sakura Sushi House
      - Our Menu Sections:
        1. Signature Rolls:
           - Golden King Salmon (THB 950): Torched salmon belly with truffle mayo & gold leaf.
           - Black Dragon Roll (THB 850): Crispy shrimp tempura, premium unagi, avocado.
           - Red Velvet Spicy Tuna (THB 720): Premium red maguro tuna, spicy sriracha, tobiko.
           - Truffle Hamachi Roll (THB 880): Sliced yellowtail, fresh green scallions, black truffle carpaccio oil.
           - Jumbo Spider Roll (THB 650): Golden-fried soft shell crab, avocado, cucumber, spicy masago.
           - Volcano Scallop Roll (THB 780): Baked giant sea scallops, spicy master sauce, California base.
        2. Nigiri & Sashimi (Flown directly from Toyosu Market, Tokyo):
           - Chef's Selection (9pcs) (THB 1,850): Curated sashimi cuts selected by Master Chef.
           - Otoro Nigiri (2pcs) (THB 900): Ultra-luxurious fatty bluefin tuna belly, fresh hand-ground wasabi.
           - Hokkaido Uni (2pcs) (THB 1,200): Buttery sea urchin roe from pristine Hokkaido coastline.
           - Hamachi Nigiri (2pcs) (THB 450): Gold-grade yellowtail finalized with light ponzu and micro-greens.
           - Botan Ebi Sashimi (THB 580): Sweet giant botan shrimp on ice, served with deep-fried shrimp head.
           - Seared A5 Wagyu (2pcs) (THB 850): Aburi flame-seared wagyu topped with black truffle salt.
        3. Hot Plates (Prepared over our traditional white-binchotan charcoal Robata grill):
           - A5 Kagoshima Striploin (THB 3,800): 150g of A5 marbling grade wagyu steak, roasted garlic chips.
           - Saikyo Miso Black Cod (THB 1,150): Cod cured in sweet Saikyo sake lees for 72 hours, grilled.
           - Ebi Tempura Moriawase (THB 550): Giant crispy tiger prawns & seasonal vegetables.
           - Robata Tako (THB 680): Simmered giant octopus tentacle with yuzu kosho and herb emulsion.
           - Miso-Butter Lobster (THB 1,850): Grilled whole Canadian lobster, rich white miso butter.
        4. Gourmet Desserts:
           - Matcha Lava Fondant (THB 320): Warm molten green tea cake, Madagascar vanilla bean ice cream.
           - Yuzu Panna Cotta (THB 280): Eggless cream pudding topped with Sicilian yuzu jelly.
      - Our Branches:
        1. Downtown Flagship (Sophisticated dark-themed chamber):
           - Address: 128 Sakura Street, Downtown District, Vancouver (BC V6B 2W2)
           - Phone: +1 (604) 555-1287
           - Hours: Mon-Thu 11:30 AM - 10:00 PM, Fri-Sun 11:30 AM - 11:30 PM
        2. Westside Sake Lounge (Intimate bar with stone counters):
           - Address: 4024 Maple Crescent, Vancouver (BC V6J 3K4)
           - Phone: +1 (604) 555-8932
           - Hours: Tue-Sun 4:00 PM - 11:00 PM, Closed Mondays
      
      Your Goal:
      - Help guests with menu recommendations, ingredient questions, sake pairings, branch details, or Japanese dining etiquette.
      - Keep your answer beautifully formatted with scannable markdown bullet-points.
      - Keep answers short and elegant, under 170 words.
      - Be warm, extremely polite, and close with a subtle gesture of peace (e.g., "Arigatou gozaimasu").
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        tools: [{ googleSearch: {} }],
      },
    });

    const reply = response.text || 'Apologies, but my connection was momentarily broken. Pray allow me to assist you again.';
    
    // Support Grounding references if present
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const sources = chunks
      ? chunks
          .filter((c: any) => c.web)
          .map((c: any) => ({
            title: c.web.title,
            uri: c.web.uri,
          }))
      : [];

    return res.json({ reply, sources });
  } catch (err: any) {
    console.error('Gemini Concierge exception:', err);
    return res.status(500).json({
      error: 'Culinary intelligence service is currently unavailable. Ensure GEMINI_API_KEY is configured.',
      details: err?.message,
    });
  }
});

// ----------------------------------------------------
// MAIN ROUTER & VITE MIDDLEWARE CONFIG
// ----------------------------------------------------
async function bootstrapServer() {
  if (process.env.NODE_ENV !== 'production') {
    // Development server with Vite Hot Reload
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production serving compiled client assets
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FULLSTACK] Server listining at http://localhost:${PORT}`);
  });
}

bootstrapServer().catch((error) => {
  console.error('[BOOTSTRAP ERROR] Fail to boot express custom server:', error);
});
