import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import { GoogleGenAI, Type, ThinkingLevel } from "@google/genai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === "production";
const WIKI_HEADERS = {
  "User-Agent": "SkyScoutAviationExplorer/1.0 (https://skyscout.app; educational-kid-app)",
  Accept: "application/json",
};

const photoUrlCache = new Map<string, string>();

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in environment secrets.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function extractGeminiError(err: unknown): { status: number; message: string; transient: boolean } {
  const raw = err instanceof Error ? err.message : String(err || "Unknown error");
  let code = 500;
  let parsedMsg = raw;
  let statusStr = "";

  // Attempt to extract embedded JSON from SDK error messages
  const jsonMatch = raw.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      const obj = JSON.parse(jsonMatch[0]) as {
        error?: { code?: number; message?: string; status?: string };
        code?: number;
        message?: string;
        status?: string;
      };
      const inner = obj.error ?? obj;
      if (typeof inner.code === "number") code = inner.code;
      if (typeof inner.message === "string") parsedMsg = inner.message;
      if (typeof inner.status === "string") statusStr = inner.status;
    } catch {
      // keep raw
    }
  }

  const lower = `${raw} ${parsedMsg} ${statusStr}`.toLowerCase();
  const isOverloaded =
    code === 503 ||
    statusStr === "UNAVAILABLE" ||
    lower.includes("high demand") ||
    lower.includes("unavailable") ||
    lower.includes("overloaded");

  const isRateLimited = code === 429 || statusStr === "RESOURCE_EXHAUSTED";
  const isAuthError =
    code === 401 ||
    code === 403 ||
    statusStr === "PERMISSION_DENIED" ||
    lower.includes("api key") ||
    lower.includes("api_key_invalid");

  if (isOverloaded) {
    return {
      status: 503,
      message:
        "SkyScout's AI scanner is temporarily busy due to high demand. Please wait a few seconds and tap Scan again.",
      transient: true,
    };
  }
  if (isRateLimited) {
    return {
      status: 429,
      message:
        "Too many sky scans right now! Please wait a short moment and try again.",
      transient: true,
    };
  }
  if (isAuthError) {
    return {
      status: 403,
      message:
        "Please check your GEMINI_API_KEY in Settings > Secrets so SkyScout can connect.",
      transient: false,
    };
  }

  return {
    status: code >= 400 && code < 600 ? code : 500,
    message: parsedMsg || "Could not complete request.",
    transient: code >= 500,
  };
}

async function generateContentWithResilience(
  ai: GoogleGenAI,
  params: Parameters<GoogleGenAI["models"]["generateContent"]>[0]
) {
  const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  // Primary: gemini-4-hydrogen with brief exponential backoff on transient 503/429
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (err) {
      const info = extractGeminiError(err);
      if (!info.transient) {
        throw err;
      }
      if (attempt === 0) {
        await sleep(750);
      }
    }
  }

  // Fallback: gemini-3.1-flash-lite if primary model is experiencing high demand (503)
  const fallbackConfig = params.config ? { ...params.config } : undefined;
  if (fallbackConfig && "thinkingConfig" in fallbackConfig) {
    delete (fallbackConfig as Record<string, unknown>).thinkingConfig;
  }

  return await ai.models.generateContent({
    ...params,
    model: "gemini-3.1-flash-lite",
    config: fallbackConfig,
  });
}

function isUsefulCommonsPhoto(title: string | undefined, mime: string | undefined): boolean {
  if (!mime || !mime.startsWith("image/")) return false;
  if (mime.includes("svg") || mime.includes("gif") || mime.includes("tiff")) return false;
  const lowerTitle = (title || "").toLowerCase();
  if (
    lowerTitle.includes("logo") ||
    lowerTitle.includes("icon") ||
    lowerTitle.includes("map") ||
    lowerTitle.includes("diagram") ||
    lowerTitle.includes("silhoutte") ||
    lowerTitle.includes("silhouette") ||
    lowerTitle.includes("flag_of") ||
    lowerTitle.includes("patch.") ||
    lowerTitle.includes("insignia")
  ) {
    return false;
  }
  return true;
}

