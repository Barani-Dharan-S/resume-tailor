# Resume Tailor

Standalone static web app for **Barani Dharan S** (Java Backend Developer, Bengaluru, TCS BaNCS).
Paste a job description and get, instantly in the browser:

- **Fit score /100** from weighted keyword matching
- **Matched skills** tagged `production` / `project` / `learning`
  - Spring Boot and microservices count as **production**
  - Kafka (and Redis, Docker, Kubernetes, AWS, OAuth2, Resilience4j, system design) count as **learning**
- **Gaps** — recognised JD keywords outside the profile
- **Risk flags** — experience stretch, notice period (profile: 60 days, negotiable 30–60),
  location (Bengaluru), salary band (expectation: 14 LPA+), learning-skill demands
- **Tailored output** — one-page ATS headline, summary, skills line, resume bullets,
  cover note, and interview prep topics
- **Copy** any section (or all) and **download** a `.txt` version
- **Saved history** in `localStorage` (this browser only, max 50 versions)

No external APIs, no tracking, no build step. Plain HTML/CSS/JS.

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy via GitHub Actions → GitHub Pages

`.github/workflows/deploy.yml` deploys this folder to GitHub Pages on every push to `main`
(and on manual `workflow_dispatch`), using `actions/configure-pages`,
`actions/upload-pages-artifact`, and `actions/deploy-pages`.

One-time repo setup:

1. Push this folder's contents to a GitHub repository (branch `main`).
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push (or run the workflow manually from the **Actions** tab).
4. The site URL appears in the workflow run / Settings → Pages
   (typically `https://<username>.github.io/<repo>/`).

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Styling (dark, mobile-friendly) |
| `app.js` | Profile, keyword dictionary, scoring, risk flags, generation, history |
| `.github/workflows/deploy.yml` | GitHub Pages deployment |

## Customising the profile

Edit `PROFILE`, `SKILLS`, and `GAP_KEYWORDS` at the top of `app.js`.
Each skill has a `category` (`production` = full weight, `project` = 0.75, `learning` = 0.4),
`aliases` for JD matching, and a `prep` line used in interview topics.

## Optional: Sync from Unified Memory

Open **My profile** → paste your Unified Memory API key → **Sync from Unified Memory**.
It fetches `GET https://unified-memory.onrender.com/list` with header `X-API-Key`
and updates salary, notice, location and production/learning skill categories if present.
The key is stored only in this browser's `localStorage` (never in this repo);
use **Forget key** to remove it. Without a key, or if sync fails, the built-in
profile is used. Get the key from Render → `unified-memory` service → Environment
(`UNIFIED_MEMORY_API_KEY`).
