# Release quality checks

Run `npm ci && npm run build` inside `frontend/`.

For browser testing, install the pinned runner without changing the existing lockfile:
`npm install --no-save --package-lock=false @playwright/test@1.56.1`,
then `npx playwright install chromium` and `npm run test:e2e`.

Pull request CI runs the TypeScript/Vite build, backend .NET build, and the Chromium viewport suite.
Review the screenshot artifacts from the workflow before merging into `main`.
The site is not release-ready until those checks pass and visual screenshots are approved.
