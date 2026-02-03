const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const session = require("express-session");

dotenv.config();

const app = express();
app.use(cors({ credentials: true, origin: true }));
app.use(express.json({ limit: "6mb" }));

const PORT = process.env.PORT || 5050;
const SESSION_SECRET = process.env.SESSION_SECRET || "change_me";
const APP_USER = process.env.APP_USER || "admin";
const APP_PASSWORD = process.env.APP_PASSWORD || "change_me";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";
const IMAGEN_MODEL = process.env.IMAGEN_MODEL || "imagen-3.0-generate-002";
const GOOGLE_TTS_API_KEY = process.env.GOOGLE_TTS_API_KEY || GEMINI_API_KEY || "";
const NASA_API_KEYS = (process.env.NASA_API_KEYS || process.env.NASA_API_KEY || "")
  .split(",")
  .map((key) => key.trim())
  .filter(Boolean);
const YOUTUBE_API_KEYS = (process.env.YOUTUBE_API_KEYS || "")
  .split(",")
  .map((key) => key.trim())
  .filter(Boolean);

const FRONTEND_DIR = path.join(__dirname, "..", "frontend");
const isProd = process.env.NODE_ENV === "production";

if (isProd) {
  app.set("trust proxy", 1);
}

app.use(
  session({
    name: "eduverse.sid",
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: isProd,
      maxAge: 1000 * 60 * 60 * 8
    }
  })
);

app.use(express.static(FRONTEND_DIR));

app.get("/", (req, res) => {
  res.sendFile(path.join(FRONTEND_DIR, "edust.htm"));
});

function requireAuth(req, res, next) {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ error: "Not authenticated" });
}

app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) {
    return res.status(400).json({ error: "Missing credentials" });
  }
  if (username !== APP_USER || password !== APP_PASSWORD) {
    return res.status(401).json({ error: "Invalid credentials" });
  }
  req.session.user = { username };
  res.json({ ok: true, user: { username } });
});

app.post("/api/auth/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ ok: true });
  });
});

app.get("/api/auth/status", (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ authenticated: true, user: req.session.user });
  }
  return res.json({ authenticated: false });
});

app.use("/api", (req, res, next) => {
  if (req.path.startsWith("/auth")) return next();
  return requireAuth(req, res, next);
});

let cachedFetch = global.fetch;
async function getFetch() {
  if (cachedFetch) return cachedFetch;
  const mod = await import("node-fetch");
  cachedFetch = mod.default;
  return cachedFetch;
}

async function fetchJson(url, options) {
  const fetch = await getFetch();
  const response = await fetch(url, options);
  if (!response.ok) {
    const text = await response.text().catch(() => "");
    throw new Error(text || `HTTP ${response.status}`);
  }
  return response.json();
}

async function fetchWithFallback(urls, options) {
  let lastErr;
  for (const url of urls) {
    try {
      return await fetchJson(url, options);
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr || new Error("All requests failed.");
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/gemini/generate", async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
    }
    const payload = req.body?.payload || req.body;
    if (!payload) {
      return res.status(400).json({ error: "Missing payload" });
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${GEMINI_API_KEY}`;
    const result = await fetchJson(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const rawText = result?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    res.json({ text: rawText });
  } catch (err) {
    res.status(500).json({ error: err.message || "Gemini error" });
  }
});

app.post("/api/gemini/imagen", async (req, res) => {
  try {
    if (!GEMINI_API_KEY) {
      return res.status(500).json({ error: "Missing GEMINI_API_KEY" });
    }
    const prompt = req.body?.prompt;
    if (!prompt) {
      return res.status(400).json({ error: "Missing prompt" });
    }
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${IMAGEN_MODEL}:predict?key=${GEMINI_API_KEY}`;
    const result = await fetchJson(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ instances: [{ prompt }], parameters: { sampleCount: 1 } })
    });
    const imageBase64 = result?.predictions?.[0]?.bytesBase64Encoded || "";
    res.json({ imageBase64 });
  } catch (err) {
    res.status(500).json({ error: err.message || "Imagen error" });
  }
});

app.get("/api/nasa/apod", async (req, res) => {
  try {
    if (!NASA_API_KEYS.length) {
      return res.status(500).json({ error: "Missing NASA_API_KEYS" });
    }
    const urls = NASA_API_KEYS.map((key) => `https://api.nasa.gov/planetary/apod?api_key=${key}`);
    const data = await fetchWithFallback(urls, { method: "GET" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || "NASA error" });
  }
});

app.get("/api/youtube/search", async (req, res) => {
  try {
    if (!YOUTUBE_API_KEYS.length) {
      return res.status(500).json({ error: "Missing YOUTUBE_API_KEYS" });
    }
    const query = req.query.q || req.query.query;
    if (!query) {
      return res.status(400).json({ error: "Missing query" });
    }
    const channelId = req.query.channelId;
    let searchUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=12&q=${encodeURIComponent(
      query
    )}`;
    if (channelId) {
      searchUrl += `&channelId=${encodeURIComponent(channelId)}`;
    }
    const urls = YOUTUBE_API_KEYS.map((key) => `${searchUrl}&key=${key}`);
    const data = await fetchWithFallback(urls, { method: "GET" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || "YouTube error" });
  }
});

app.post("/api/tts/google", async (req, res) => {
  try {
    if (!GOOGLE_TTS_API_KEY) {
      return res.status(500).json({ error: "Missing GOOGLE_TTS_API_KEY" });
    }
    const text = req.body?.text;
    if (!text) {
      return res.status(400).json({ error: "Missing text" });
    }
    const payload = {
      input: { text },
      voice: req.body?.voice || { languageCode: "en-US", ssmlGender: "MALE" },
      audioConfig: req.body?.audioConfig || { audioEncoding: "MP3" }
    };
    const url = `https://texttospeech.googleapis.com/v1/text:synthesize?key=${GOOGLE_TTS_API_KEY}`;
    const result = await fetchJson(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    res.json({ audioContent: result?.audioContent || "" });
  } catch (err) {
    res.status(500).json({ error: err.message || "TTS error" });
  }
});

app.listen(PORT, () => {
  console.log(`Eduverse backend running on http://localhost:${PORT}`);
});
