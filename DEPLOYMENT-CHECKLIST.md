# Deployment checklist (no local terminal required)

## Before deployment
- [ ] Extract `docusphere-knowledgex-upload-ready.zip`.
- [ ] Upload the contents of its `docusphere-knowledgex` folder to the root of a new GitHub repository.
- [ ] Connect that repository to Cloudflare Workers Builds.

## Cloudflare Workers Builds
- [ ] Root directory: `/`
- [ ] Build command: `npm install && npm run build`
- [ ] Deploy command: `npx wrangler deploy --config workers/api/wrangler.toml`
- [ ] Deploy branch: `main`
- [ ] Trigger deployment.

## Verify
- [ ] Open the deployed Worker homepage.
- [ ] Open `/api/health` and confirm `ok: true`.
- [ ] Upload a sample TXT, DOCX and text-based PDF to test reading and copying.
- [ ] Submit a research topic and verify English and Bangla outputs.

## Optional search
- [ ] Add encrypted Worker secret `SEARCH_API_KEY` for Tavily.
- [ ] Redeploy.

## KnowledgeX extension
- [ ] Open Chrome `chrome://extensions`.
- [ ] Enable Developer mode and choose Load unpacked.
- [ ] Select the `apps/extension` folder.
- [ ] In extension → Connection settings, paste the deployed Worker URL.
- [ ] Highlight text on a webpage and test the context-menu action.

**Account login, cloud document storage, cross-device sync and OCR are not included in this initial deployment package. They are planned follow-up milestones.**
