import fs from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { priorityDistrictPages } from "./priority-district-pages.mjs";

const baseline = "81be9e6";
const districtUpdate = "77bebed";
const fileAt = (commit, file) => execFileSync("git", ["show", `${commit}:${file}`], { encoding: "utf8" });
const oldFile = (file) => fileAt(baseline, file);
const districtUpdateFile = (file) => fileAt(districtUpdate, file);
const oldPages = (await import("data:text/javascript;base64," + Buffer.from(oldFile("scripts/priority-district-pages.mjs")).toString("base64"))).priorityDistrictPages;
const currentFile = (file) => fs.readFileSync(file, "utf8");
const field = (html, pattern) => html.match(pattern)?.[1];
const clean = (text) => text.replace(/<[^>]+>/g, "").replaceAll("&amp;", "&").replaceAll("&quot;", '"');

test("Das Bezirksupdate baut auf 81be9e6 auf und erhält Startseite und FAQ", () => {
  execFileSync("git", ["merge-base", "--is-ancestor", baseline, districtUpdate]);
  execFileSync("git", ["merge-base", "--is-ancestor", districtUpdate, "HEAD"]);
  assert.equal(districtUpdateFile("index.html"), oldFile("index.html"));
  assert.equal(districtUpdateFile("scripts/faq-updates.mjs"), oldFile("scripts/faq-updates.mjs"));
});

test("Das Bezirksupdate erhält alle 88 URLs und ihre Metadaten", () => {
  const urls = (html) => [...html.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  const districtUpdateUrls = urls(districtUpdateFile("sitemap.xml"));
  assert.deepEqual(districtUpdateUrls, urls(oldFile("sitemap.xml")));
  assert.equal(districtUpdateUrls.length, 88);
  for (const url of districtUpdateUrls) {
    const file = decodeURIComponent(new URL(url).pathname).slice(1) + "index.html";
    const before = oldFile(file), after = districtUpdateFile(file);
    for (const pattern of [/<title>(.*?)<\/title>/, /<h1[^>]*>(.*?)<\/h1>/, /<meta name="description" content="([^"]+)"/, /<meta name="robots" content="([^"]+)"/, /<link rel="canonical" href="([^"]+)"/]) {
      assert.equal(field(after, pattern), field(before, pattern), file);
    }
    assert.deepEqual([...after.matchAll(/<link rel="alternate"[^>]+>/g)].map(m=>m[0]), [...before.matchAll(/<link rel="alternate"[^>]+>/g)].map(m=>m[0]), file);
    const graphs = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
    assert.deepEqual(graphs(after), graphs(before), file + ": JSON-LD bleibt unverändert");
  }
});

test("alle sechs Bezirksinhalte und FAQ bleiben erhalten; Links passen zu vorhandenen Textstellen", () => {
  assert.equal(Object.keys(priorityDistrictPages).length, 6);
  for (const [slug, page] of Object.entries(priorityDistrictPages)) {
    const before = oldPages[slug];
    for (const key of ["title", "description", "h1", "hero", "intro", "arrival", "areas", "services", "faqs", "image", "imageAlt", "imageCaption", "experience", "servicesIntro"]) {
      if (slug === "schlüsseldienst-pankow" && key === "intro") {
        assert.match(page.intro[0], /vor der Anfahrt den Preis/);
        assert.equal(page.intro[1], before.intro[1], slug + ": intro");
        assert.match(page.intro[2], /Einsatz in Pankow:.*Profilzylinder/);
        continue;
      }
      if (key === "intro" && ["gesundbrunnen", "wedding", "prenzlauerberg", "mitte"].some((district) => slug === "schlüsseldienst-" + district)) {
        assert.deepEqual(page.intro.slice(0, -1), before.intro, slug + ": intro");
        assert.match(page.intro.at(-1), /^Einsatz in /);
        continue;
      }
      assert.deepEqual(page[key], before[key], slug + ": " + key);
    }
    const html = currentFile(slug + "/index.html");
    for (const [index, [phrase, href]] of Object.entries(page.serviceReferences || {})) {
      assert.ok(page.services[index][1].includes(phrase), slug);
      assert.ok(html.includes('<a href="' + href + '">' + phrase + "</a>"), slug);
    }
    const visible = [...html.matchAll(/<details class="faq-item"><summary><h3>(.*?)<\/h3><\/summary><p>(.*?)<\/p><\/details>/g)].map((m) => [clean(m[1]), clean(m[2])]);
    const faq = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap((match) => JSON.parse(match[1])["@graph"])
      .find((entity) => entity["@type"] === "FAQPage");
    assert.ok(visible.length >= 8, slug);
    assert.deepEqual(visible, faq.mainEntity.map((question) => [question.name, question.acceptedAnswer.text]), slug);
    assert.ok(!/\b105\s+(?:Google[- ]?)?Bewertungen/i.test(html), slug);
    assert.equal(page.serviceLinks[2], "/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/");
  }
});

test("Das Bezirksupdate ändert nur sechs Bezirksseiten und die Schlosswechselseite", () => {
  const permitted = new Set([...Object.keys(oldPages), "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln"]);
  const urls = [...districtUpdateFile("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)]
    .map((match) => decodeURIComponent(new URL(match[1]).pathname).replace(/^\/|\/$/g, ""));
  for (const slug of urls.filter((slug) => !permitted.has(slug))) {
    const file = slug ? `${slug}/index.html` : "index.html";
    assert.equal(districtUpdateFile(file), oldFile(file), slug);
  }
});
