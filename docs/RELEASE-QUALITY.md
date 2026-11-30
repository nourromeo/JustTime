# Release quality checks

Run `npm ci && npm run build` inside `frontend/`.

For browser testing, install the pinned runner without changing the existing lockfile:
`npm install --no-save --package-lock=false @playwright/test@1.56.1`,
then `npx playwright install chromium` and `npm run test:e2e`.

Pull request CI runs the TypeScript/Vite build, backend .NET build, and the Chromium viewport suite.
Review the screenshot artifacts from the workflow before merging into `main`.
The site is not release-ready until those checks pass and visual screenshots are approved.

## Release workflow (mandatory)
- All routine changes go to `development`; use `feature/*` branches for larger changes and merge them into development.
- `main` is the approved release branch. Never push directly to main or merge a release PR without explicit owner approval.
- Run CI (frontend build, backend build, Playwright) and review Vercel Preview before opening a release PR from development to main. Require passing checks before merging.
- Owner approval to merge is separate from owner approval to publish. Never promote a deployment or assign production domains without explicit owner approval.
- Required repository configuration: protect main against direct pushes, require pull requests and passing frontend/backend checks. Required Vercel configuration: production branch main, disable automatic assignment of production domains; owner promotes the approved deployment manually.
- Until those settings are verified, treat them as pending administrative tasks, not enforced controls. Do not merge release PRs while automatic production publishing remains enabled unless the owner explicitly approves publishing.
- After release, synchronize development with main without rewriting shared history.
