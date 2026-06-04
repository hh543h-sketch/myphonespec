import { GoogleGenAI } from "@google/genai";
import { Phone } from "../../src/types";

interface Env {
  DB: D1Database;
  GEMINI_API_KEY: string;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { DB, GEMINI_API_KEY } = context.env;
  
  const url = new URL(context.request.url);
  const query = (url.searchParams.get("q") || "").trim();

  if (!query) {
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  try {
    // 1. Search in our local D1 database matching "name" or "brand"
    const searchPattern = `%${query}%`;
    const { results } = await DB.prepare(
      "SELECT * FROM phones WHERE name LIKE ? OR brand LIKE ?"
    )
      .bind(searchPattern, searchPattern)
      .all();

    const parsedResults = results.map((row: any) => ({
      ...row,
      keySpecs: typeof row.keySpecs === "string" ? JSON.parse(row.keySpecs) : row.keySpecs || [],
      specs: typeof row.specs === "string" ? JSON.parse(row.specs) : row.specs || {},
      pros: typeof row.pros === "string" ? JSON.parse(row.pros) : row.pros || [],
      cons: typeof row.cons === "string" ? JSON.parse(row.cons) : row.cons || []
    }));

    // If local results are found OR Gemini API Key is missing/placeholder, return imediately
    if (parsedResults.length > 0 || !GEMINI_API_KEY || GEMINI_API_KEY === "MY_GEMINI_API_KEY") {
      return new Response(JSON.stringify(parsedResults), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }

    if (query.length < 3) {
      return new Response(JSON.stringify([]), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }

    // 2. Safe Fallback to web search grounding via Gemini 3.5 Flash
    const idSafe = query.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    // Re-verify exact ID match inside D1 to avoid dups
    const exactMatch = await DB.prepare("SELECT * FROM phones WHERE id = ?").bind(idSafe).first();
    if (exactMatch) {
      const matchParsed = {
        ...exactMatch,
        keySpecs: typeof exactMatch.keySpecs === "string" ? JSON.parse(exactMatch.keySpecs) : exactMatch.keySpecs || [],
        specs: typeof exactMatch.specs === "string" ? JSON.parse(exactMatch.specs) : exactMatch.specs || {},
        pros: typeof exactMatch.pros === "string" ? JSON.parse(exactMatch.pros) : exactMatch.pros || [],
        cons: typeof exactMatch.cons === "string" ? JSON.parse(exactMatch.cons) : exactMatch.cons || []
      };
      
      return new Response(JSON.stringify([matchParsed]), {
        status: 200,
        headers: { "Content-Type": "application/json" }
      });
    }

    const ai = new GoogleGenAI({
      apiKey: GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const prompt = `Search the web for the accurate and official specifications of the mobile phone matching this query: "${query}".
Synthesize the specifications and format them strictly based on the following TypeScript JSON object schema.
Ensure the numeric values are accurate (e.g. priceNumeric is estimated launch price in USD).
The response MUST be a single raw JSON-only object matching the schema. No markdown backticks or comments.

Schema:
{
  "id": "${idSafe}",
  "name": "Official Full Phone Name",
  "brand": "Brand Name (e.g. Samsung, Apple, Motorola, OnePlus)",
  "price": "Official price range or launch pricing in USD / INR",
  "priceNumeric": 699, // numerical price translation in USD
  "rating": 85, // estimated overall rating score out of 100 based on modern standard specs
  "releaseDate": "Estimated Month Year",
  "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=350&q=80",
  "keySpecs": [
    "Highlight 1 (e.g. 108 MP Main Camera)",
    "Highlight 2 (e.g. Snapdragon 8 Gen 2 / Exynos)",
    "Highlight 3 (e.g. 6.7\\" 120Hz Fluid AMOLED)",
    "Highlight 4 (e.g. 5000 mAh Capacity)"
  ],
  "specs": {
    "display": { "size": "screen size, e.g. 6.7 inches", "resolution": "e.g. 1085 x 2400 pixels", "type": "e.g. Fluid AMOLED, HDR15+", "refreshRate": "e.g. 120 Hz", "protection": "e.g. Corning Gorilla Glass Ultra" },
    "performance": { "chipset": "chipset model, e.g. Snapdragon 8 Gen 1", "cpu": "e.g. Octa-core", "gpu": "integrated GPU", "ram": "e.g. 8 GB, 12 GB", "storage": "e.g. 128 GB, 256 GB" },
    "camera": { "main": "Main cameras, e.g. 50 MP + 12 MP", "front": "Front camera e.g. 32 MP", "video": "video configurations e.g. 4K@60fps", "features": "camera capabilities" },
    "battery": { "capacity": "battery spec e.g. 5000 mAh", "chargingSpeed": "charging speed e.g. 67W wired", "wirelessCharging": "true/false or speed" },
    "software": { "os": "Operating system e.g. Android 14", "customUI": "Custom skin e.g. OxygenOS 14" },
    "design": { "build": "chassis construction materials", "weight": "weight in grams", "thickness": "thickness in mm", "waterResistance": "e.g. IP68 certified" },
    "connectivity": { "network": "network gen e.g. 5G, 4G LTE", "wifi": "e.g. Wi-Fi 6E", "bluetooth": "e.g. Bluetooth 5.4", "nfc": "Yes/No", "ports": "e.g. USB Type-C 2.0" }
  },
  "pros": [
    "Compelling specification pro 1",
    "Compelling specification pro 2",
    "Compelling specification pro 3"
  ],
  "cons": [
    "Design or price con 1",
    "Design or price con 2"
  ],
  "verdict": "Comprehensive expert summary verdict of who should buy this model."
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
      },
    });

    const textOutput = response.text || "";
    const parsedPhone = JSON.parse(textOutput.trim()) as Phone;

    // Fallback images based on brand if unsplash is generic
    if (parsedPhone.brand.toLowerCase() === "apple") {
      parsedPhone.image = "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=300&q=80";
    } else if (parsedPhone.brand.toLowerCase() === "samsung") {
      parsedPhone.image = "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80";
    }

    // Insert newly generated specs directly into persistent database
    await DB.prepare(`
      INSERT INTO phones (id, name, brand, price, priceNumeric, rating, releaseDate, image, keySpecs, specs, pros, cons, verdict)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      parsedPhone.id,
      parsedPhone.name,
      parsedPhone.brand,
      parsedPhone.price,
      parsedPhone.priceNumeric,
      parsedPhone.rating,
      parsedPhone.releaseDate,
      parsedPhone.image,
      JSON.stringify(parsedPhone.keySpecs),
      JSON.stringify(parsedPhone.specs),
      JSON.stringify(parsedPhone.pros),
      JSON.stringify(parsedPhone.cons),
      parsedPhone.verdict
    ).run();

    return new Response(JSON.stringify([parsedPhone]), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    console.error("Gemini Search Grounding error under Pages Workers:", error);
    return new Response(JSON.stringify([]), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }
};
