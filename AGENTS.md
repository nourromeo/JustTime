# Agent instructions
Read README.md and docs/PROJECT.md before changes. Preserve the full-screen analog clock, cinematic palette, restrained navigation and accessibility. Use React/TypeScript/Vite, SVG for the clock, Three.js only for immersive effects, ASP.NET Core and PostgreSQL for persistence. Keep features modular. Use IANA time zones and Intl; never hardcode offsets. Respect reduced motion, clean up animation loops, validate API input, never commit secrets. Run frontend build and backend build before claiming success; report untested behavior. Update docs when scope changes. Avoid paid services without owner approval. Do not deploy or change repository settings without approval.

## Release workflow (mandatory)
- All routine changes go to `development`; use `feature/*` branches for larger changes and merge them into development.
- `main` is the approved release branch. Never push directly to main or merge a release PR without explicit owner approval.
- Run CI (frontend build, backend build, Playwright) and review Vercel Preview before opening a release PR from development to main. Require passing checks before merging.
- Owner approval to merge is separate from owner approval to publish. Never promote a deployment or assign production domains without explicit owner approval.
- Required repository configuration: protect main against direct pushes, require pull requests and passing frontend/backend checks. Required Vercel configuration: production branch main, disable automatic assignment of production domains; owner promotes the approved deployment manually.
- Until those settings are verified, treat them as pending administrative tasks, not enforced controls. Do not merge release PRs while automatic production publishing remains enabled unless the owner explicitly approves publishing.
- After release, synchronize development with main without rewriting shared history.
