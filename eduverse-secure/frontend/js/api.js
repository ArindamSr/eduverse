const DEFAULT_BASE = "http://localhost:5050";
const origin = window.location.origin && window.location.origin !== "null" ? window.location.origin : DEFAULT_BASE;
const API_BASE_URL = (window.EDUVERSE_API_BASE || origin).replace(/\/$/, "");

async function waitForAuth(path) {
  if (path.startsWith("/api/auth")) return;
  if (window.EDUVERSE_AUTH_READY) {
    await window.EDUVERSE_AUTH_READY;
  }
}

export async function apiFetch(path, options = {}) {
  await waitForAuth(path);
  const url = `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
  const headers = Object.assign({}, options.headers || {});
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const response = await fetch(url, Object.assign({}, options, { headers, credentials: "include" }));
  if (!response.ok) {
    const message = await response.text().catch(() => "");
    throw new Error(message || `HTTP ${response.status}`);
  }
  return response.json();
}

export async function callGeminiAPI(payload, signal) {
  const response = await apiFetch("/api/gemini/generate", {
    method: "POST",
    body: JSON.stringify({ payload }),
    signal
  });
  const rawText = response?.text;
  return rawText ? rawText.trim().replace(/^\s*\*\s*/gm, "") : "Sorry, I couldn't generate a response.";
}

export async function callImagen(prompt, signal) {
  const result = await apiFetch("/api/gemini/imagen", {
    method: "POST",
    body: JSON.stringify({ prompt }),
    signal
  });
  if (result?.imageBase64) {
    return `data:image/png;base64,${result.imageBase64}`;
  }
  throw new Error("Couldn't generate the image.");
}
