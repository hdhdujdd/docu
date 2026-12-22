# KnowledgeX extension

Build with `npm run build:extension` from repository root. In `sidepanel.js`, replace `API_BASE` with the deployed Worker URL. Then open `chrome://extensions`, enable Developer mode, choose **Load unpacked**, and select `apps/extension/dist`.

The extension uses selected text from the context menu, a side panel, browser-local saved results, and the shared research API. It currently requests broad website host access so the context menu works across pages; this can be tightened to the Worker host plus context-menu selection flow in a later permission review. Quetta compatibility is not guaranteed: it depends on that browser's support for Chromium Manifest V3, sidePanel, contextMenus, and extension APIs.
