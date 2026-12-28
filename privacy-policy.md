# Privacy Policy — Sourcing Copilot

**Last updated: December 2026**

---

## Overview

Sourcing Copilot is a Chrome browser extension that helps recruiters score LinkedIn and GitHub profiles against role criteria using AI. This policy explains what data is processed, how it is handled, and what is not collected.

---

## Data We Do Not Collect

Sourcing Copilot does not:

- Collect, store or transmit any personal data to the developer or any developer-operated server
- Track usage, analytics or behaviour
- Store candidate profile data beyond your current browser session
- Share any data with third parties other than the AI provider and services you explicitly configure

---

## Data Processed Locally

The following data is processed locally in your browser and stored only in Chrome's local extension storage on your device:

- Your AI provider API key (stored locally, never transmitted to us)
- Your GitHub Personal Access Token (stored locally, only sent to GitHub's API)
- Your role and ICP configurations
- Your recruiter name and company name
- Scored candidate history for the current session
- Your tone sample and settings preferences

This data never leaves your device except as described below.

---

## Data Sent to AI Providers

When you score a profile, generate outreach, or upload a job description, Sourcing Copilot sends the following data directly from your browser to your chosen AI provider (Google Gemini, OpenAI, Anthropic, or Mistral) using your own API key:

- Extracted text from the LinkedIn or GitHub profile you are viewing
- PDF content from LinkedIn profile exports or job description files you upload
- Your ICP criteria and role configuration
- Your recruiter name and company name (for outreach generation)

This data is sent directly to the AI provider's API. It is subject to that provider's privacy policy and terms of service:

- Google Gemini: https://policies.google.com/privacy
- OpenAI: https://openai.com/privacy
- Anthropic: https://www.anthropic.com/legal/privacy
- Mistral: https://mistral.ai/terms#privacy-policy

The extension also asks your chosen provider for the list of models your API key can use, about once a day and when you enter a key. That request contains only your API key and no candidate data.

About once a day, the extension also downloads a small public file of AI model names from the Sourcing Copilot repository on GitHub (raw.githubusercontent.com). The request sends no API key, candidate data or settings. As with any web request, GitHub can see your IP address.

The developer of Sourcing Copilot does not receive, intercept or have access to this data.

---

## LinkedIn Data

Sourcing Copilot reads publicly visible text from LinkedIn profile pages that you navigate to while using the extension. It does not scrape, crawl or access LinkedIn data in bulk. It only processes the profile currently open in your browser tab when you explicitly trigger a score or scan action.

Use of LinkedIn data is subject to LinkedIn's User Agreement and Privacy Policy.

---

## GitHub Data

Sourcing Copilot reads publicly available data from GitHub user profiles and public repositories via the GitHub REST API. This includes:

- Public profile information (name, bio, location, public email if set, company)
- Public repository metadata (names, descriptions, languages, stars, forks)
- Language byte counts across public repositories

This data is fetched directly from GitHub's API using your own Personal Access Token. The token is stored locally in Chrome's extension storage and is only sent to `api.github.com`. It is never sent to the developer or any other party.

GitHub profile data is only fetched when you explicitly trigger a scan on a GitHub profile page. Sourcing Copilot does not access private repositories, organisation data, or any data beyond what is publicly available.

Use of GitHub data is subject to GitHub's Privacy Statement: https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement

---

## Job Description Uploads

When you upload a job description PDF, the file content is read locally in your browser and sent directly to your chosen AI provider for extraction. The file is not stored beyond the current session and is not sent to the developer or any other party.

---

## Permissions

Sourcing Copilot requests the following Chrome permissions:

- **activeTab** — to read the content of the profile tab you are currently viewing
- **scripting** — to inject the content extraction script into the active tab
- **storage** — to save your settings, API key, GitHub token, and session history locally on your device
- **sidePanel** — to display the extension as a side panel within Chrome
- **tabs** — to detect when you navigate to a LinkedIn or GitHub profile

Host permissions:

- **linkedin.com** — to read LinkedIn profile content for scoring
- **github.com** — to inject content scripts on GitHub profile pages
- **generativelanguage.googleapis.com** — to send requests to the Google Gemini API using your key
- **api.openai.com** — to send requests to the OpenAI API using your key
- **api.anthropic.com** — to send requests to the Anthropic API using your key
- **api.mistral.ai** — to send requests to the Mistral API using your key

No permission is used for any purpose other than the core functionality described above.

---

## Children's Privacy

Sourcing Copilot is intended for professional use by recruiters and talent acquisition professionals. It is not directed at children under 13.

---

## Changes to This Policy

If this policy is updated, the "Last updated" date at the top of this document will be revised. Continued use of the extension after changes constitutes acceptance of the updated policy.

---

## Contact

For questions about this privacy policy, contact: nunorecruits@gmail.com
