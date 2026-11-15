import assert from "node:assert/strict";
import { test } from "node:test";
import { contentFingerprint, lastmodFor } from "./sitemap-lastmod.mjs";

const page = '<title>Türöffnung</title><main><h1>Türöffnung</h1><p>Ab 59 €</p><img src="/foto.jpg?v=a"></main>';
const entry = { date: "2026-11-15", fingerprint: contentFingerprint(page) };

test("unveränderter Inhalt behält das belegte Datum", () => {
  assert.equal(lastmodFor(page, entry), entry.date);
  assert.equal(lastmodFor(page.replace("?v=a", "?v=b").replace("<p>", '<p class="price">'), entry), entry.date);
});
test("geänderte Preise oder Titel haben ohne neuen Nachweis kein lastmod", () => {
  assert.equal(lastmodFor(page.replace("59 €", "79 €"), entry), null);
  assert.equal(lastmodFor(page.replace("<title>Türöffnung", "<title>Notdienst"), entry), null);
});
test("fehlende und ungültige Datumsangaben werden weggelassen", () => {
  assert.equal(lastmodFor(page), null);
  assert.equal(lastmodFor(page, { ...entry, date: "2026-02-30" }), null);
});
