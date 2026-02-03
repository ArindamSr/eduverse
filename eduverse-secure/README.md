# Eduverse Secure (Frontend + Backend)

This folder is a secure version of your student app. API keys are removed from the frontend and moved into a dedicated Node.js backend with session-based login.

## What changed

- Frontend is in `eduverse-secure/frontend/edust.htm`.
- Backend is in `eduverse-secure/backend/` and proxies all API calls.
- API keys live in `.env` (not in the HTML).
- Frontend JS/CSS is split into modules in `eduverse-secure/frontend/js/`.

## Setup (Windows)

1. Open a terminal in `eduverse-secure/backend`.
2. Ensure `.env` has your real keys plus `SESSION_SECRET`, `APP_USER`, and `APP_PASSWORD` (already created for you).
3. Install and run:

```powershell
npm install
npm run dev
```

4. Open `http://localhost:5050/` in your browser.

If your backend runs on a different URL or port, update:

`eduverse-secure/frontend/config.js`

Login is required before the AI tools work. Use the credentials in `.env`.

## Notes on Firebase keys

The Firebase web config inside `edust.htm` is not a secret (it is meant to be public). Security is enforced by Firebase Auth and Firestore/Storage rules, not by hiding the config.

## Production deployment

- Deploy the backend to a server (Render, Railway, VPS, etc.).
- A ready Dockerfile is in `eduverse-secure/Dockerfile`.
- Render users can use `eduverse-secure/render.yaml` and set the environment variables in Render.
- After deploy, open your public URL and the frontend will use the same origin automatically.

## Firebase Hosting + Cloud Run (recommended)

This setup keeps the frontend on Firebase Hosting and runs the Node backend on Cloud Run. The Firebase rewrite forwards `/api/*` to Cloud Run, so session cookies stay same-origin and work reliably.

1. Update `firebase.json` with your Cloud Run service name + region if different.
2. Update `.firebaserc` with your Firebase project ID.

### Deploy Cloud Run

```powershell
gcloud auth login
gcloud config set project YOUR_FIREBASE_PROJECT_ID
gcloud services enable run.googleapis.com cloudbuild.googleapis.com

gcloud builds submit --tag gcr.io/YOUR_FIREBASE_PROJECT_ID/eduverse-backend ./eduverse-secure

gcloud run deploy eduverse-backend `
  --image gcr.io/YOUR_FIREBASE_PROJECT_ID/eduverse-backend `
  --region us-central1 `
  --allow-unauthenticated `
  --set-env-vars NODE_ENV=production,SESSION_SECRET=change_me,APP_USER=admin,APP_PASSWORD=change_me,GEMINI_API_KEY=your_key,GOOGLE_TTS_API_KEY=your_key,ELEVENLABS_API_KEY=your_key,NASA_API_KEYS=key1,key2,YOUTUBE_API_KEYS=key1,key2
```

### Deploy Firebase Hosting

```powershell
npm install -g firebase-tools
firebase login
firebase use YOUR_FIREBASE_PROJECT_ID
firebase deploy --only hosting
```

Notes:
- Sessions are stored in memory. Cloud Run can restart instances, which will log users out. For production, add a persistent session store (Redis/Firestore).
- After deploy, open your Firebase Hosting URL; the frontend will call `/api/*` via the rewrite.

