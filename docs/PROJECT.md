# JustTime — project vision

A playful, non-commercial exploration of time as visual art. No digital clock on the main screen. The analog clock is integrated directly into an atmospheric background, not a physical wall clock.

## Experiences

- Home: live analog clock, automatic local-day palette and cinematic gradients.
- World Time: choose an IANA time zone; display local date and analog time.
- Studio: select scene and dial, share via URL; optional persistent share ID via API.
- Experience: subtle 3D particle field behind the same clock.
- Journey: a restrained, accessible "on this day" collection that follows the selected IANA time zone. Approved static history entries are generated offline from attributed reusable sources; candidates remain separate for editorial review.

## Architecture

React + TypeScript + Vite; SVG dial; CSS atmosphere; Three.js particles and Living Art; ASP.NET Core minimal API; PostgreSQL for shared designs. No weather API or external image dependency is used. Automatic atmosphere uses seven vertically blended artistic sky palettes (dawn, morning, midday, afternoon, sunset, twilight and night), smoothly interpolated through the day. For supported city coordinates, solar sunrise and sunset adapt the transitions to the season; other IANA time zones use local clock-hour fallbacks. Starfield and shooting-star visibility fades with the same day-phase progression. No account system initially.

Journey content is prebuilt by `tools/Journey.ContentBuilder` and served from the frontend's static `public/history` folder. It has no runtime content API or AI dependency.

The frontend has one shared live-time source. The reusable SVG Clock consumes that source, while the Studio's public design list is maintained in `frontend/src/clockDesigns.ts`; legacy URL design values remain supported without being surfaced in the Studio.

Shared runtime configuration—scenes, faces, city/IANA-zone presets, solar-location metadata and the API base URL—lives in `frontend/src/appConfig.ts`. Visual constants that define an individual SVG clock design remain co-located with that design.

## Acceptance

Responsive layout, accurate time zone conversion including DST, smooth hands, reduced-motion support, working scene and dial selection, share links, no required external services for basic clock. Validate persistence and builds before release.

Runtime defaults, storage keys, shared timing, date formatting, and location coordinates are maintained in `appConfig.ts`. Pulse types, preview labels and durations share `pulseConfig.ts`. Component-specific geometry and shader coefficients remain local. The optional API has a separate validation contract; synchronizing it across runtimes requires a shared schema and build verification.

Responsive styles are separated into tokens, layout, scene, Journey and Studio modules. Journey uses natural document scrolling for long entries; its image and text remain side by side. Short landscape viewports use two columns. Studio uses one scrolling surface at a time.

## Release engineering (2026-11)
The interface is separated by feature: `appearance/atmosphere.ts` owns the day-phase palette,
`hooks/useAppPreferences.ts` owns local storage and URL overrides, `components/Studio.tsx` owns the Studio controls,
`components/Navigation.tsx` owns navigation, and `services/shareLink.ts` owns the share-link contract.
Style variables in `styles/tokens.css` are shared design tokens; art palettes and other tunable configuration remain in `appConfig.ts`.
Shader coefficients and SVG geometry are implementation details, not user-configurable values.

Review PR CI (frontend TypeScript + Vite, backend .NET build, browser viewport tests) before merging to `main`.
The browser test matrix covers narrow and wide portrait, tablet, desktop, short landscape, Studio,
Journey with image/text, horizontal overflow, reduced motion, and preference persistence.
The production Vercel deployment is not proof of device-level correctness; inspect screenshots in CI artifacts.

## Release workflow (mandatory)
- All routine changes go to `development`; use `feature/*` branches for larger changes and merge them into development.
- `main` is the approved release branch. Never push directly to main or merge a release PR without explicit owner approval.
- Run CI (frontend build, backend build, Playwright) and review Vercel Preview before opening a release PR from development to main. Require passing checks before merging.
- Owner approval to merge is separate from owner approval to publish. Never promote a deployment or assign production domains without explicit owner approval.
- Required repository configuration: protect main against direct pushes, require pull requests and passing frontend/backend checks. Required Vercel configuration: production branch main, disable automatic assignment of production domains; owner promotes the approved deployment manually.
- Until those settings are verified, treat them as pending administrative tasks, not enforced controls. Do not merge release PRs while automatic production publishing remains enabled unless the owner explicitly approves publishing.
- After release, synchronize development with main without rewriting shared history.
