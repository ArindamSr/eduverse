import { apiFetch } from "./api.js";

if (!window.EDUVERSE_AUTH_READY) {
  window.EDUVERSE_AUTH_READY = new Promise((resolve) => {
    window.__eduverseAuthResolve = resolve;
  });
}

function resolveAuthReady(value) {
  if (window.__eduverseAuthResolve) {
    window.__eduverseAuthResolve(value);
  }
}

function buildAuthOverlay() {
  const overlay = document.createElement("div");
  overlay.id = "api-auth-overlay";
  overlay.className = "api-auth-overlay";
  overlay.innerHTML = `
    <div class="api-auth-card">
      <div class="api-auth-title">Eduverse Secure Access</div>
      <div class="api-auth-subtitle">Login required to use study tools.</div>
      <form id="api-auth-form" class="api-auth-form">
        <label>
          <span>Username</span>
          <input id="api-auth-username" type="text" autocomplete="username" required />
        </label>
        <label>
          <span>Password</span>
          <input id="api-auth-password" type="password" autocomplete="current-password" required />
        </label>
        <div class="api-auth-error" data-auth-error></div>
        <button type="submit">Unlock</button>
      </form>
    </div>
  `;
  return overlay;
}

async function getAuthStatus() {
  try {
    return await apiFetch("/api/auth/status");
  } catch (err) {
    return null;
  }
}

let authInitPromise = null;

export function initAuth() {
  if (authInitPromise) return authInitPromise;

  authInitPromise = (async () => {
    const status = await getAuthStatus();
    if (status && status.authenticated) {
      resolveAuthReady(status);
      return status;
    }

    const overlay = buildAuthOverlay();
    document.body.appendChild(overlay);
    overlay.classList.add("is-active");
    document.body.classList.add("auth-locked");

    const form = overlay.querySelector("#api-auth-form");
    const usernameInput = overlay.querySelector("#api-auth-username");
    const passwordInput = overlay.querySelector("#api-auth-password");
    const errorEl = overlay.querySelector("[data-auth-error]");
    usernameInput.focus();

    return new Promise((resolve) => {
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        errorEl.textContent = "";
        const username = usernameInput.value.trim();
        const password = passwordInput.value.trim();
        if (!username || !password) {
          errorEl.textContent = "Enter username and password.";
          return;
        }
        try {
          await apiFetch("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ username, password })
          });
          overlay.classList.remove("is-active");
          document.body.classList.remove("auth-locked");
          overlay.remove();
          resolveAuthReady({ authenticated: true, user: { username } });
          resolve({ authenticated: true, user: { username } });
        } catch (err) {
          errorEl.textContent = "Login failed. Check your credentials.";
        }
      });
    });
  })();

  return authInitPromise;
}
