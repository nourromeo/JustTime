# Timepieces

Approved direction: the live analog clock remains in its existing position, with the selected dial and atmosphere unchanged. Timepieces explores timekeeping through artifacts, design and engineering.

## Experience
- Automatic discovery: advance one artifact at each real minute boundary.
- Timeline: manually explore chronological periods, with previous/next navigation and category filters. Manual exploration pauses automatic discovery until resumed.
- Reuse the restrained Journey visual language, stable content viewport and accessible source/licence controls. Do not change the clock layout.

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
