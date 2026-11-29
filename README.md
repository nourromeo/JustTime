# JustTime — The Art of Time
An immersive analog clock with cinematic scenes, world time, a design studio and a 3D experience.

## Run locally
Frontend: `cd frontend && npm install && npm run dev` (Node 22+).
Backend: install .NET 10 SDK, start PostgreSQL with `docker compose up -d`, then `dotnet run --project backend/JustTime.Api`. The API listens on http://localhost:5080. Frontend works independently; sharing requires the API. Set `VITE_API_URL` for deployment.

See [project vision](docs/PROJECT.md) and [agent instructions](AGENTS.md). No paid services required locally. Hosting is not configured.

## Journey history content

The optional Journey experience reads static approved history files from `frontend/public/history/`. Rebuild them with `dotnet run --project tools/Journey.ContentBuilder`; see the tool [README](tools/Journey.ContentBuilder/README.md) for source, licence and validation details.

## Timepieces content

Timepieces is a chronological, Journey-style history of timekeeping. Its public approved dataset is `frontend/public/timepieces/evolution.json`; the evolution contract and selection rules are in `docs/TIMEPIECES-EVOLUTION-PLAN.md`. The older collector output remains candidate material only.
