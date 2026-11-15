import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { contentFingerprint, lastmodFor, ledgerFile, pageFile, readLedger, validDate } from "./sitemap-lastmod.mjs";

const [date, baseline = "HEAD"] = process.argv.slice(2);
if (!validDate(date)) throw new Error("Usage: node scripts/record-sitemap-lastmod.mjs YYYY-MM-DD [baseline commit]");
const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
const base = git("rev-parse", "--verify", "--end-of-options", baseline + "^{commit}").trim();
const files = new Set(git("ls-tree", "-r", "--name-only", "-z", base).split("\0"));
const urls = [...fs.readFileSync("sitemap.xml", "utf8").matchAll(/<loc>(.*?)<\/loc>/g)];
const old = readLedger(process.cwd());
const next = {};
for (const [, url] of urls) {
  const slug = decodeURIComponent(new URL(url).pathname).replace(/^\/|\/$/g, "");
  const file = pageFile(slug);
  const current = fs.readFileSync(file, "utf8");
  const fingerprint = contentFingerprint(current);
  if (lastmodFor(current, old[slug])) next[slug] = old[slug];
  else if (!files.has(file) || fingerprint !== contentFingerprint(git("show", `${base}:${file}`))) {
    next[slug] = { date, fingerprint, baseline: base };
  }
}
fs.writeFileSync(ledgerFile, JSON.stringify(next, null, 2) + "\n");
console.log(`Recorded ${Object.keys(next).length} verified lastmod entries for ${urls.length} URLs.`);
