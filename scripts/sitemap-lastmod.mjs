import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const ledgerFile = "scripts/sitemap-lastmod.json";
export const pageFile = (slug) => path.posix.join(slug, "index.html");

export function contentFingerprint(html) {
  // Ignore layout markup, shared navigation/footer and asset cache versions.
  const main = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || "")
    .replace(/<(nav|div) class="breadcrumb"[^>]*>[\s\S]*?<\/\1>(?:<\/div>)?/i, "");
  const fields = [
    html.match(/<title>([\s\S]*?)<\/title>/i)?.[1],
    html.match(/<meta name="description" content="([^"]*)"/i)?.[1],
    main.replace(/<[^>]+>/g, " "),
    [...main.matchAll(/<(?:a|img)\b[^>]*?\b(?:href|src)="([^"]+)"/gi)].map((m) => m[1].replace(/\?v=[\w-]+$/, "")).join(" "),
    ...[...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)].map((m) => JSON.stringify(JSON.parse(m[1])))
  ];
  return createHash("sha256").update(JSON.stringify(fields.map((field) => field?.replace(/\s+/g, " ").trim() ?? ""))).digest("hex");
}

export function validDate(date) {
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    && !Number.isNaN(Date.parse(date)) && new Date(date).toISOString().slice(0, 10) === date;
}

export function readLedger(root) {
  const file = path.join(root, ledgerFile);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
}

export function lastmodFor(html, entry) {
  return validDate(entry?.date) && entry.fingerprint === contentFingerprint(html) ? entry.date : null;
}