async function resolveWikipediaPhotoUrl(
  title: string,
  query: string
): Promise<string | null> {
  const cleanTitle = title.trim().replace(/\s+/g, "_");
  const cleanQuery = query.trim();
  const cacheKey = cleanTitle ? `title:${cleanTitle}` : `q:${cleanQuery.toLowerCase()}`;

  if (photoUrlCache.has(cacheKey)) {
    return photoUrlCache.get(cacheKey) ?? null;
  }

  // 1. If a Wikipedia article title was explicitly supplied, try REST summary first
  if (cleanTitle) {
    try {
      const resp = await fetch(
        `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(cleanTitle)}`,
        { headers: WIKI_HEADERS, signal: AbortSignal.timeout(7000) }
      );
      if (resp.ok) {
        const data = (await resp.json()) as {
          thumbnail?: { source?: string };
          originalimage?: { source?: string };
        };
        const imgUrl = data.thumbnail?.source || data.originalimage?.source || null;
        if (imgUrl) {
          const sizedUrl = imgUrl.replace(/\/\d+px-/, "/960px-");
          photoUrlCache.set(cacheKey, sizedUrl);
          return sizedUrl;
        }
      }
    } catch {
      // Fall through to Wikimedia Commons search
    }
  }

  // 2. Search Wikimedia Commons directly for feature / cockpit / engine / exterior photos
  const rawSearch = cleanQuery || cleanTitle.replace(/_/g, " ");
  const hasSpecificFeatureWords =
    /\b(cockpit|flight deck|engine|turbofan|nozzle|winglet|wing|ramp|cargo|nose|canopy|hud|instrument|propeller|afterburner|tail)\b/i.test(
      rawSearch
    );
  const searchTerm =
    hasSpecificFeatureWords || rawSearch.split(/\s+/).length >= 2
      ? rawSearch
      : `${rawSearch} aircraft`;

  try {
    const commonsResp = await fetch(
      `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
        searchTerm
      )}&gsrlimit=8&prop=imageinfo&iiprop=url|mime&iiurlwidth=960&format=json`,
      { headers: WIKI_HEADERS, signal: AbortSignal.timeout(7000) }
    );
    if (commonsResp.ok) {
      const cData = (await commonsResp.json()) as {
        query?: {
          pages?: Record<
            string,
            {
              title?: string;
              imageinfo?: Array<{ thumburl?: string; url?: string; mime?: string }>;
            }
          >;
        };
      };
      const pages = Object.values(cData.query?.pages ?? {});
      for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (isUsefulCommonsPhoto(page.title, info?.mime)) {
          const picked = info?.thumburl || info?.url || null;
          if (picked) {
            photoUrlCache.set(cacheKey, picked);
            return picked;
          }
        }
      }
      // Relaxed pass if all results were filtered out
      for (const page of pages) {
        const info = page.imageinfo?.[0];
        if (info?.mime?.startsWith("image/") && !info.mime.includes("svg")) {
          const picked = info.thumburl || info.url || null;
          if (picked) {
            photoUrlCache.set(cacheKey, picked);
            return picked;
          }
        }
      }
    }
  } catch {
    return null;
  }

  return null;
}

function isAllowedWikimediaUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === "https:" &&
      (parsed.hostname.endsWith("wikimedia.org") || parsed.hostname.endsWith("wikipedia.org"))
    );
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "12mb" }));

  // Real-time Wikipedia / Wikimedia Commons image resolver + proxy
  app.get("/api/aircraft-photo-img", async (req, res) => {
    try {
      const title = String(req.query.title || "").trim();
      const query = String(req.query.q || "").trim();
      if (!title && !query) {
        return res.status(400).send("Missing title or q");
      }

      const targetUrl = await resolveWikipediaPhotoUrl(title, query);
      if (!targetUrl || !isAllowedWikimediaUrl(targetUrl)) {
        return res.status(404).send("Photo not found");
      }

      const imgResp = await fetch(targetUrl, {
        headers: { "User-Agent": WIKI_HEADERS["User-Agent"] },
        signal: AbortSignal.timeout(9000),
      });
      if (!imgResp.ok) {
        return res.status(502).send("Upstream photo unavailable");
      }

      const contentType = imgResp.headers.get("content-type") || "image/jpeg";
      const arrayBuf = await imgResp.arrayBuffer();
      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.send(Buffer.from(arrayBuf));
    } catch {
      return res.status(502).send("Could not fetch real-time photo");
    }
  });

  // Safe Wikimedia Commons image proxy for multi-photo galleries
  app.get("/api/proxy-wikimedia", async (req, res) => {
    try {
      const url = String(req.query.url || "");
      if (!isAllowedWikimediaUrl(url)) {
        return res.status(400).send("Invalid photo host");
      }
      const imgResp = await fetch(url, {
        headers: { "User-Agent": WIKI_HEADERS["User-Agent"] },
        signal: AbortSignal.timeout(9000),
      });
      if (!imgResp.ok) {
        return res.status(502).send("Upstream unavailable");
      }
      const contentType = imgResp.headers.get("content-type") || "image/jpeg";
      const arrayBuf = await imgResp.arrayBuffer();
      res.setHeader("Content-Type", contentType);
      res.setHeader("Cache-Control", "public, max-age=86400");
      return res.send(Buffer.from(arrayBuf));
    } catch {
      return res.status(502).send("Image proxy failed");
    }
  });

  // Real-time gallery of Wikimedia Commons photos for any aircraft/airline/cockpit
  app.get("/api/aircraft-gallery", async (req, res) => {
    try {
      const q = String(req.query.q || "").trim();
      if (!q) {
        return res.status(400).json({ error: "Missing search query q" });
      }
      const commonsResp = await fetch(
        `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrsearch=${encodeURIComponent(
          q
        )}&gsrlimit=10&prop=imageinfo&iiprop=url|mime|extmetadata&iiurlwidth=720&format=json`,
        { headers: WIKI_HEADERS, signal: AbortSignal.timeout(7000) }
      );
      if (!commonsResp.ok) {
        return res.json({ photos: [] });
      }
      const data = (await commonsResp.json()) as {
        query?: {
          pages?: Record<
            string,
            {
              title?: string;
              imageinfo?: Array<{
                thumburl?: string;
                url?: string;
                mime?: string;
                extmetadata?: { ImageDescription?: { value?: string } };
              }>;
            }
          >;
        };
      };

      const photos: Array<{ proxyUrl: string; caption: string }> = [];
      for (const page of Object.values(data.query?.pages ?? {})) {
        const info = page.imageinfo?.[0];
        if (!isUsefulCommonsPhoto(page.title, info?.mime)) continue;
        const srcUrl = info?.thumburl || info?.url;
        if (!srcUrl || !isAllowedWikimediaUrl(srcUrl)) continue;
        const rawCaption = (page.title || "")
          .replace(/^File:/, "")
          .replace(/\.[a-zA-Z0-9]+$/, "")
          .replace(/[_-]+/g, " ");
        photos.push({
          proxyUrl: `/api/proxy-wikimedia?url=${encodeURIComponent(srcUrl)}`,
          caption: rawCaption.slice(0, 90),
        });
        if (photos.length >= 6) break;
      }

      return res.json({ photos });
    } catch {
      return res.json({ photos: [] });
    }
  });

  // Live Gemini lookup for ANY fighter jet, commercial airline, cargo giant, or classic aircraft
  app.post("/api/lookup-aviation", async (req, res) => {
    try {
      const { query } = req.body as { query?: string };
      if (!query || typeof query !== "string" || !query.trim()) {
        return res.status(400).json({ error: "Please enter an airline or aircraft name." });
      }

      const ai = getGeminiClient();
      const response = await generateContentWithResilience(ai, {
        model: "gemini-4-hydrogen",
        contents: `Look up this aircraft (fighter jet, commercial airline jet, cargo plane, or historic airplane) or airline for a curious young aviation enthusiast: "${query.trim()}". Provide accurate historical facts, engine specifications, cockpit layout & how its flight controls are engineered, plus the exact English Wikipedia page title (with underscores, e.g., Lockheed_Martin_F-22_Raptor, Boeing_747, or Pan_American_World_Airways) so we can display real photographs.`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: {
                type: Type.STRING,
                description: "Either 'aircraft' or 'airline'.",
              },
              name: {
                type: Type.STRING,
                description: "Official name of the aircraft or airline.",
              },
              subtitle: {
                type: Type.STRING,
                description:
                  "Era and manufacturer/country, e.g., '1997–Present · Stealth Fighter Jet' or '1970–Present · Boeing Wide-Body'.",
              },
              status: {
                type: Type.STRING,
                description: "'In Service', 'Retired / Historic', or 'Active'.",
              },
              wikipediaTitle: {
                type: Type.STRING,
                description: "Exact English Wikipedia article title with underscores.",
              },
              summaryForKids: {
                type: Type.STRING,
                description: "2-3 exciting, easy-to-read sentences for a kid.",
              },
              engineModels: {
                type: Type.STRING,
                description: "Engine types used (or signature aircraft engines for an airline).",
              },
              thrustAndSpeed: {
                type: Type.STRING,
                description:
                  "Thrust per engine and cruise Mach/speed, or fleet size & hubs for an airline.",
              },
              cockpitAndControls: {
                type: Type.STRING,
                description:
                  "How the cockpit is laid out and how the controls (side-stick/yoke, HOTAS, throttles, fly-by-wire computers, displays) are engineered.",
              },
              historicalFacts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 fun, accurate historical facts.",
              },
              hangarModelId: {
                type: Type.STRING,
                description:
                  "Closest 3D hangar model: biplane, mustang, fighter, airliner, jumbo, trijet, supersonic, or cargo.",
              },
            },
            required: [
              "type",
              "name",
              "subtitle",
              "status",
              "wikipediaTitle",
              "summaryForKids",
              "engineModels",
              "thrustAndSpeed",
              "cockpitAndControls",
              "historicalFacts",
              "hangarModelId",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      return res.json(parsed);
    } catch (err: unknown) {
      const info = extractGeminiError(err);
      console.error("Lookup aviation error:", info.message);
      return res.status(info.status).json({ error: info.message });
    }
  });

  // Enhanced AR Aircraft Identifier (fighters, Boeing/Airbus airliners, cargo planes, engine & cockpit engineering)
  app.post("/api/identify-aircraft", async (req, res) => {
    try {
      const { imageBase64, mimeType } = req.body as {
        imageBase64?: string;
        mimeType?: string;
      };

      if (!imageBase64 || typeof imageBase64 !== "string") {
        return res.status(400).json({ error: "Missing imageBase64 payload." });
      }

      const safeMime =
        mimeType && ["image/jpeg", "image/png", "image/webp"].includes(mimeType)
          ? mimeType
          : "image/jpeg";

      const cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z+]+;base64,/, "");

      const ai = getGeminiClient();
      const response = await generateContentWithResilience(ai, {
        model: "gemini-4-hydrogen",
        contents: {
          parts: [
            {
              inlineData: {
                mimeType: safeMime,
                data: cleanBase64,
              },
            },
            {
              text: [
                "You are an enthusiastic aviation museum guide helping a curious kid identify airplanes in real life, photos, toy models, or drawings.",
                "Analyze this image carefully.",
                "Identify the exact aircraft model (fighter jets like F-22/F-16/F-35, commercial Boeing 707-787 or Airbus A220-A380 jets, cargo giants like C-17/C-130/An-225, airline liveries if visible, prop planes, or supersonic jets).",
                "Provide accurate engine specifications AND explain the aircraft's cockpit layout and how its flight controls (side-stick vs yoke, fly-by-wire, HOTAS, throttles, displays) are engineered.",
                "Map it to the closest interactive 3D hangar model ID from this exact list: 'biplane', 'mustang', 'fighter', 'airliner', 'jumbo', 'trijet', 'supersonic', 'cargo'.",
                "If no aircraft is visible, set detected=false and explain gently.",
              ].join(" "),
            },
          ],
        },
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              detected: { type: Type.BOOLEAN },
              aircraftName: { type: Type.STRING },
              category: { type: Type.STRING },
              airlineDetected: {
                type: Type.STRING,
                description: "Airline/air force livery name if visible, or 'N/A'.",
              },
              matchedModelId: {
                type: Type.STRING,
                description:
                  "Must be one of: biplane, mustang, fighter, airliner, jumbo, trijet, supersonic, cargo.",
              },
              era: { type: Type.STRING },
              firstFlightYear: { type: Type.STRING },
              topSpeed: { type: Type.STRING },
              wingspan: { type: Type.STRING },
              engineModel: {
                type: Type.STRING,
                description: "e.g. Pratt & Whitney F119 / Rolls-Royce Trent XWB / CFM LEAP-1B.",
              },
              engineConfig: {
                type: Type.STRING,
                description: "e.g. 2 x Afterburning Turbofan or 4 x High-Bypass Turbofan.",
              },
              engineThrust: {
                type: Type.STRING,
                description: "e.g. 156 kN (35,000 lbf) with afterburner.",
              },
              bypassRatio: {
                type: Type.STRING,
                description: "e.g. 9.6:1 or 0.3:1 or N/A.",
              },
              cockpitSummary: {
                type: Type.STRING,
                description:
                  "Crew setup, flight control architecture (e.g. Quad-Redundant Digital Fly-by-Wire), and cockpit displays/HUD.",
              },
              cockpitControlsNote: {
                type: Type.STRING,
                description:
                  "How the pilot's main controls (side-stick, control yoke, HOTAS throttle, rudder pedals) are engineered and connected to wing/tail surfaces.",
              },
              summaryForKids: { type: Type.STRING },
              historicalFacts: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              howItFlies: { type: Type.STRING },
              confidenceLabel: { type: Type.STRING },
            },
            required: [
              "detected",
              "aircraftName",
              "category",
              "airlineDetected",
              "matchedModelId",
              "era",
              "firstFlightYear",
              "topSpeed",
              "wingspan",
              "engineModel",
              "engineConfig",
              "engineThrust",
              "bypassRatio",
              "cockpitSummary",
              "cockpitControlsNote",
              "summaryForKids",
              "historicalFacts",
              "howItFlies",
              "confidenceLabel",
            ],
          },
        },
      });

      const rawText = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (err: unknown) {
      const info = extractGeminiError(err);
      console.error("Aircraft identification error:", info.message);
      return res.status(info.status).json({ error: info.message });
    }
  });

  app.post("/api/ask-pilot", async (req, res) => {
    try {
      const { aircraftName, question } = req.body as {
        aircraftName?: string;
        question?: string;
      };
      if (!question || typeof question !== "string") {
        return res.status(400).json({ error: "Question is required." });
      }

      const ai = getGeminiClient();
      const response = await generateContentWithResilience(ai, {
        model: "gemini-4-hydrogen",
        contents: `Aircraft context: ${aircraftName || "General Aviation"}. Kid's question: ${question}`,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            "You are Captain Sky, a friendly aerospace engineer and museum pilot answering questions from a curious kid who loves airplanes. Answer in 2-4 crisp, exciting, scientifically accurate sentences using kid-friendly analogies.",
        },
      });

      return res.json({
        answer: response.text ?? "Clear skies! Let's inspect the wings to find out more.",
      });
    } catch (err: unknown) {
      const info = extractGeminiError(err);
      console.error("Ask pilot error:", info.message);
      return res.status(info.status).json({ error: info.message });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SkyScout server running on http://localhost:${PORT}`);
  });
}

startServer();
