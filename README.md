# DocuSphere + KnowledgeX — deployment-ready starter

**Independent project. It does not modify, import, or depend on Rifat Index.**

This repository is prepared so you do not need to run commands on your own computer. Upload the repository to GitHub, connect it to Cloudflare Workers Builds, and let Cloudflare install dependencies, build the website, and deploy the Worker.

## Included
- Mobile-responsive DocuSphere web application.
- Browser-native PDF viewing; TXT, Markdown, CSV, JSON, XML, HTML and DOCX preview.
- Text selection/copying and original-file download.
- Guest research history stored locally in the browser.
- Bilingual English/Bangla research API.
- Cloudflare Workers AI as the default AI provider; optional OpenAI-compatible provider support.
- Optional Tavily web search integration for source-backed research.
- KnowledgeX Chrome Manifest V3 extension with selected-text context menu, side panel, copy buttons and local saved results.
- No D1 database ID, R2 bucket ID, local terminal or local build is required for this first deployment.

## Upload to GitHub
1. Download and extract the ZIP.
2. Create a new empty GitHub repository named `docusphere-knowledgex`.
3. Upload the **contents** of the extracted `docusphere-knowledgex` folder to the repository root (not the enclosing folder itself).
4. Commit the files to the `main` branch.

## Deploy the website and API through Cloudflare
1. Open Cloudflare Dashboard → **Workers & Pages** → **Create** → **Workers** → **Connect to Git** (wording may vary).
2. Select the GitHub repository `docusphere-knowledgex`.
3. Set the build command to `npm install && npm run build`.
4. Set the deploy command to `npx wrangler deploy --config workers/api/wrangler.toml`.
5. Set the root directory to `/` (repository root).
6. Save and deploy. Cloudflare should build `apps/web` and deploy the Worker configured in `workers/api/wrangler.toml`.
7. In the Worker settings, confirm **Workers AI** is enabled/available for the account. The project declares an AI binding in Wrangler; no AI key is embedded in source code.
8. Open `https://YOUR-WORKER-DOMAIN.workers.dev/api/health`. A JSON response with `ok: true` confirms the API is reachable.

If Cloudflare's Git integration screen offers a single build command and no separate deploy command, use its Worker build configuration and set the deploy command as above. Keep the repository root as the working directory.

## Optional live web search
The AI explanation works through Workers AI without a third-party key. To add web search with source links:
1. Obtain a Tavily API key.
2. In Cloudflare Worker → Settings → Variables and Secrets, add `SEARCH_API_KEY` as an encrypted secret.
3. Redeploy the Worker.

## Optional alternative AI provider
To use an OpenAI-compatible provider instead of Workers AI, add encrypted Worker secret `AI_API_KEY` and plain-text variables `AI_BASE_URL` (the provider's `/v1` base URL) and `AI_MODEL`. The Worker uses that provider when both `AI_API_KEY` and `AI_BASE_URL` are present; otherwise it uses the Cloudflare AI binding.

## Install KnowledgeX in desktop Chrome
1. Open `apps/extension` in the GitHub repository and download the folder, or download the project ZIP and extract it.
2. In Chrome, open `chrome://extensions` and enable Developer mode.
3. Choose **Load unpacked** and select the `apps/extension` folder (the folder containing `manifest.json`).
4. Open the extension's side panel → **Connection settings**.
5. Paste the deployed Worker URL, such as `https://your-worker.workers.dev`, and save it.
6. Highlight text on a webpage, right-click, and choose **Explain with KnowledgeX**.

## Supported file formats in this first release
- PDF: browser-native viewer; copying works when the PDF has a selectable text layer.
- TXT, MD, CSV, JSON, XML, LOG: text viewer.
- HTML/HTM: sanitized HTML preview.
- DOCX: converted to safe HTML for reading; original file remains unchanged.
- Common images: image viewer.
- DOC, MHTML/MHT, EPUB, XLSX, PPTX, ODT/ODS/ODP and scanned-PDF OCR are not yet fully implemented. Unsupported originals can still be downloaded. These need dedicated parsers/converters and will be added in later releases.

## Current release limitations — clearly stated
- Guest mode is implemented. Full registered-account authentication and cloud synchronization are the next development stage; do not treat the account system as complete yet.
- Guest documents and saved research remain in the browser and are not yet synchronized across devices.
- File uploads are opened locally in the browser; persistent R2 document storage and server-side document library are planned next.
- Web-source citations require the optional Tavily key. Without it, the AI returns a general explanation and the interface identifies that no live web sources were supplied.
- Quetta compatibility is not guaranteed until tested on the installed Quetta version. Desktop Chrome is the primary extension target.

## Security notes
- API keys must be stored as Cloudflare Worker secrets, never committed to GitHub.
- Uploaded HTML is sanitized before rendering; MHTML is not executed or rendered in this release.
- The extension stores saved results in Chrome local extension storage.
- Do not upload confidential documents to a public/shared device.

## Architecture
`apps/web` = React/Vite frontend · `workers/api` = Cloudflare Worker API · `apps/extension` = Chrome extension · `packages/shared` = shared TypeScript types.
