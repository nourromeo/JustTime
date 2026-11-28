# Timepieces Content Builder

Run `dotnet run --project tools/Timepieces.ContentBuilder` to collect public-domain Met records and rights-verified Wikimedia Commons records, keep candidates separate, and export the approved dataset. `--validate` enforces 500 entries, unique IDs, mandatory attribution, image rights and image URL fields.

The tool never uses runtime AI or credentials. Smithsonian Open Access is documented as a source gap because its API needs an owner-provided key; it is not queried without one.
