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
