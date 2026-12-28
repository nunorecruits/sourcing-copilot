# Sourcing Copilot — Chrome Extension

**AI-assisted profile assessment, GitHub technical analysis, shortlist building, and outreach. All inside your browser.**

[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Install-teal)](https://chromewebstore.google.com/detail/ffgaljblcpgcamndlegkbbbebnhkjini)
![Version](https://img.shields.io/badge/version-3.2.0-blue)

---

## What it does

Sourcing Copilot is a Chrome side panel extension for recruiters. Open any LinkedIn or GitHub profile and get a structured candidate assessment in seconds — assessed against your own ICP criteria with weighted dimensions, strengths, gaps, red flags, and a recommendation.

**Core features:**

- **ICP assessment** — define role-specific criteria with custom weights. Each candidate gets a Strong, Potential or Weak fit label, and every criterion is explained with evidence directly from the profile.
- **LinkedIn PDF assessment** — upload a LinkedIn profile PDF for a complete assessment, including full work history with no character truncation.
- **GitHub Technical Analysis** — scan any GitHub profile for language breakdown (by byte count across all public repos), notable projects, technical summary, outreach hook, and a Suitability Fit Signal against your active role.
- **JD upload** — upload a job description PDF to automatically extract role name, ICP criteria, and weighted dimensions in one pass.
- **Outreach drafting** — generate personalised connection requests and InMails anchored to the most ICP-relevant evidence from the scorecard. Mirrors your tone sample.
- **TL;DR recommendation** — a one-line, copy-ready summary of the assessment surfaced at the top of every result.
- **Company analysis** — scan employers from a profile and analyse each one for ICP fit, size, stage, and industry, with confirmed tech stack and customer industries called out as chips.
- **Candidate shortlist** — save and compare assessed candidates by role. Filter by source (LinkedIn / GitHub). Export to CSV.
- **Worth Exploring** — contextual signals flagged separately from confirmed evidence, so you know what to probe in a screening call.
- **Works with Gemini, OpenAI, Anthropic, and Mistral** — bring your own API key. The model list comes from your provider, so new models appear without an extension update.

---

## Quick start

### 1. Install from Chrome Web Store
[Install Sourcing Copilot](https://chromewebstore.google.com/detail/ffgaljblcpgcamndlegkbbbebnhkjini)

Or load unpacked from source — see [Development setup](#development-setup) below.

### 2. Get an API key

**Gemini (recommended — free tier available):**
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in and click **Create API key**
3. Copy the key (starts with `AIza...`)

**OpenAI (paid):**
1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new secret key

**Anthropic (paid):**
1. Go to [console.anthropic.com/settings/keys](https://console.anthropic.com/settings/keys)
2. Create a new API key (starts with `sk-ant-...`)

**Mistral (free Experiment plan or paid Scale plan):**
1. Go to [console.mistral.ai/api-keys](https://console.mistral.ai/api-keys)
2. Create a new API key. New keys can take a few minutes to activate
3. The free plan is limited to ~1 request/second. Check its data terms before assessing real candidate profiles

**Choosing a model:** Settings → **Model** lists the models your key can use. **Auto (recommended)** uses the newest stable model in the provider's fast, low-cost tier (Gemini Flash, OpenAI Luna or mini, Claude Haiku, Mistral Medium). Pick a specific model if you want consistent results or a fixed price.

### 3. Configure your first role

**Option A — Manual setup:**
1. Open the side panel → **Settings**
2. Paste your API key
3. Add your **Recruiter Details** (role title + hiring company name)
4. Click **+ New Role** and define your ICP:
   - **Name**: e.g. `Enterprise AE – Acme`
   - **ICP criteria**: paste your job description or describe what good looks like
   - **What makes this role compelling**: 2-3 sentences — used in outreach
   - **Direct competitors**: comma-separated list
   - **Role criteria**: add weighted criteria
5. Click **Save**

**Option B — JD upload (recommended):**
1. Click **+ New Role**
2. Drop a JD PDF onto the upload area above the ICP field
3. Role name, ICP criteria, and dimensions are extracted and pre-filled automatically
4. Review, adjust if needed, and click **Save**

### 4. Scan a LinkedIn profile
1. Open any LinkedIn profile
2. Click **Scan profile** for a quick assessment from the live page
3. Or download the LinkedIn PDF and drag it into the **Option 2** drop zone
4. Results appear in the **Results** tab

### 5. Analyse a GitHub profile
1. Open any GitHub user profile (e.g. `github.com/username`)
2. The **Scan** tab switches to GitHub mode automatically
3. First time: complete the one-time token setup (see below)
4. Click **⌥ Scan GitHub Profile**
5. Results include: language breakdown, notable projects, technical summary, outreach hook, and Suitability Fit Signal (if an active role is set)

---

## GitHub setup — Personal Access Token

GitHub limits unauthenticated API requests to 60/hour (~2-3 profiles). A free Personal Access Token raises this to 5,000/hour (~230 profiles).

**Setup (one time, ~2 minutes):**
1. Go to [github.com/settings/tokens/new](https://github.com/settings/tokens/new)
2. Click **Generate new token (classic)** — leave every scope box **unticked**, then click **Generate token**
3. Copy the token shown on screen **(it only appears once)**
4. Open **Settings** (⚙ in the header), paste it into the **GitHub token** field, and click **Save settings**

Your token is stored locally in your browser only. It is never sent anywhere except GitHub's API.

---

## Assessment options

| Option | How it works | Best for |
|---|---|---|
| **Live LinkedIn scan** | Reads visible profile content from the page | Quick assessment, most candidates |
| **LinkedIn PDF upload** | Reads from the downloaded PDF export — full text, no truncation | Candidates with extensive experience |
| **GitHub scan** | Reads public repos, language data, and profile via GitHub API | Technical validation, engineering candidates |

---

## GitHub Technical Analysis

The GitHub tab produces a **Technical Profile card** with:

- **Contact & Location** — email (if public), location, company, website, Twitter
- **Languages** — bar chart of top 7 languages by byte count across all non-forked repos
- **Notable Projects** — top 5 repos by stars, with descriptions and last updated date
- **Technical Summary** — AI-generated read on what they build and what domains they work in
- **Outreach Hook** — one sentence referencing a specific repo by name
- **Suitability Fit Signal** — tier (Strong / Partial / Weak) + 3 bullets of GitHub evidence against your active role. Includes a caveat: based on public data only, technical signals only.

Each section has a **Copy** button. **Copy All** produces a single formatted block ready to paste into a notes field or ATS.

**Important:** GitHub profiles only surface public activity. Senior engineers often have their best work in private or company repos. Use GitHub data as a technical validation signal alongside LinkedIn, not a replacement for it.

---

## Evidence levels

- **Strengths** — confirmed evidence only. Things the candidate has explicitly stated.
- **Gaps** — ICP requirements not evidenced in the profile.
- **Worth Exploring** — contextual signals from employer background that suggest possible relevance but are not confirmed. Flagged as questions to probe, never counted as confirmed evidence.

---

## Outreach generation

After assessing a candidate, go to the **Results** tab and scroll to **Draft Outreach**. Select Connection Request or InMail, then click **Generate**.

- **Connection request:** target 150–200 characters, max 280
- **InMail:** target 500–800 characters, max 1,300

**Tips:**
- Add a **tone sample** in Settings — paste a short, direct message you've sent before
- Fill in **What makes this role compelling** per role — 2-3 specific sentences about the opportunity

---

## Shortlist and compare

Assessed candidates (LinkedIn and GitHub) are saved to **Saved → Shortlist**, grouped by role. You can:

- Filter by source: **All / LinkedIn / GitHub**
- Compare candidates ordered by fit (Strong, then Potential, then Weak)
- Expand each candidate to see dimensions, strengths, gaps, and notes
- Export any role's shortlist as a CSV

---

## Development setup

```bash
git clone https://github.com/nunorecruits/sourcing-copilot.git
```

1. Open Chrome → `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select the cloned folder

No build step required — pure HTML, CSS, and vanilla JS.

---

## Privacy

- All profile data is processed locally in your browser
- Profile text is sent to your chosen AI provider (Gemini, OpenAI, Anthropic, or Mistral) using your own API key
- GitHub API requests are made directly from your browser using your own token
- No data is sent to any Sourcing Copilot servers
- No data is stored beyond your browser's local storage
- Full privacy policy: https://github.com/nunorecruits/sourcing-copilot/blob/main/privacy-policy.md

---

## Updating model names

Edit [`model-rules.json`](model-rules.json) when a provider renames a tier. Users get the change within a day, with no Chrome Web Store upload.

- `auto`: the tier names Auto follows. If OpenAI renames Luna, add the new name to this list and keep the old one
- `fallback`: the model used if the provider's list can't be loaded. It must belong to one of the `auto` tiers
- `exclude`: words that mark models which aren't for text, such as `image` or `audio`
- `updated`: today's date. A file dated earlier than the one in the installed extension is ignored

New versions (such as 3.8 to 3.9) need no edit. Every change is checked on GitHub, and the extension ignores a file that isn't valid. Keep the file name, location and branch as they are, because installed extensions read it from there.

---

## Changelog

### v3.2.0
- **Model picker** — Settings lists the models your API key can use, straight from the provider, refreshed daily. Auto picks the newest fast, low-cost model
- **Fix: Gemini for new users** — the extension no longer depends on Gemini 2.5 Flash, which Google has closed to new users
- **Model rules live on GitHub** — `model-rules.json` says which tier Auto follows. The extension reads it once a day, so a provider renaming a tier no longer needs a new version
- **Retired models no longer break scans** — the extension switches to a working model and tells you if it replaced one you chose
- **Newer models supported** — settings that newer models reject are left out automatically
- **Each assessment shows the model that produced it**

### v3.1.1
- **Scan companies is back on the Scan tab** — find a candidate's employers without running an assessment first. They open in the Companies card on Results, ready to analyse
- **Fix: company scans on a new profile** no longer mix with the previous candidate's companies or assessment

### v3.1.0
- **No more numeric scores** — each candidate and each role criterion now shows a Strong, Potential or Weak label instead of a number out of 100. The evidence, strengths, gaps and worth-exploring sections are unchanged. The CSV shows labels too
- **Simpler layout** — three tabs: Scan · Results · Saved. GitHub analysis lives inside Scan and appears on GitHub profile pages. Settings opens from ⚙
- **Role switcher** — pick the role to assess against from the bar at the top, or create a new one, without opening Settings
- **Scan is one action** — Scan profile, or drop a LinkedIn PDF for the full work history
- **Everything about a candidate in Results** — assessment, company analysis, outreach and notes. Companies and notes are saved with the candidate and come back when you reopen them from Saved. The Shortlist CSV gains a Companies column
- **Cleaner Settings** — a Setup section (AI provider and key, your details, GitHub token, tone sample) with one Save settings button that confirms when saved and flags unsaved changes, then Roles
- **Fix: candidate names** — LinkedIn's unread count ("(1) Jane Doe"), pronouns, emojis and credentials are stripped, so outreach greets "Hi Jane". Names saved by earlier versions are cleaned too
- **Fix: notes typed after an assessment** are now kept and shown when you return to the candidate
- **Fix: role bar styling** — a stray character in the stylesheet stopped it rendering

### v3.0.8
- **Clearer assessment disclaimers** — GitHub and LinkedIn results now share one consistent notice: AI-assisted assessment, the data source it is based on, and that human review and further assessment are required before making decisions

### v3.0.7
- **Mistral AI provider** — Mistral Medium added as a fourth provider option. LinkedIn PDFs are read with Mistral OCR before scoring, and rate-limited requests on the free plan retry automatically
- **Fix: GitHub tab "Go to Settings" button** — the button now opens Settings (it was unresponsive)

### v3.0.6
- **GitHub token moved to Settings** — paste and save your Personal Access Token directly in the Settings tab instead of a separate first-run flow
- **More reliable employer extraction** — LinkedIn employers are now read directly from the profile's Experience section in the DOM instead of relying on the AI model, cutting misses and false positives

### v3.0.5
- **TL;DR recommendation** — one-line, copy-ready summary of the scoring verdict surfaced at the top of every result
- **Company tech stack** — confirmed tools, languages, and platforms an employer uses, shown as chips in Company Overview
- **Customer industries** — sectors a B2B/B2B+B2C/PLG employer sells into, shown as chips in Company Overview

### v3.0.4
- **Model updates** — Gemini updated to 3.5 Flash, OpenAI updated to GPT-5.4 mini
- **Settings confirmation fix** — API key saved and recruiter details messages now correctly reflect saved state on load and after save

### v3.0.3
- **Anthropic Claude Haiku 4.5** — added as a third AI provider option alongside Gemini and OpenAI
- **Save API Key button** — dedicated button below the API key input with confirmation feedback
- **Recruiter details confirmation** — status messages turn green once recruiter details are saved

### v3.0.2
- **GitHub Technical Analysis** — new GitHub tab with full profile scan: language breakdown by byte count, notable projects, technical summary, outreach hook, and Suitability Fit Signal against active role
- **GitHub token setup** — one-time PAT setup flow built into the GitHub tab. Raises API limit from 60 to 5,000 req/hour
- **JD upload** — drop a JD PDF onto the role form to auto-extract role name, ICP criteria, and weighted dimensions
- **Source filters** — filter pills in History and Shortlist to show All / LinkedIn / GitHub entries
- **GitHub history** — GitHub scans saved to History and Shortlist with profile URL linked
- **Suitability Fit Signal** — technical fit tier and evidence bullets generated against active role from GitHub data
- Copy buttons on all GitHub sections plus Copy All

### v3.0.1
- Scoring model switched to Gemini 2.5 Flash with thinking disabled
- Assessment hallucination fix — five-rule evidence framework
- Worth Exploring improved
- Competitor verification rules
- Outreach prompt simplified
- Job title extraction fix
- OpenAI JSON parsing fix

### v3.0.0
- Ask tab removed
- Evidence principle introduced
- Worth Exploring field added
- Two-tier anchor selection for outreach
- Dual model split introduced
- LinkedIn Recruiter support added
- PDF scoring full text, no truncation

### v2.9.5
- InMail character limit increased to 1,100
- Scoring prompt calibration fixes

### v2.9.2
- LinkedIn PDF upload scoring
- URL normalisation fix

### v2.7.0
- Full UI redesign
- Weighted ICP dimensions
- Candidate shortlist with CSV export
- Company analysis
