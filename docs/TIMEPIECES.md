# Timepieces

Approved direction: Timepieces is the third independent experience. It presents a verified artifact image with the shared live SVG clock treatment, while Clock and Journey retain their existing layouts.

## Experience
- Automatic discovery: advance one eligible artifact at each real minute boundary.
- Previous/next navigation pauses automatic discovery until resumed.
- Exclude known rear-view, mechanism, illustration, audio, diagram, map and multi-object assets conservatively at runtime.
- Reuse shared time, selected IANA zone, Silent Mode, source/licence controls and the reusable SVG Clock.

## Content target
500 unique approved entries: Origins 50, Evolution 100, Icons 150, Mechanics 75, Style 125. These are editorial targets, not permission to fabricate or accept weak records. Categories may overlap; assign one primary category per artifact.

## Collection
Build a standalone .NET 10 console tool at tools/Timepieces.ContentBuilder. Start with The Met public-domain collection API; add Smithsonian Open Access and Wikimedia Commons with per-image rights verification. Wikidata may supplement identifiers and dates. Modern manufacturer images require explicit reusable rights. No paid services, runtime AI, or committed credentials.

Store candidates separately from approved records. Keep stable source IDs, title, approximate date or year range, maker, region, type, primary category, mechanism where documented, concise sourced description, source URL, image URL, image rights, attribution and verification status. Preserve unknown fields as unknown. Deduplicate by source identifiers and cross-source artifact identity. Do not invent dates, descriptions or image licences. Review candidates before publication. Export approved JSON to frontend/public/timepieces/. Report actual counts by category and source, rejected entries and rights gaps. Validate schema, unique IDs, chronology and attribution. Do not publish unreviewed candidates.

## Implementation stages
1. Implement and execute collector; inspect a representative sample and rights metadata.
2. Review and expand the library toward 500 approved entries.
3. Build the Timepieces UI with automatic discovery and chronological exploration.
4. Test frontend/backend builds, responsive layout, minute synchronization and accessibility.

## Collection checkpoint

The offline collector at `tools/Timepieces.ContentBuilder` exports only verified records with a source URL, image URL, image-rights field and attribution. Its current approved checkpoint is intentionally below the 500 editorial target: source APIs rate-limited the batch and Smithsonian Open Access was not queried because it requires an owner API key. The checked-in `frontend/public/timepieces/validation-report.json` is the authoritative count, category breakdown and gap report. Continue collection in bounded batches; do not pad categories with unverified or inferred records.

## Experimental diptych sundial

Artifact `met-188849` uses an interpretive Three.js reconstruction instead of the generic SVG overlay. It consumes the shared current instant and computes approximate solar lighting at a fixed Nuremberg reference (49.45 N, 11.08 E), independent of the selected civil time zone. Direct sunlight is disabled below the horizon. Geometry and engravings are illustrative, not a verified replica. Frontend/backend builds and visual checks are pending; do not merge until validated.
