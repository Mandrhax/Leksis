# 🧠 Leksis

**AI-powered translation & rewriting — on-premise, no cloud dependency.**

Leksis is a self-hosted, all-in-one platform for text translation, document processing, OCR, and AI-assisted rewriting. Built for organizations that need powerful language tools **without sending data to the cloud**.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-18-336791?logo=postgresql&logoColor=white)
![Caddy](https://img.shields.io/badge/Caddy-v2-00ADD8?logo=caddy&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![Ollama](https://img.shields.io/badge/Ollama-local_LLM-black)
![OpenAI API](https://img.shields.io/badge/OpenAI--compatible-vLLM_%C2%B7_LM_Studio_%C2%B7_llama.cpp-412991)

**Contents** — [Highlights](#-highlights) · [Features](#-features) · [Quick start](#-quick-start) · [AI engines](#-ai-engines) · [Managing your installation](#-managing-your-installation) · [Configuration](#-configuration) · [Architecture](#-architecture) · [Security](#-security--privacy) · [Troubleshooting](#-troubleshooting) · [Development](#-development) · [What's new](#-whats-new)

---

## ✨ Highlights

- **Four tools, one appliance** — text translation, document translation, OCR, and AI rewriting
- **Your choice of AI engine** — Ollama (container on the server, or another server) **or any OpenAI-compatible API** such as vLLM, LM Studio or llama.cpp
- **Private by default** — an AI server outside your private network is blocked until an administrator explicitly allows it
- **Guided installer** — a single command sets up Docker, GPU drivers, the database, HTTPS and the AI models, with a terminal UI, backups and one-command updates with automatic rollback
- **Full admin web UI** — branding, models, users, glossaries, tones, limits, audit log and live service health
- **Multilingual UI** — English, German, French and Italian

---

## 📚 Features

### 📝 Text Translation
Translate free text between dozens of languages with automatic source detection. Supports formality control (formal / informal) when translating from English, and instant **source ↔ target swap** with re-translation. The result stays editable and reusable.

### 📄 Document Studio
Upload a full document and get a translated version — structure preserved. Supports **PDF, DOCX, TXT, and CSV**. Text extraction and translation happen entirely server-side, with segment-level fidelity via structured `|||` separators. Scanned PDFs are read page by page with a vision model.

### 🖼️ OCR & Image Translation
Extract text from scanned documents, screenshots, or photos using a **vision model**. Tables are rendered in Markdown, and stats (detected language, word count) are shown. The extracted text can immediately be routed to the translation engine in a single workflow.

### ✍️ AI Rewriting
Rewrite or proofread any text in its original language. Choose between **Rewrite** (full reformulation) and **Correct only** (grammar & spelling). Pick a tone — up to 6 fully configurable styles with multilingual labels — and control output length (Shorter / Keep / Longer). Glossary integration ensures consistent terminology.

### 🛠️ Admin panel
| Section | What you can do |
|---|---|
| **Dashboard** | Live health of the AI engine, PostgreSQL and Caddy, usage and activity at a glance |
| **Settings** | Identity, appearance (logo, colors, background), features & limits, AI tones, access, maintenance mode, global banner |
| **Services → AI** | Choose the AI engine, server URL, API key and models; test the connection; download / delete / preload models (Ollama) |
| **Services → PostgreSQL / Caddy** | PostgreSQL live metrics; Caddy **access mode** (HTTP / HTTPS with a domain / behind a reverse proxy), certificate status and live reload |
| **Glossary** | Named glossaries with language pairs, CSV import / export, per-user toggles |
| **Users** | User list and admin roles |
| **Usage** | AI usage statistics, filterable, CSV export, purge |
| **Audit** | Paginated journal of every significant admin action |
| **Backup** | Export / import of the whole configuration (JSON) |

---

## 🚀 Quick Start

### Requirements

| Requirement | Minimum |
|---|---|
| OS | Ubuntu 22.04 / Debian 12 / Debian 13 (bare-metal or VM), run as **root** |
| CPU | 4 cores |
| RAM | 8 GB (16 GB recommended for local LLM inference) |
| Disk | 40 GB free with a local Ollama (model storage varies) — 15 GB with a remote AI engine |
| Docker | ≥ 24.0 with Compose plugin ≥ 2.20 (installed by the script if missing) |
| AI engine | Ollama ≥ 0.4 (container or existing server) **or** any OpenAI-compatible API |
| Network | Internet access during install (Docker images, model download) |

> A GPU is optional — CPU inference works but is much slower. NVIDIA and AMD are detected automatically (local Ollama only). With a remote AI engine, the Leksis machine needs no GPU at all.

### Install

```bash
bash <(curl -fsSL https://raw.githubusercontent.com/Mandrhax/Leksis/v1.12.0-beta.2/install.sh)
```

> ⚠️ Use `bash <(curl ...)` — **not** `curl ... | bash`. The installer is interactive.

The installer:

1. checks the system (OS, CPU, RAM, disk, ports, DNS) and asks its questions **before changing anything** — paths, how users reach Leksis (HTTP / HTTPS domain / behind a reverse proxy), admin account, AI engine, models, database password;
2. shows a summary, then installs Docker and GPU drivers if needed, clones the release, generates the secrets and the `.env`, builds and starts the containers (with progress bars);
3. pulls the AI models when they are missing, creates the admin user and tests the application.

A small terminal-UI helper ([gum](https://github.com/charmbracelet/gum), pinned and checksum-verified) is downloaded for the menus. If it cannot be (no internet, unsupported CPU) or you pass `--no-tui`, the installer falls back to plain-text prompts. If a NVIDIA driver installation requires a reboot, re-run the installer afterwards: it offers to **resume** with your saved answers.

### First sign-in

Open the URL shown at the end of the installation and enter the admin e-mail you gave. Leksis uses **OTP authentication without an e-mail relay**: the code is displayed inline on the sign-in page (on-premise design). Then head to **Admin** (`/admin`) to set branding, glossaries and limits.

---

## 🤖 AI engines

Leksis uses **one AI engine for all three AI features** (translation, rewriting, OCR). Choose it during installation, with `leksis config`, or in **Admin → Services → AI**.

| Engine | Where it runs | What the admin can do |
|---|---|---|
| **Ollama — local** | container on the Leksis server (GPU auto-detected) | download / delete models, preload into VRAM, unload |
| **Ollama — remote** | an Ollama server you already run | same as above, on that server |
| **OpenAI-compatible API** | vLLM, LM Studio, llama.cpp, LocalAI, OpenRouter, OpenAI… | pick among the models the API serves; optional API key |

### Ollama

- The installer proposes `translategemma:27b` / `12b` / `4b` for translation (the OCR and rewrite models default to the same model — change them freely). With a small GPU, choose a smaller size.
- **Remote Ollama** must listen on the network (`OLLAMA_HOST=0.0.0.0`). Its API has **no authentication** — keep it on a trusted network. An Ollama on the *same* host as Leksis (`http://localhost:11434`) is reached through `host.docker.internal`.
- Missing models can be downloaded by the installer (progress bar) or from the admin (**Download and use** on a model that is not installed yet).

### OpenAI-compatible API

- Enter the API **base URL** (e.g. `http://192.168.1.50:8000/v1` — a bare `http://host:8000` is completed with `/v1`) and, if the server needs one, an **API key**.
- Models are the ids returned by `GET /v1/models`; nothing is downloaded by Leksis. For the OCR, serve a **vision-capable** model.
- The API key is stored **encrypted (AES-256-GCM)**, is never sent back to the browser, never written to the audit log and never exported. Changing the server address drops the saved key so it cannot be sent to another host by mistake.
- Prompts are sent as chat messages. Some models depend on a specific chat template (TranslateGemma on vLLM, for instance) — compare the output quality with Ollama before relying on it.

### Private by default

An AI server **outside your private network** (public IP or domain) is **blocked**: saving such a URL is refused and requests are rejected until an administrator ticks **Allow servers outside the private network** in *Admin → Services → AI*. Doing so means your users' texts leave your network. Private addresses (`10.x`, `172.16–31.x`, `192.168.x`, loopback, `100.64/10`, `.local` / `.lan` / `.internal` names and single-label Docker names) are always allowed.

### Default models

| Model | Role |
|---|---|
| `translategemma:27b` | Text & document translation |
| `maternion/LightOnOCR-2:latest` | OCR — vision-based text extraction |
| `qwen2.5:14b` | AI rewriting & correction |

---

## 🧰 Managing your installation

After the first install, the script is available everywhere as **`leksis`** (run as root). Without argument it opens an interactive menu.

| Command | What it does |
|---|---|
| `leksis install` | Full guided installation on a fresh server |
| `leksis update` | Backs up, switches to the latest release, rebuilds the selected components and **rolls back automatically** if the app does not come back healthy |
| `leksis status` | Version, URL, containers, AI engine and models, disk usage, recent logs |
| `leksis config` | Change the AI engine (local Ollama ↔ remote Ollama ↔ OpenAI-compatible API), models, Ollama runtime settings, PostgreSQL version |
| `leksis logs [service]` | Follow the logs of `app`, `caddy`, `postgres` or `ollama` |
| `leksis backup` | Database + uploaded logo/background + `.env` → `<install dir>/backups/` (the 7 most recent are kept) |
| `leksis restore [file]` | Restore a backup (typed confirmation; a safety backup of the current state is taken first) |
| `leksis uninstall` | Clean removal; asks whether to keep the data volumes and keeps a copy of your backups in `/var/backups/leksis` |

Options for every command: `-y/--yes` (never ask), `--answers FILE`, `--dir DIR`, `--no-tui`, `-h/--help`, `-V/--version`.

### Updates

`leksis update` fetches the release tags, shows the current and latest versions, lets you pick the components to update (`app`, `caddy`, `postgres`, `ollama`, models), takes a backup, then applies them. New images are really pulled, and if the application is unhealthy afterwards, the previous version is restored (the pre-update backup is kept). Existing installations are migrated automatically (`.env` keys, AI engine settings).

### Release channels

Installations follow the **stable** channel (tags `vX.Y.Z`). To test pre-releases (`vX.Y.Z-beta.N`), install from a beta tag, or set `LEKSIS_CHANNEL=beta` — a beta installation follows the betas, then the next stable release. Try betas on a separate machine, never on production.

### Unattended install

```bash
cat > answers.env <<'EOF'
LEKSIS_APP_HOST=leksis.example.com
LEKSIS_ADMIN_EMAIL=admin@example.com
LEKSIS_AI_MODE=openai                    # local | remote | openai
LEKSIS_AI_URL=http://192.168.1.50:8000/v1
LEKSIS_AI_API_KEY=sk-...                 # optional
EOF
sudo ./install.sh --yes --answers answers.env install
```

Every question has an answer key (`LEKSIS_<KEY>`): `INSTALL_DIR`, `REPO_URL`, `APP_HOST`, `ADMIN_EMAIL`, `ADMIN_NAME`, `AI_MODE`, `AI_URL`, `AI_API_KEY`, `GPU_VENDOR`, `AI_MODEL`, `AI_OCR_MODEL`, `AI_REWRITE_MODEL`, `POSTGRES_PASSWORD`, … — see `./install.sh --help` (the former `LEKSIS_OLLAMA_MODEL` / `_OCR_MODEL` / `_REWRITE_MODEL` keys are still accepted). Destructive commands still require their typed confirmation (`LEKSIS_CONFIRM_DELETE=DELETE`, `LEKSIS_CONFIRM_RESTORE=RESTORE`). The install log is written to `/var/log/leksis-install.log`.

### GPU support

`install.sh` detects NVIDIA and AMD GPUs (local Ollama only), installs the drivers / container toolkit when needed and selects the right compose overlay. To use one manually, layer it on top of the base file:

```bash
docker compose -f docker-compose.yml -f docker-compose.nvidia.yml up -d   # NVIDIA
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up -d      # Generic NVIDIA GPU
docker compose -f docker-compose.yml -f docker-compose.amd.yml up -d      # AMD (ROCm)
```

---

## 🔧 Configuration

`install.sh` generates the `.env` for you (`chmod 600`). To configure manually, copy `.env.production.example` to `.env` and fill in the values.

| Variable | Purpose |
|---|---|
| `COMPOSE_PROJECT_NAME` / `COMPOSE_FILE` / `COMPOSE_PROFILES` | Compose project, GPU overlay, and `ollama` to run the local Ollama container (empty = no container) |
| `POSTGRES_PASSWORD` / `POSTGRES_VERSION` / `DATABASE_URL` | PostgreSQL account and version (changing the major version needs a data migration) |
| `AUTH_SECRET` / `NEXTAUTH_URL` | Session signing (`openssl rand -base64 32`); `NEXTAUTH_URL` should stay **empty** (the public address is detected) — set it only to pin one fixed address |
| `CADDY_HOST` | `:80` = HTTP or behind a reverse proxy; a domain name = HTTPS via Let's Encrypt (managed from the admin / `leksis config`) |
| `ENCRYPTION_KEY` | AES-256-GCM key, 64 hex characters (`openssl rand -hex 32`) — needed to read encrypted settings, **keep it in your backups** |
| `AI_PROVIDER` / `AI_BASE_URL` / `AI_API_KEY` | AI engine: `ollama` or `openai`, server URL, optional API key |
| `AI_MODEL` / `AI_OCR_MODEL` / `AI_REWRITE_MODEL` | The three model ids (whatever the engine). Formerly `OLLAMA_MODEL` / `OLLAMA_OCR_MODEL` / `OLLAMA_REWRITE_MODEL` — `leksis update` renames them in your `.env` |
| `OLLAMA_IMAGE` / `OLLAMA_KEEP_ALIVE` / `OLLAMA_SCHED_SPREAD` / `OLLAMA_MAX_LOADED_MODELS` | Local Ollama container only (`-1` / `true` / `3` by default) |

Everything else — branding, features, limits, tones, glossaries, Caddy host, `NEXTAUTH_URL`, and the AI engine itself — is managed from the **Admin panel** at `/admin`. Once you save the AI engine in the admin, the admin's settings take precedence over the `.env` values (`leksis config` keeps both in sync).

---

## 🧱 Architecture

```
Internet / your reverse proxy
        │  :80 / :443
   ┌────▼─────┐      ┌──────────────┐      ┌───────────────────────────────┐
   │  Caddy   │─────▶│  Next.js app │─────▶│  AI engine                    │
   └──────────┘      │  (:3000)     │      │  Ollama  or  OpenAI-compat API│
                     └──────┬───────┘      └───────────────────────────────┘
                            │
                     ┌──────▼───────┐
                     │ PostgreSQL   │
                     └──────────────┘
```

Leksis runs as **3 or 4 containers** (the Ollama one is optional) on an isolated Docker network (`leksis-net`):

| Container | Image | Role | Exposed ports |
|---|---|---|---|
| `leksis-caddy` | `caddy:2-alpine` | Reverse proxy — only public entry point | 80, 443 |
| `leksis-app` | `leksis-app` (built locally) | Next.js application | internal only |
| `leksis-postgres` | `postgres:${POSTGRES_VERSION}-alpine` | Database | internal only |
| `leksis-ollama` *(optional)* | `ollama/ollama:latest` | LLM inference — absent with a remote engine | internal only |

The app container is **never directly exposed** — all traffic flows through Caddy. Caddy's admin API (port 2019) is reachable only within the Docker network, which lets the admin panel hot-reload the proxy configuration without restarting anything. Persistent data lives in named volumes: `postgres_data`, `ollama_data`, `leksis_uploads`, `caddy_data`.

The browser **never talks to the AI engine**: every request goes through the Next.js API layer, which isolates all AI calls behind one provider abstraction (`src/lib/llm/`).

### Access: HTTP, HTTPS or behind a reverse proxy

Leksis detects its own public address from the request headers, so **there is no URL to configure** — you only choose how Caddy is reached. Pick it during installation, in **Admin → Services → Caddy** or with `leksis config` (they all change the same settings, applied live):

| Mode | When to use it | Requirements |
|---|---|---|
| **HTTP** | Intranet, quick start, testing | none — `http://<server address>` |
| **HTTPS with a domain name** | Leksis is reachable from the internet, or by name on your network | a DNS record (A / AAAA) pointing the domain to this server, ports 80 **and** 443 reachable; the certificate is issued automatically by Let's Encrypt |
| **Behind a reverse proxy** | Nginx Proxy Manager, Traefik, another Caddy… already handles your HTTPS | the proxy forwards to `http://<server>:80`, keeps the original `Host` header and sends `X-Forwarded-Proto` |

**Going from HTTP to HTTPS** takes two steps: create the DNS record for your domain, then in *Admin → Services → Caddy* choose *HTTPS with a domain name*, type the domain and save (or `leksis config` → *Change how users reach Leksis*). The same page shows the certificate status until it is issued. While you set it up, *Keep HTTP access by IP address* (on by default) keeps this page reachable even if the certificate cannot be issued yet — turn it off once HTTPS works.

**Behind a reverse proxy** — no extra option to set in the proxy beyond the three points above (Nginx Proxy Manager: point the host to the server's IP and port 80, enable *SSL*, and leave *Websockets* off — it is not needed). A proxy on a private network is trusted automatically; if yours has a public address, add it in the *Proxy address* field so its forwarded headers are honoured. Nothing needs to be entered as `NEXTAUTH_URL`: leave it empty unless you want to pin one fixed address.

---

## 🔐 Security & privacy

- **No cloud by default** — with Ollama or an API on your own network, texts never leave your infrastructure
- **External AI servers blocked** unless an admin explicitly allows them (see [AI engines](#-ai-engines))
- **Reverse proxy** — the app container is never directly exposed; only ports 80/443 are bound to the host
- **OTP authentication** — no passwords stored; codes are shown inline (no e-mail relay required)
- **AES-256-GCM** — database credentials and the AI API key are encrypted at rest; the key is never returned to the browser, exported or logged
- **Server-only AI calls** — the AI engine is never reachable from the browser
- **Admin guard** — every admin route and page enforces role-based access
- **Audit log** — every significant action is recorded (secrets are redacted)
- **Secrets** — the installer generates `AUTH_SECRET` and `ENCRYPTION_KEY`; the `.env` is `chmod 600`, and backups (which contain it) are `chmod 600` too

---

## 🩺 Troubleshooting

| Symptom | What to check |
|---|---|
| Something failed during install | `/var/log/leksis-install.log`; re-run the installer — it resumes with saved answers |
| The site does not answer | `leksis status`, then `leksis logs app` / `leksis logs caddy` |
| HTTPS certificate not issued | The domain must resolve to the server and ports 80 and 443 must be reachable from the internet; Admin → Services → Caddy shows the certificate status, and `leksis logs caddy` the details |
| Redirects to the server IP, sign-in loop or wrong redirects behind a proxy | A pinned `NEXTAUTH_URL` (older installs) overrides the detected address: run `leksis config` (it offers to remove it) or `leksis update`. Also make the proxy forward the original `Host` and `X-Forwarded-Proto`, and choose *Behind a reverse proxy* in Admin → Services → Caddy (add the proxy address if it is not on a private network) |
| "AI server unreachable" | Admin → Services → AI → *Test connection*. A remote Ollama must listen on the network (`OLLAMA_HOST=0.0.0.0`) |
| Saving the AI server is refused | The address is outside your private network — tick *Allow servers outside the private network* if that is intended |
| A model is "not listed by the server" | With an OpenAI-compatible API, use the exact id returned by `/v1/models` |
| Translation quality differs between engines | Chat templates differ per server and model — compare Ollama and the API on the same text |
| The NVIDIA driver installation asked for a reboot | Reboot, then re-run `leksis install` (or the one-liner) and accept to resume |
| An update failed | The previous version is restored automatically; the pre-update backup is in `<install dir>/backups/` (`leksis restore`) |

---

## 💻 Development

```bash
npm install
npm run dev      # → http://localhost:3000
npm run build    # production build check
```

Copy your AI engine settings into `.env.development.local` (e.g. `AI_PROVIDER=ollama`, `AI_BASE_URL=http://localhost:11434`, the three `OLLAMA_*_MODEL` ids) and a PostgreSQL `DATABASE_URL` (the schema is in `docker/init-schema.sql`). Releases are tagged `vX.Y.Z` (stable) or `vX.Y.Z-beta.N` (pre-release); `main` is stable, heavier work happens on `dev`.

### Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) + React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (CSS-first `@theme`) |
| AI backend | Ollama (`/api/generate`) or any OpenAI-compatible API (`/v1/chat/completions`) — local or remote |
| Database | PostgreSQL 18 via `pg` |
| Reverse proxy | Caddy v2 — HTTP/HTTPS, hot reload via admin API |
| Auth | next-auth v5 — OTP e-mail-free login |
| Encryption | AES-256-GCM |
| Validation | zod |
| Document parsing | `pdf-parse`, `mammoth`, `@napi-rs/canvas` |
| Containerization | Docker + Docker Compose |

---

## 🌍 Internationalization

The Leksis UI is fully translated in **4 languages**:

| 🇬🇧 English | 🇩🇪 Deutsch | 🇫🇷 Français | 🇮🇹 Italiano |
|---|---|---|---|

Users switch the UI language instantly with the language selector — the preference is saved locally. Translation targets cover **dozens of languages** with alphabetically sorted dropdowns and starred favorites.

---

## 🎉 What's new

### v1.12.0-beta.2
**Security update + hardening.** Upgrades Next.js to 16.4.6, resolving the November 2026 Next.js security advisories (cross-user/cross-tenant `use cache` disclosure, reverse-proxy response injection, and related issues). Also hardens the TypeScript config (`noUnusedLocals`/`noUnusedParameters`) and adds tests for the crypto module (AES-GCM round-trip, IV uniqueness, tamper detection).

### v1.12.0-beta.1
**Beta: optional glossary groups.** Several glossaries (typically one per language pair) can now share a group name, e.g. "Watch industry". Users see and toggle one entry per group in Settings instead of every individual glossary; the admin glossary list still manages each one (and its terms) individually, shown under the group. Edit an existing glossary's name, description or group from Admin → Glossary.

### v1.11.2
**Fixes Caddy admin API errors seen after every update.** `admin 0.0.0.0:2019` had no explicit `origins`, so Caddy derived its allow-list from the listen address itself — which nothing ever connects to. This caused "Caddy configuration could not be refreshed" on every `leksis update`, and silent 403s on the app's own Services → Caddy → Monitoring calls. Both are fixed; the Caddy version shown on that page is now a hardcoded value (Caddy hides it from clients by default) instead of a sniff that never found anything. An already-running instance keeps its locked-down Caddy admin state across restarts (Caddy's `--resume`) and needs a one-time manual unstick; a fresh install or new deploy is unaffected.

### v1.11.1
**Hotfix: slow translations on large glossaries.** A glossary term's matching pattern was recompiled on every single translation, document or rewrite request instead of once. With a few thousand terms, this could add several seconds of delay per request. Update recommended for any installation with a large glossary.

### v1.11.0
**Security hardening (update recommended), Word documents translated with their layout, faster documents.** Two small **database migrations** (`007-auth-hardening`, `008-glossary-term-index`): `leksis update` takes a backup first and applies them. Between the app restart and the migration, signing in with a code fails for a few seconds; sign-in codes requested before the update are no longer valid (request a new one).
- **Security**:
  - On a local network, any computer could choose the address seen by the rate limits (sign-in codes, password attempts). Caddy now trusts forwarded headers only in "behind a reverse proxy" mode, and `leksis update` reloads it with the new configuration. Behind Nginx Proxy Manager or Traefik, make sure the access mode is "proxy" (Admin → Services → Caddy); if Cloudflare is in front of that proxy, also add [Cloudflare's IP ranges](https://www.cloudflare.com/ips/) to "Proxy address"
  - Requests sent by another site with a signed-in user's cookie (another intranet application, for example) are refused
  - The sign-in page could redirect to another site after signing in
  - The stored SMTP password no longer follows a change of server or account; importing a configuration file no longer keeps the AI key for another server
  - Sign-in codes are stored as a hash, invalidated after 5 wrong guesses, and limited per address too
  - Email verification asks for the password chosen at sign-up, so someone else cannot register your address with their password; admin approval shows that the address was not verified
  - Single sign-on: an account is bound to its identity provider account on first sign-in, then never matched by email again
  - Oversized PDF pages and "zip bomb" Word files are refused instead of exhausting the server's memory
- **Word documents keep their layout**: a translated DOCX is the original file with the text replaced — styles, fonts, colours, images, tables, headers and footers. Bold or italic words in the middle of a sentence take the formatting of the start of their paragraph
- **Documents**:
  - Translated several parts at a time, with live progress ("Translating — 3 of 7 parts"). With Ollama, set `OLLAMA_NUM_PARALLEL` on the Ollama server so it actually serves them at once
  - PDF lines rejoined into paragraphs before translation; PDF reading fixed in the container (fonts and scanner image decoders JBIG2 / JPEG 2000 were missing)
  - CSV files translated cell by cell and downloaded as CSV; numbers, dates and amounts are never sent to the model
  - Formal / informal choice ("As in the original" by default), also for "Extract & translate", which now uses the glossary too
  - The detected source language is shown and used; download buttons show the format (TXT / CSV, DOCX)
  - A scanned PDF that the OCR model cannot read gets a clear message instead of "the file may be damaged"
- **No more failures after 5 minutes** on long documents or slow scanned pages; an AI engine that stops answering is abandoned after 3 minutes without output (`LEKSIS_AI_IDLE_TIMEOUT_SEC`)
- **Text tab**: the finished translation can be edited before copying; the next paragraph of a long text is translated while the current one is shown
- **Interface**: error messages in your language; the language list works with the keyboard; help and feedback windows keep the keyboard focus; pages open directly in your language and load less JavaScript; OCR results appear as they are read
- **Lighter and faster updates**: smaller application image, Docker build cache kept between updates, and a ready-built image downloaded for each release when available (from the next update on — the first update to 1.11.0 still builds on the server)

### v1.11.0-beta.2
**PDF fixes found while testing beta.1.** No database migration.
- **PDF reading**: the application image now contains pdfjs's font data and its decoders for scanner images (JBIG2, JPEG 2000). Without them, reading some PDFs failed in the container
- **Scanned PDFs** (images, no text) need an AI model that can read images for OCR (for example `gemma3:12b` or `qwen2.5vl:7b` as the OCR model). When the model cannot read them, the message now says so, instead of "the file may be damaged or protected"
- **Document tab**: the download buttons show the format (TXT / CSV, DOCX) next to the icon
- **Tips**:
  - Behind a reverse proxy that is itself behind Cloudflare (Cloudflare → Nginx Proxy Manager → Leksis), add [Cloudflare's IP ranges](https://www.cloudflare.com/ips/) to "Proxy address" (Admin → Services → Caddy) so the rate limits see the real visitor address
  - With Ollama, `OLLAMA_NUM_PARALLEL` on the Ollama server lets several requests run at once (documents are translated 3 parts at a time)

### v1.11.0-beta.1
**Security hardening, Word documents translated with their layout, faster documents.** Two small **database migrations** (`007-auth-hardening`, `008-glossary-term-index`): `leksis update` takes a backup first and applies them. Between the app restart and the migration, signing in with a code fails for a few seconds; sign-in codes requested before the update are no longer valid (request a new one).
- **Security** (update recommended):
  - On a local network, any computer could choose the address seen by the rate limits (sign-in codes, password attempts). Caddy now trusts forwarded headers only in "behind a reverse proxy" mode. `leksis update` reloads Caddy with the new configuration. If Leksis sits behind Nginx Proxy Manager or Traefik, make sure the access mode is "proxy" (Admin → Services → Caddy)
  - Requests sent by another site with a signed-in user's cookie (another intranet application, for example) are refused
  - The sign-in page could redirect to another site after signing in
  - The stored SMTP password no longer follows a change of server or account, and importing a configuration file no longer keeps the AI key for another server
  - Sign-in codes: stored as a hash, invalidated after 5 wrong guesses, attempts also limited per address
  - Email verification now asks for the password chosen at sign-up, so someone else cannot register your address with their password. Admin approval shows that the address was not verified
  - Single sign-on: an account is bound to its identity provider account on first sign-in, then never matched by email again
- **Word documents keep their layout**: a translated DOCX is the original file with the text replaced (styles, fonts, colours, images, tables, headers and footers). Bold or italic words in the middle of a sentence take the formatting of the start of their paragraph
- **Documents**:
  - Translated in parallel, with live progress ("Translating — 3 of 7 parts")
  - PDF lines rejoined into paragraphs before translation (better sentences)
  - CSV files translated cell by cell and downloaded as CSV
  - Numbers, dates and amounts are no longer sent to the model
  - Formal / informal choice ("As in the original" by default), also for "Extract & translate"
  - The detected source language is shown and used
- **No more failures after 5 minutes** on long documents or slow scanned pages; an AI engine that stops answering is abandoned after 3 minutes without output (`LEKSIS_AI_IDLE_TIMEOUT_SEC`)
- **Text tab**: the finished translation can be edited before copying; the next paragraph of a long text is translated while the current one is shown
- **Interface**:
  - Error messages are now in your language
  - The language list works with the keyboard only
  - Help and feedback windows keep the keyboard focus
  - Pages open directly in your language (no English flash) and load less JavaScript
- **Lighter and faster updates**:
  - Smaller application image (duplicate PDF libraries removed)
  - Docker build cache kept between updates
  - When a ready-built image is published for a release, `leksis update` downloads it instead of building on the server (falls back to building otherwise)
- **Memory safety**: oversized PDF pages and "zip bomb" Word files are refused instead of exhausting the server's memory

### v1.10.0
**Faster text translation with far fewer AI calls, automatic formal / informal, update notices — and security updates (update now).** One small **database migration** (`006-usage-log-tracking`, adds five columns to the usage log): `leksis update` takes a backup first and applies it. Between the app restart and the migration, usage log entries fail to be written (requests are not affected).
- **Security**: zod 4.6.7 (GHSA-mrhx-c7xc-m3w5, high: memory exhaustion on oversized input), nodemailer 10.2.1 (three address-parser flaws, used for SMTP), Next.js 16.4.3. `leksis update` now **refreshes the Caddy, PostgreSQL and Ollama images by default** — until now only the application was selected, so their security fixes (Caddy 2.11.x, PostgreSQL 18.4, Ollama CVE-2026-7482) never arrived unless ticked. Run `leksis update` and keep them selected
- **Translates when you pause**: typing waits for a pause (1 s by default); pasting, dictation, the Translate button, the new **Ctrl+Enter** shortcut and a language or tone change translate at once. A new edit cancels the translation in progress immediately; the previous result stays on screen, dimmed, until the new one arrives
- **Only changed paragraphs go to the model**: a text with several paragraphs is translated paragraph by paragraph (each with the previous one as context), and each finished paragraph is kept. Editing one paragraph, or typing while a long text is being translated, only re-sends what changed — finished paragraphs appear instantly. Recent translations are kept in the server's memory, per user, for 30 minutes (never on disk)
- **Nothing useless is sent**: not the same text again, not under 3 characters, not under 20 characters while typing with auto-detect, not into the same language (French → French (Switzerland)) — a message is shown instead
- **Formal / informal for every source language, chosen automatically**: the toggle works whenever the target language makes the distinction (greyed out towards English). It follows your text — "tu" / "vous", "du" / "Sie", "tu" / "Lei", "tú" / "usted", "jij" / "u" — shown as "Detected in the text"; a click overrides it until you start a new text. Otherwise the admin default applies
- **"New version available" on the admin dashboard** (Leksis card), with the command to run and a link to the release notes, following your channel (stable or beta). The server reads the public list of Leksis releases on GitHub once a day; nothing about your installation is sent. Switch: Settings → General; the privacy policy mentions it while it is on
- **All thresholds in Settings → Features & limits** (pause, minimum lengths, cache duration and size, context on/off)
- **More useful usage log**: what started each request (typing, paste, button…), how it ended (completed, cancelled, cache hit, skipped, error), characters really sent to the model, duration, and which requests belong to the same input. Languages are always codes (`fr`, `de-CH`), `n/a` where they do not apply. New columns at the end of the CSV export

### v1.10.0-beta.2
**Long texts no longer restart at every pause, and the dashboard tells you about new versions (beta).** No new database migration (beta.1's `006` is enough).
- **Typing no longer cancels a translation in progress**: it finishes (its paragraphs are kept), then only the latest version of your text is sent. On a long text, each pause used to restart the whole translation and nothing was ever shown. Pasting, the Translate button, a language or tone change and clearing still cancel at once
- **"New version available" on the admin dashboard** (Leksis card), with the command to run and a link to the release notes. A stable installation is only told about stable versions, a beta one about betas too
- The server reads the public list of Leksis releases on GitHub once a day; nothing about your installation is sent. Without Internet access the card says the check is not possible. Can be switched off in Settings → General; the privacy policy mentions it while it is on

### v1.10.0-beta.1
**Far fewer calls to the AI model from the Text tab (beta).** One small **database migration** (`006-usage-log-tracking`, adds five columns to the usage log): `leksis update` takes a backup first and applies it. Between the app restart and the migration, usage log entries fail to be written (requests are not affected).
- **Translates when you pause**: typing waits for a pause (1 s by default); pasting, dictation, the Translate button, the new **Ctrl+Enter** shortcut and a language or tone change translate at once. A new request cancels the previous one, which stops the model, and the previous translation stays on screen, dimmed, until the new one arrives
- **Nothing useless is sent**: not the same text again (spaces aside), not a text under 3 characters, not under 20 characters while typing with auto-detect, not a translation into the same language (French → French (Switzerland)), which now shows a message instead
- **Only changed paragraphs are retranslated**: after the first translation, editing one paragraph sends only that paragraph to the model, with the paragraph before it as context; unchanged paragraphs appear instantly. Recent translations are kept in the server's memory, per user, for 30 minutes (never on disk) — the privacy policy says so
- **All thresholds are in Settings → Features & limits** (pause, minimum lengths, cache duration and size, context on/off)
- **More useful usage log**: each entry now says what started the request (typing, paste, button…), how it ended (completed, cancelled, cache hit, skipped, error), how many characters really went to the model, how long it took, and which requests belong to the same input. Languages are always codes (`fr`, `de-CH`), `n/a` where they do not apply. The new columns are at the end of the CSV export
- To check on your model: if it translates the context paragraph too, turn off "Send the previous paragraph as context"

### v1.9.0
**Security update — update now — and a feedback inbox (tested through two betas).** One small **database migration** (`005-feedback`, creates two tables): `leksis update` takes a backup first and applies it. The feedback button and inbox fail briefly between the app restart and the migration.
- **Security: Next.js 16.4.2.** Fixes the vulnerabilities published on 22 October 2026, including two **critical unauthenticated remote code executions** (GHSA-673q-mjm6-r5xr in `use cache` functions, GHSA-2464-fhr4-w9xw in the image optimisation API) and a denial of service through Server Actions (GHSA-p3m5-59mp-jv5r). All earlier versions of Leksis are affected
- **"Report a problem or suggest an improvement"**: users send a message to the administrators — type (Problem, Improvement, **Translation** for a translation to improve or a glossary term to add or fix, or Other), text and up to 5 images (paste a screenshot with Ctrl+V, drop or pick files), with optional technical details (current tab, interface language, version, browser). No email needed
- Easy to find: **icon in the header** next to help, a link **at the bottom of the help window**, a link in the footer, and **"Report a translation problem" under each result**, which opens the form with the type already chosen. The result itself is never attached automatically
- Images are redrawn in the browser before sending (correct orientation, very large pictures scaled down, metadata such as a phone photo's location removed); the server accepts PNG, JPEG and WebP only and serves them to administrators only
- **Admin → Feedback**: an inbox with status (New, In progress, Done, Archived) and type filters, an internal note, full-size images and deletion. A badge in the admin menu and a banner on the dashboard show new messages; status changes and deletions are recorded in the audit log
- Can be switched off in Settings → Features & limits. Messages are deleted automatically after 365 days by default (Settings → General), are kept when the author's account is deleted, and are included in `leksis backup` but not in the JSON configuration export
- The privacy policy (EN/DE/FR/IT) states what is stored, that only administrators can read it, and for how long, while the button is enabled

### v1.9.0-beta.2
**Easier to find "Report a problem" (beta).** No new database migration (beta.1's migration `005` is enough).
- **Icon in the header**, next to the help button, on every screen of the workspace
- **At the bottom of the help window**: "Can't find what you need, or have an idea?"
- **Under each result**: "Report a translation problem" (text, document and image translation) or "Report a problem with this result" (extraction, rewriting) opens the form with the type already chosen. The result itself is never attached automatically — paste it in the message if you want to share it
- The entry was removed from the account menu; the footer link stays

### v1.9.0-beta.1
**User feedback inbox (beta).** One new **database migration** (`005-feedback`, creates two tables): `leksis update` takes a backup first and applies it. The feedback button and inbox fail briefly between the app restart and the migration.
- **"Report a problem or suggest an improvement"** in the account menu and the footer: choose a type (Problem, Improvement, **Translation** — a translation to improve or a glossary term to add or fix — or Other), write a message and attach up to 5 images (paste a screenshot with Ctrl+V, drop or pick files). Technical details (current tab, interface language, version, browser) can be attached in one click. No email needed
- Images are redrawn in the browser before sending: correct orientation, very large pictures scaled down and metadata removed (such as a phone photo's location). The server accepts PNG, JPEG and WebP only
- **Admin → Feedback**: an inbox with status (New, In progress, Done, Archived) and type filters, an internal note, full-size images and deletion. A badge in the admin menu and a banner on the dashboard show new messages. Status changes and deletions are recorded in the audit log
- Can be switched off in Settings → Features & limits. Messages are deleted automatically after 365 days by default (Settings → General), are kept when the author's account is deleted, and are included in `leksis backup` but not in the JSON configuration export
- The privacy policy (EN/DE/FR/IT) now states what is stored, that only administrators can read it, and for how long, while the button is enabled

### v1.8.4
**Admin overhaul, translation register and glossary (tested through four betas).** One small **database migration** (`004-glossary-match-variants`): `leksis update` takes a backup first and applies it. The app fails briefly between its restart and the migration.
- **Admin interface**: one shared design system for cards, section titles, labels, fields and buttons, and consistent wording in EN/FR/DE/IT (uniform save, error and network messages)
- **Translation register preserved** when the source is not English: an informal source ("tu") stays informal ("du"), a formal one ("vous") stays formal ("Sie"). Applies to text and document translation
- **Glossary applied to document translation** (it was only used for text and rewriting), including regional variants (a French → German term also applies to French (Switzerland) → German (Switzerland)), whole-word matching ignoring case and accents, and optional word-ending variants per term (plurals, conjugations — on by default for new terms)
- **Glossary admin**: edit a term in place, search, pagination, duplicate detection, and a reliable CSV import (comma, semicolon or tab separated, quoted terms, one transaction, per-line report of rejected rows) with a complete CSV export
- **Audit log** for glossary changes (create/delete a glossary, add/edit/delete a term, CSV import), shown with the glossary name
- The copy button now shows "Copy" on hover in the Text, Image and Rewrite tabs

### v1.8.4-beta.4
**Glossary editing and CSV import (beta).** No new database migration (beta.3's migration `004` is enough).
- **Edit a term in place** (term, translation, languages, word-ending variants), **search** by term or translation, **pagination** (50 per page) and **duplicate detection** (same term and language pair is refused, with the existing translation shown)
- **Reliable CSV import**: comma, semicolon or tab separated, quoted terms with commas, BOM, language codes normalised (`FR-ch` → `fr-CH`), one transaction (all or nothing), duplicates skipped, and a report of every rejected line with its number and reason. Limits: 2 MB, 5,000 rows
- **CSV export** covers every term (not only the current page), opens correctly in Excel and can be imported back as is
- **Audit log** for glossary changes (create/delete a glossary, add/edit/delete a term, CSV import), shown with the glossary name

### v1.8.4-beta.3
**Glossary reliability (beta).** One small **database migration** (`004-glossary-match-variants`): `leksis update` takes a backup first and applies it. The app fails briefly between its restart and the migration.
- **Document translation now uses the glossary** (it was only applied to text translation and rewriting)
- **Regional variants**: a French → German term also applies to French (Switzerland) → German (Switzerland), and likewise for other regions
- **Whole words only**, ignoring case and accents: "art" no longer fires inside "partie"; the most specific (longest) terms come first, at most 100 per request
- **Optional word-ending variants per term** (plurals, conjugations: "contrat" also matches "contrats"), with a "Variants" tag in the list
- Terms are now also used when the source language is on auto-detect and has not been detected yet

### v1.8.4-beta.2
**Translation register and copy button (beta).** No database migration.
- **Register preserved** when the source is not English: an informal source ("tu") stays informal in the translation ("du"), a formal one ("vous") stays formal ("Sie"), instead of defaulting to the formal form. Applies to text and document translation; English sources keep the Informal/Formal selector
- The copy button now shows "Copy" on hover in the Text, Image and Rewrite tabs (it showed "Clear" or "Copied!")

### v1.8.4-beta.1
**Admin interface overhaul (beta).** No database migration.
- **One design system for the admin**: cards, section titles, labels, fields and buttons (primary, secondary, danger) are defined once and used everywhere, replacing about 200 hand-written variants
- **Consistent wording in EN/FR/DE/IT**: uniform save, error and network messages, clearer labels
- The Users page no longer says role changes wait for the next sign-in: they apply immediately

### v1.8.3
**Sign-in hardening, invitations and monitoring (tested through four betas).** No database migration.
- **Invitation links** (password sign-in methods): invite someone from **Users** and hand over a one-time link — they choose their own password
- **Invitation only** (Admin → Settings → Sign-in): no sign-in method creates an account on its own; admins create accounts in advance
- **Allowed email domains** for every sign-in method, including sessions already open
- **Sign-up can no longer take over an existing account**, the email verification link needs one click to confirm, and SSO refuses unverified emails
- **`GET /api/health`** public monitoring endpoint, and **HSTS** on the HTTPS block of the Caddyfile
- Admin forms with password fields (SMTP, SSO, AI service) are now real forms, which silences a Chrome console warning

### v1.8.3-beta.4
**Invitation links (beta).** No database migration.
- **Invitation link** (password sign-in methods): from **Users**, invite someone (or use the link button on any account) to get a one-time link to hand over — they open it and choose their own password, which activates their account. Valid 7 days, a new link replaces the previous one, and it is also emailed when SMTP is configured. The admin never sees or sets the person's password

### v1.8.3-beta.3
**Invitation-only access, a health endpoint and HSTS (beta).** No database migration.
- **Invitation only** (Admin → Settings → Sign-in): only accounts created in advance can sign in — no email code, SSO or sign-up creates an account on its own, and the sign-up link is hidden. Admins create accounts from **Users → Invite a user** (active, no password; in password mode, generate one with the reset button)
- **`GET /api/health`**: public monitoring endpoint (states only: database and AI engine), 200 while the app serves, 503 if the database is down
- **HSTS** (`Strict-Transport-Security`, 1 year) on the HTTPS block of the Caddyfile, from Admin or `leksis config`

### v1.8.3-beta.2
**Allowed email domains for every sign-in method, and a direct link to the Sign-in tab (beta).** No database migration.
- **Allowed email domains** (Admin → Settings → Sign-in): one or several domains; only addresses on those domains can sign in or sign up, whatever the method (email code, password, SSO) — and sessions already open on another domain end. The list must include the saving admin's own domain. Replaces the SSO-only field of beta.1
- The dashboard warning now opens the Sign-in tab directly (`/admin/settings?tab=connexion`)

### v1.8.3-beta.1
**Sign-in security hardening (beta).** No database migration.
- **Password sign-up can no longer take over an existing account**: signing up with the email of an account that has no password (the installer's admin, an email-code or SSO account) is refused and changes nothing
- **The email verification link no longer activates anything by itself** — opening it (or a mail scanner following it) leads to the sign-in page, which asks for one click on "Confirm my email address"
- **SSO: allowed email domains** (Admin → Settings → Sign-in → SSO): only the listed domains can sign in; an identity whose email the provider reports as unverified is refused
- **Verification links use the configured domain** in HTTPS mode, instead of the request's `Host` header
- **Admin dashboard warning** while the sign-in method shows the code on screen (anyone reaching the server can sign in as any email); the installer now prints the same warning

### v1.8.2
**Workspace UX pass, plus Settings page UX improvements (tested through five betas).** No database migration.
- **Switching tabs (Text/Document/Image/Rewrite) no longer clears anything**: typed text, the loaded file and the result all survive a trip to another tab and back — an in-progress voice dictation also keeps recording instead of being cut off
- **Document Studio's duplicate target-language selector removed** (it had two controls bound to the same setting); the source-language selector in "Extract only" mode, which had no effect there, is now a plain label instead
- **Auto-detect now shows what it detected** ("Auto Detect · French") in Text Translation and AI Rewrite — this also explains why the Formality toggle greys out when the guess isn't English
- **File-size and character-limit hints now reflect your actual configuration** (Admin → Settings → Features & limits) instead of a hardcoded "10 MB" on the Image tab, and Document Studio now tells you its character limit upfront instead of only after a failed extraction
- **Unsaved-changes guard**: every Settings/Sign-in form now tracks whether it actually differs from what was last saved — the Save button stays disabled until there's something to save, a dot marks the tab holding the change, and leaving the admin section (sidebar navigation, reload, tab close) asks for confirmation first instead of silently dropping the edit
- **SMTP configuration moved** from the General tab to Sign-in, next to the authentication methods that depend on it (OTP by email, password with email verification) — it was only ever used for those, and sits there now the same way OIDC already did
- **Admin tab bars** (Settings, Services) and the Users/Audit log tables no longer overflow the screen width on mobile: they scroll independently instead of dragging the whole page sideways, with a subtle fade hinting when there's more to scroll to
- "Reset to defaults" now spells out that it resets every tab, not just the one you're looking at
- The footer shows the running version, and "Administration" in the account menu now opens the admin dashboard directly instead of the Settings page

### v1.8.1
**New technical documentation page in the admin panel**. No database migration.
- **Admin → Docs** (new "Reference" section in the sidebar): a single-page technical reference covering architecture, installation, environment variables, the site settings stored in the database, authentication methods, AI engine setup, Docker services, access modes, CLI commands, backup/restore/update behaviour, the security model and troubleshooting. English only, aimed at whoever operates the instance rather than end users

### v1.8.0
Configurable sign-in methods (OTP, password, single sign-on), self-service and admin password management, an AI request concurrency limit, sign-in codes by email, and voice dictation (tested through four betas). **Database migration** (see below).
- **Sign-in method** (*Admin → Settings → Sign-in*, new tab): choose one for the whole instance — OTP shown on screen (default, unchanged), OTP by email, password with admin approval, password with email verification, or single sign-on through a generic OpenID Connect provider (Keycloak, Microsoft Entra ID, Okta, Google Workspace…). Switching to a method that needs SMTP or OIDC is refused until it is actually configured and working, so the instance can't accidentally lock everyone out
- **Password sign-up**: anyone can sign up (`/auth/signup`) with an email and password, either held for admin approval (Users page, works without SMTP) or activated via an emailed verification link. Passwords are hashed with scrypt, never stored or logged in plain text
- **Password management**: everyone can change their own password from *Settings*; administrators can reset anyone's password — including another admin's — from the Users page, where a strong password is generated and shown once for the admin to pass on through a secure channel
- **Single sign-on (OIDC)**: issuer URL, client ID and secret configured in the same Sign-in tab, with a "Test connection" check before switching to it; the client secret is encrypted the same way as the AI engine's API key and the SMTP password. First sign-in through the identity provider creates the account automatically (as a regular user; promote to admin afterward from the Users page)
- **AI request concurrency limit**: cap how many AI requests run at once (*Services → AI*, 0 = unlimited, default) — extra requests wait their turn instead of overloading a single Ollama/vLLM server when several people translate at the same time
- **Sign-in code by email**: configure your own SMTP relay (*Settings → General*) so the on-screen code is emailed instead — off by default, and if sending fails sign-in is refused rather than silently falling back to showing the code
- **Voice dictation**: an optional microphone button in Text Translation and AI Rewrite lets you dictate instead of typing (requires an OpenAI-compatible engine with an audio-capable model, *Services → AI → Models* → "Voice dictation model" — Ollama has no audio input support), with a visible recording indicator and a persistent error message if transcription fails
- **Migration**: adds `users.status` (onboarding state) and `users.password_hash`, plus a new `email_tokens` table for verification links. Existing installations keep working exactly as before — the active sign-in method defaults to whatever was already true (OTP by email if SMTP was already configured, otherwise on-screen OTP)

### v1.6.0
**Privacy policy and Usage policy pages, in 4 languages and downloadable as PDF**. No database migration.
- **Public pages** `/legal/privacy` and `/legal/usage`, readable without signing in, linked from the workspace footer (now always shown) and from the sign-in page
- **In English, German, French and Italian**, following the interface language selector instantly, like the rest of the app — plus a **Download PDF** button on each page, in the language currently displayed
- **Generated from your real configuration**: whether content stays on this server, on your private network or goes to an external AI service (with a warning), the log retention periods, the enabled features and the usage limits
- **Editable by the administrator** in *Admin → Settings → Legal*: organisation name, privacy contact and extra text for each page (these four fields stay in whichever single language they were entered in). Included in the configuration export / import and in "Reset to defaults"
- These pages are a starting point, not legal advice: have them reviewed for your organisation

### v1.5.1
Security hardening, reliability and cleanup (tested through nine betas). Two **database migrations** (see below): `leksis update` takes a backup first and applies them. ⚠️ **Updating from 1.5.0 or older: run `sudo leksis migrate` once right after `leksis update`** — the update step of those older versions cannot apply migrations. Until you do, sign-in fails with "code generation error" (HTTP 503 on `/api/auth/otp`) because the `users.disabled` column is missing.
- **Security**: dependencies updated (Next.js 16.3, Auth.js beta.32, mammoth, docx 9) — `npm audit` reports 0 vulnerabilities. Every user API route checks the session itself, and **maintenance mode now also blocks the API** for non-admin users. Per-user rate limit on AI calls (default 30 per minute, *Admin → Settings → Features & limits*, 0 = unlimited) and per-IP / per-email limits on the sign-in code endpoint. Oversized uploads are refused early (documents 10 MB, images per the admin limit, DOCX export 5 MB, config import 15 MB; Caddy caps bodies at 50 MB; scanned PDFs are limited to 20 pages)
- **Security**: a role change applies within seconds (it used to take up to 30 days) and a deleted account loses its session. Sign-in codes use a cryptographic generator and can only be used once. Settings are validated when saved and when a configuration is imported. Logo and background uploads are checked by their real content (PNG, JPG, WebP — plus ICO for the logo); **SVG uploads are no longer accepted** (an already-saved SVG logo keeps displaying until replaced). HTTP security headers (Content-Security-Policy, frame protection, referrer and permissions policies); the app container runs with `no-new-privileges` and no Linux capabilities. The encrypted AI API key is no longer sent to the browser. Purging the audit log or usage statistics is recorded in the audit log. Usage CSV export neutralises spreadsheet formulas
- **Users**: administrators can disable, re-enable and delete accounts, search them and page through the list. A disabled account cannot sign in and its open sessions end within seconds. At least one active administrator always remains, and nobody can demote, disable or delete their own account. Deleting an account does not keep the person out (a new account is created at their next sign-in) — disable it instead
- **AI engine choice**: *Admin → Services → AI* now shows three cards — **Ollama (this server)**, **Ollama (another server)** and **OpenAI-compatible API**. Nothing new is stored, so existing installations show the right card automatically
- **Document translation**: documents are translated in batches and the number of `|||` separators is checked. When a model merges or drops one, the batch is asked again, then split, so the translation can no longer end up shifted. DOCX translation no longer drops bullet/numbered lists and heading levels 3–6
- **Log retention**: usage statistics older than 365 days and audit entries older than 730 days are deleted automatically (*Admin → Settings → General*, 0 keeps everything). ⚠️ On update, older entries are removed at the first run
- **Ollama**: new *context window (`num_ctx`)* setting in *Services → AI → Models* (default 8192, applied to every request and to "Load into VRAM") — Ollama's small default could silently truncate long documents. Leksis no longer forces `keep_alive` on requests (the local container keeps models loaded through `OLLAMA_KEEP_ALIVE=-1`). Errors reported in the middle of a stream are now shown
- **Renamed variables**: the app-level `OLLAMA_MODEL`, `OLLAMA_OCR_MODEL` and `OLLAMA_REWRITE_MODEL` are now `AI_MODEL`, `AI_OCR_MODEL` and `AI_REWRITE_MODEL` (the engine is not always Ollama), and `OLLAMA_BASE_URL` is gone (it only duplicated `AI_BASE_URL`). `leksis update` renames them in your `.env` automatically; the old names and the old `LEKSIS_OLLAMA_MODEL` / `_OCR_MODEL` / `_REWRITE_MODEL` answer keys are still accepted. The settings of the Ollama container itself (`OLLAMA_KEEP_ALIVE`, `OLLAMA_SCHED_SPREAD`, `OLLAMA_MAX_LOADED_MODELS`) keep their names. If you edit `.env` or `docker-compose.yml` by hand, or run the app outside `install.sh`, use the new names
- **Database**: the unused NextAuth adapter tables (`accounts`, `sessions`, `verification_token`), the `users.emailVerified` / `users.image` columns and the dead `db_config`, `seo` and legacy `ollama_config` settings are removed by a one-time, idempotent migration — anything that still holds data is kept and reported. A second migration adds `users.disabled`. Migrations are tracked in a `schema_migrations` table and can be re-run with the new `leksis migrate` command. ⚠️ Between the app restart and the migration during `leksis update`, sign-in and the Users page fail for a moment
- **Removed**: dark mode (user toggle and admin setting); the *Services → PostgreSQL → Connection* form — it never changed the connection (the app uses `DATABASE_URL`), the page now shows live monitoring only; the legacy `.doc` upload (it never worked — only PDF, DOCX, TXT and CSV are supported)
- **Fixes**: signing out no longer sends the browser to `http://0.0.0.0:3000`; a React hydration error (#418) on the sign-in and Users pages; the source language chosen in the AI Rewrite tab was ignored; the Italian name of a rewrite tone was never saved (the six built-in tones get their Italian name back); with an Ollama server the *Save* button of *Services → AI* could stay disabled; "Reset to defaults" did not delete the logo/background files nor reset the Features settings; the maintenance screen and `<html lang>` follow the interface language; usage statistics cover the whole selected period; glossary import is all-or-nothing; the audit log shows account emails instead of internal ids; a long AI engine version no longer overflows the dashboard card
- **Docker / internal**: the image installs npm packages from the default registry; PostgreSQL pool timeouts and an idle-connection error handler (a database restart can no longer crash the app); server error messages are in English and the interface shows translated messages for known errors; ESLint, 160 unit tests, a real-browser end-to-end test and CI on every push

### v1.5.0
Reliability fixes for OpenAI-compatible AI engines (vLLM, LM Studio, llama.cpp…), and a cleaner AI model setup.
- Fix: translation, AI rewrite and correct could stop after the first sentence with some OpenAI-compatible engines — vLLM defaults `max_tokens` to 16 unless the client sets it explicitly; Leksis now always sends an explicit `max_tokens` sized to the input
- Fix: AI Rewrite/Correct could prepend a leftover instruction sentence to the output with some models (e.g. Apertus via vLLM) — the prompts now explicitly forbid any preamble
- The admin AI panel no longer falls back to guessed model names (e.g. `translategemma:27b`) when nothing is configured — it auto-selects the first model the connected server actually reports
- `install.sh` asks once whether to use the same model for translation, OCR and rewrite, for every AI engine mode (local Ollama, remote Ollama, OpenAI-compatible)

### v1.4.2
Workspace UI pass: mobile usability, accessibility, and small polish across the four tabs.
- Fix: the mobile header (tabs, help, language switcher, account menu) could overlap into an unreadable jumble on narrow screens — it's now two stacked rows on mobile instead of one overcrowded row
- Language swap is now reachable on mobile (Text tab); workspace panels are shorter on small screens so the mode/tone toolbar needs less scrolling to reach
- Upload zones (Document, Image) are keyboard-accessible; language and account dropdowns close on Escape and stay correctly positioned when the page scrolls or resizes
- A "Retry" action appears next to errors on all four tabs instead of requiring a re-click elsewhere; character counters warn before the hard limit, not just at it
- Image Extraction: click to zoom the source image full-screen, with a "click to change" hint on the thumbnail
- Rewrite tab: hovering a tone now shows what it actually does; the "Rewrite/Correct applied" indicator is more visible
- Streaming output (Text, Rewrite) shows a blinking cursor while generating; empty output panels get an icon instead of plain text
- Removed the random footer quote feature (and its admin toggle) — was FR-only and inconsistent across locales
- Fix: a defensive HTML-escaping gap in Document Studio's (currently unused) raw-HTML block type

### v1.4.1
- *Admin → Backup* now clearly distinguishes the two backup mechanisms: a new "Full server backup" status card explains `leksis backup` is the only one usable with `leksis restore` (database, accounts, history, files, secrets) and shows when it last ran; "Export configuration" is relabeled and its description clarified as a settings/glossary snapshot, not a full backup
- The configuration export now embeds the logo and background image themselves (base64) instead of dropping them — restoring a config no longer loses your branding images
- Fix: on some window heights, "Back to app" and other sidebar items below the fold required scrolling the whole admin page — the sidebar's nav list now scrolls internally instead, keeping "Back to app" always pinned in view

### v1.4.0
A reorganized Settings page, a couple of new settings, and a more useful admin dashboard.

**Admin → Settings**
- Reorganized into tabs (Identity / Appearance / Features & limits / AI tones / General), matching the rest of the admin
- "General" replaces the old "Access" tab name (it never held access-control settings — just contact, banner and maintenance)
- Footer quotes toggle moved next to the other footer settings (Appearance); logo size moved next to the logo upload (Identity); removed the unused "Preview" block from Identity
- The site background is now either a color or an image, picked with a toggle — switching to color removes any previously uploaded background image
- New setting: default tone (informal/formal) for English-source translations, in *Features & limits → Defaults*

**Admin dashboard**
- New backup-status health card — `leksis backup` now records the last successful backup so the dashboard can flag a stale one (older than 8 days, or none at all)
- 7-day AI call trend chart and a breakdown by feature (translate/document/OCR/rewrite), replacing the single "calls today" number
- Wider KPI tiles instead of the narrow stats list

### v1.3.0
Simpler access setup, and a reorganized admin services UI.

**Access & HTTPS**
- **One setting decides how users reach Leksis** — HTTP, HTTPS with a domain name (automatic Let's Encrypt certificate, with a live certificate status) or behind a reverse proxy (NPM, Traefik…). Choose it at install time, in *Admin → Services → Caddy* or with `leksis config`
- The public address is now **detected automatically** from the request headers — `NEXTAUTH_URL` and `AUTH_TRUST_HOST` are no longer needed; `leksis update` and `leksis config` clear any pinned address left by older installs
- Reverse proxies on a private network are trusted automatically; a proxy with a public address can be declared in the admin

**Admin services pages**
- *Admin → Services → AI, PostgreSQL and Caddy* reorganized into tabs (Connection/Access, Models where relevant, Monitoring) instead of a dense two-column layout, removing duplicated status displays
- The Caddy access tab uses two columns — settings on the left, generated Caddyfile preview on the right
- Removed the redundant "Pull a model" form on the AI page — downloading a model not yet installed is already available from each model picker

### v1.2.0
A major update of the AI engine and of the installer.

**AI engine**
- **Choose your AI engine** — Ollama (local container or another server) or **any OpenAI-compatible API** (vLLM, LM Studio, llama.cpp, OpenRouter, OpenAI…), at install time or in *Admin → Services → AI*
- **Private by default** — AI servers outside your private network are blocked until an admin allows them; API keys are encrypted and never exported
- Engine-aware admin page: model dropdowns (installed / suggested / custom), **Download and use** for Ollama, Ollama-only actions hidden for other engines

**Installer**
- New terminal UI (gum, with plain-text fallback), progress bars, system pre-checks, install summary, resumable install
- Ollama is optional; new `backup` / `restore`, unattended mode (`--yes`, `--answers`) and the `leksis` shortcut
- `update` backs up first, pulls new images and rolls back automatically; `config` switches between the three AI engines
- Existing installs are migrated automatically on the next `update` / `config`

### v1.0.6
- `install.sh` selects the latest **stable** release tag and ignores pre-releases (`-beta.N`)

### v1.0.5
- PostgreSQL `PGDATA` pinned so the container no longer crashes on existing data volumes
- Backup export/import includes glossaries and strips non-portable branding fields
- Admin dashboard shows the running app version

### v1.0.0
First public release: text translation, Document Studio, OCR & image translation, AI rewriting, and the admin panel — fully on-premise, no cloud dependency.

---

## 📸 Screenshots

<img width="1794" height="857" alt="image" src="https://github.com/user-attachments/assets/87fea57b-2a73-4913-b6ea-89b420a351a6" />

<img width="1794" height="857" alt="image" src="https://github.com/user-attachments/assets/022de1f2-6182-424f-9d86-b9d9e5c94e8d" />

<img width="1794" height="857" alt="image" src="https://github.com/user-attachments/assets/b923b2c0-6574-4a24-8f8e-77451b4e41ba" />

---

## 📄 License

Private — all rights reserved. For licensing inquiries, contact the project maintainer.
