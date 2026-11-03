# AI draft isolation browser regression

Use Node 24. Install client dependencies and build both Module 7 and Module 8 clients first (`npm ci`, then `npm run build` in each client folder).

Install Playwright in a temporary tools directory outside the repository, then install its Chromium browser. Set `PLAYWRIGHT_MODULE` to the absolute path of that directory's `node_modules/playwright` package. Alternatively, use an existing Playwright installation. `CHROMIUM_PATH` may point to an existing matching Chromium executable; otherwise Playwright uses its installed Chromium.

Run `node browser-tests/draft-isolation.cjs` from the repository root. An optional `COURSE_CODE_ROOT` can select another complete checkout. Results are written beside the script as `draft-isolation-results.json`.

This test uses the actual production clients with controlled fictional API responses. It checks explicit saving, failed-save recovery, successful-save clearing, refresh, logout/account switching and session expiry in both modules. It does not call a live MongoDB database, email system or AI provider. The existing server checks cover their own contracts separately.

The draft state belongs to `TaskComposer`, mounted only in the authenticated view and keyed by user ID. It cannot survive when that view unmounts. Keep this ownership boundary when extending the UI.
