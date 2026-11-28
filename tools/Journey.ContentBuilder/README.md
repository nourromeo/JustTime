# Journey Content Builder

`dotnet run --project tools/Journey.ContentBuilder` downloads Wikipedia's reusable On This Day feed for every Gregorian date, adds a small NASA public-history supplement, filters and ranks candidates, then writes:

- `data/candidates/MM-DD.json`: traceable editorial candidates (maximum 24)
- `frontend/public/history/MM-DD.json`: approved Journey entries (maximum 10)

Each entry keeps its original source URL, optional image URL, provenance and licensing guidance. The tool does not copy image files: Wikimedia image licences vary by file and must be checked at its linked file page. `dotnet run --project tools/Journey.ContentBuilder -- --validate` checks that all 366 approved files exist, have at most ten entries and have a verified source URL.

Source material is collected at build time only; the frontend has no runtime AI or third-party content dependency.
