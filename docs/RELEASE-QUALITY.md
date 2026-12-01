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

## Vercel release control (configured 2026-11-30)
- Project: `nourromeos-projects/frontend` (`prj_Z7Ne22fyDaIwo5m9tygBOFmjV9s6`).
- Auto-assign Custom Production Domains was **disabled** through the authenticated Vercel project settings API on 2026-11-30. Production deployments from `main` may still be built, but must be manually **Promoted** before the configured production domains serve them.
- Preview deployments from `development` and feature branches remain available for testing.
- To release: confirm a green CI run, review the Preview, merge the approved release PR into `main` (with the owner's explicit approval), inspect the staged production build, then receive separate explicit approval to promote it via Vercel **Deployments → ⋯ → Promote**.
- Do not interpret a successful production **build** as owner approval to publish. Never turn auto-assignment back on without the owner's approval.
- GitHub `main` branch protection / required status checks are **not yet technically enforced**; configure them in GitHub Settings → Rules → Rulesets (or Branch protection rules). The rules in `AGENTS.md` still apply meanwhile.
