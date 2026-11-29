import { readFile } from "node:fs/promises";

const file = new URL("../../frontend/public/timepieces/evolution.json", import.meta.url);
const data = JSON.parse(await readFile(file, "utf8"));
const categories = new Set(["artifact", "inventor", "invention", "technology", "civilization", "milestone"]);
const required = ["id", "year", "dateLabel", "category", "title", "text", "sourceName", "sourceUrl", "imageUrl", "imageSourceUrl", "imageCredit", "license", "verified"];
const errors = [];
if (data.schemaVersion !== 1 || !Array.isArray(data.items)) errors.push("Expected schemaVersion 1 and items array.");
const ids = new Set();
for (const item of data.items ?? []) {
  for (const key of required) if (item[key] === undefined || item[key] === "") errors.push(`${item.id ?? "unknown"}: missing ${key}`);
  if (!Number.isInteger(item.year) || item.year === 0) errors.push(`${item.id}: invalid year`);
  if (!categories.has(item.category)) errors.push(`${item.id}: invalid category`);
  if (!item.verified) errors.push(`${item.id}: not verified`);
  if (ids.has(item.id)) errors.push(`${item.id}: duplicate id`); ids.add(item.id);
}
const count = (key) => Object.fromEntries([...new Set(data.items.map(key))].map(value => [value, data.items.filter(x => key(x) === value).length]));
const era = ({year}) => year < 500 ? "ancient" : year < 1500 ? "medieval" : year < 1800 ? "early-modern" : year < 1900 ? "industrial" : year < 1949 ? "electronic" : "modern";
console.log(JSON.stringify({approved:data.items.length, sources:count(x=>x.sourceName), categories:count(x=>x.category), eras:count(era), errors}, null, 2));
process.exitCode = errors.length ? 1 : 0;
