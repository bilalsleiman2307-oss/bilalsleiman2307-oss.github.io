import fs from "node:fs";
import path from "node:path";
import { internationalPages, internationalSlugs } from "./international-pages.mjs";
import { internationalGuides } from "./international-guides.mjs";
import { priorityDistrictPages, priorityDistrictSlugs } from "./priority-district-pages.mjs";
import { lastmodFor, pageFile, readLedger } from "./sitemap-lastmod.mjs";
import { faqAdditions, faqReplacements } from "./faq-updates.mjs";
import { districtCustomerFaq, localCustomerFaq, pageCustomerFaq } from "./customer-faq.mjs";

const root = process.cwd();
const site = "https://www.trust-schluesseldienstberlin.de";
const phone = "03040563878";
const phoneDisplay = "03040563878";
const schemaPhone = "+49 30 40563878";
const internationalPhone = `tel:${schemaPhone.replace(/\s/g, "")}`;
const email = "schluesseldienst@trust-bm-service.de";
const streetAddress = "Ramlerstr. 2a";
const businessId = `${site}/#business`;
const websiteId = `${site}/#website`;
const businessDescription = "Trust Schlüsseldienst Berlin ist ein 24/7 erreichbarer Schlüsseldienst und Schlüsselnotdienst in Berlin. Das Unternehmen bietet Türöffnungen bei zugefallenen und abgeschlossenen Türen, Schlosswechsel, Schließzylinderwechsel, Hilfe bei Schlüsselverlust oder abgebrochenen Schlüsseln sowie Einbruchschutz und Sicherheitstechnik. Preise und Anfahrt werden vor Arbeitsbeginn transparent abgestimmt.";
const version = "trust-redesign-16";
const styleVersion = "trust-mobile-20261212";
const heroPreloads = '<link rel="preload" as="image" href="/assets/images/trust-servicefahrzeug-berlin-720.webp?v=2" media="(max-width: 860px)" fetchpriority="high"><link rel="preload" as="image" href="/assets/images/trust-servicefahrzeug-berlin.webp?v=2" media="(min-width: 861px)" fetchpriority="high">';
const homepageStyleVersion = "trust-redesign-19";
const googleReviewUrl = "https://share.google/eskADN8c4gLAJoF4b";
const googleWriteReviewUrl = "https://g.page/r/Cb7_XP5XHV96ECE/review";
const googleReviewBadge = `<a class="google-review-badge" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer" aria-label="Google Bewertungen ansehen"><span class="google-word" aria-hidden="true"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span><span class="review-stars" aria-hidden="true">★★★★★</span><span class="review-text"><strong>5,0</strong> Sterne</span></a>`;
const phoneIcon = `<svg class="home-action-svg" aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path fill="currentColor" d="M6.6 2.8c.5-.2 1.1 0 1.4.5l1.8 3.5c.2.5.1 1-.3 1.4L8 9.5c1.2 2.5 3.2 4.5 5.7 5.7l1.3-1.5c.4-.4.9-.5 1.4-.3l3.5 1.8c.5.3.7.8.5 1.4l-.8 3c-.2.7-.8 1.2-1.5 1.2C9.7 20.8 3.2 14.3 3.2 6c0-.7.5-1.3 1.2-1.5l2.2-.7Z"/></svg>`;
const whatsappIcon = `<svg class="home-action-svg home-whatsapp-svg" aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M20.2 11.6a8.2 8.2 0 0 1-11.9 7.3L4 20l1.2-4.1a8.2 8.2 0 1 1 15-4.3Z"/><path fill="currentColor" d="M8.4 7.1c.3-.1.6 0 .8.3l1 1.9c.1.3.1.6-.2.8l-.8.7a7.3 7.3 0 0 0 3.2 3.2l.7-.8c.2-.2.5-.3.8-.2l1.9 1c.3.2.4.5.3.8l-.4 1.5c-.1.4-.5.7-.9.7a8.8 8.8 0 0 1-8.6-8.6c0-.4.3-.8.7-.9l1.5-.4Z"/></svg>`;

const allIndexes = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory() || [".git", "assets", "scripts", "naLogImpressions"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    const index = path.join(full, "index.html");
    if (fs.existsSync(index)) allIndexes.push(path.relative(root, full).replaceAll("\\", "/"));
    walk(full);
  }
}
walk(root);
// Explicitly register scheduled guide routes even on a fresh checkout.
const durationGuideSlug = "ratgeber/dauer-tueroeffnung";
const securityGuideSlug = "ratgeber/zusatzschloss-vergleich";
const transponderGuideSlug = "ratgeber/transponder-studentenwohnheim-verloren-berlin";
if (!allIndexes.includes(durationGuideSlug)) allIndexes.splice(allIndexes.indexOf("ratgeber") + 1, 0, durationGuideSlug);
for (const slug of [securityGuideSlug, transponderGuideSlug, ...internationalSlugs, ...Object.keys(internationalGuides)]) if (!allIndexes.includes(slug)) allIndexes.push(slug);
const newDistrictSlugs = [
  "schlüsseldienst-tiergarten", "schlüsseldienst-tegel", "schlüsseldienst-wittenau", "schlüsseldienst-hellersdorf", "schlüsseldienst-hohenschoenhausen",
  "schlüsseldienst-lichterfelde", "schlüsseldienst-mariendorf", "schlüsseldienst-britz", "schlüsseldienst-adlershof", "schlüsseldienst-westend",
  "schlüsseldienst-friedenau", "schlüsseldienst-dahlem", "schlüsseldienst-grunewald", "schlüsseldienst-schmargendorf", "schlüsseldienst-siemensstadt",
  "schlüsseldienst-haselhorst", "schlüsseldienst-lankwitz", "schlüsseldienst-marienfelde", "schlüsseldienst-buckow", "schlüsseldienst-biesdorf",
  "schlüsseldienst-friedrichsfelde", "schlüsseldienst-karlshorst", "schlüsseldienst-rummelsburg", "schlüsseldienst-fennpfuhl",
  "schlüsseldienst-niederschoenhausen", "schlüsseldienst-wilhelmsruh", "schlüsseldienst-rosenthal", "schlüsseldienst-baumschulenweg",
  "schlüsseldienst-johannisthal", "schlüsseldienst-friedrichshagen"
];
for (const slug of newDistrictSlugs) if (!allIndexes.includes(slug)) allIndexes.push(slug);
if (!allIndexes.includes("sitemap")) allIndexes.push("sitemap");

const canonicalRoutes = new Map([
  ["startseite", ""],
  ["schlüsseldienst-köpenick", "schlüsseldienst-koepenick"],
  ["schlüsseldienst-schöneberg", "schlüsseldienst-schoeneberg"],
  ["schlüsseldienst-französisch-buchholz", "schlüsseldienst-franzoesisch-buchholz"],
  ["leistung/schlüsseldienst-berlin-türöffnung-notdienst-24h", "türöffnung-berlin-24h-notdienst"],
  ["türöffnung-berlin-kosten", "schlüsseldienst-berlin-preise"],
  ["tür-zugefallen-was-tun", "ratgeber/tuer-zugefallen-berlin"],
  ["ratgeber/tuer-zugefallen-pankow", "ratgeber/tuer-zugefallen-berlin"],
  ["ratgeber/tuer-zugefallen-wedding", "ratgeber/tuer-zugefallen-berlin"],
  ["ratgeber/schluessel-verloren-gesundbrunnen", "ratgeber/schluessel-verloren-berlin"],
  ["ratgeber/schluessel-verloren-mitte", "ratgeber/schluessel-verloren-berlin"]
]);

const legacyHtmlRoutes = new Map([
  ["impressum.html", "impressum"],
  ["schluesseldienst-gesundbrunnen.html", "schlüsseldienst-gesundbrunnen"],
  ["schluesseldienst-lichtenberg.html", "schlüsseldienst-lichtenberg"],
  ["schluesseldienst-marzahn.html", "schlüsseldienst-marzahn"],
  ["schluesseldienst-neukoelln.html", "schlüsseldienst-neukölln"],
  ["schluesseldienst-pankow.html", "schlüsseldienst-pankow"],
  ["schluesseldienst-prenzlauerberg.html", "schlüsseldienst-prenzlauerberg"],
  ["schluesseldienst-schoeneberg.html", "schlüsseldienst-schoeneberg"],
  ["schluesseldienst-spandau.html", "schlüsseldienst-spandau"],
  ["schluesseldienst-tempelhof.html", "schlüsseldienst-tempelhof"],
  ["schluesseldienst-treptow.html", "schlüsseldienst-treptow"],
  ["schluesseldienst-wedding.html", "schlüsseldienst-wedding"],
  ["schluesseldienst-wilmersdorf.html", "schlüsseldienst-wilmersdorf"]
]);

const districtNames = {
  "adlershof":"Adlershof", "biesdorf":"Biesdorf", "britz":"Britz", "buch":"Buch", "buckow":"Buckow", "charlottenburg":"Charlottenburg", "dahlem":"Dahlem", "franzoesisch-buchholz":"Französisch Buchholz", "französisch-buchholz":"Französisch Buchholz", "friedenau":"Friedenau", "frohnau":"Frohnau", "grunewald":"Grunewald",
  "friedrichshain":"Friedrichshain", "friedrichsfelde":"Friedrichsfelde", "friedrichshagen":"Friedrichshagen", "fennpfuhl":"Fennpfuhl", "gesundbrunnen":"Gesundbrunnen", "koepenick":"Köpenick", "köpenick":"Köpenick",
  "baumschulenweg":"Baumschulenweg", "haselhorst":"Haselhorst", "heiligensee":"Heiligensee", "hellersdorf":"Hellersdorf", "hermsdorf":"Hermsdorf", "hohenschoenhausen":"Hohenschönhausen", "johannisthal":"Johannisthal", "karlshorst":"Karlshorst", "karow":"Karow", "kaulsdorf":"Kaulsdorf", "kladow":"Kladow", "kreuzberg":"Kreuzberg", "lankwitz":"Lankwitz", "lichtenberg":"Lichtenberg", "lichtenrade":"Lichtenrade", "lichterfelde":"Lichterfelde", "mahlsdorf":"Mahlsdorf", "mariendorf":"Mariendorf", "marienfelde":"Marienfelde", "marzahn":"Marzahn", "mitte":"Mitte", "moabit":"Moabit", "mueggelheim":"Müggelheim",
  "neukölln":"Neukölln", "niederschoenhausen":"Niederschönhausen", "pankow":"Pankow", "prenzlauerberg":"Prenzlauer Berg", "reinickendorf":"Reinickendorf", "rosenthal":"Rosenthal", "rummelsburg":"Rummelsburg",
  "rahnsdorf":"Rahnsdorf", "rudow":"Rudow", "schmargendorf":"Schmargendorf", "schoeneberg":"Schöneberg", "schöneberg":"Schöneberg", "siemensstadt":"Siemensstadt", "spandau":"Spandau", "staaken":"Staaken", "steglitz":"Steglitz", "tempelhof":"Tempelhof",
  "tegel":"Tegel", "tiergarten":"Tiergarten", "treptow":"Treptow", "wannsee":"Wannsee", "wedding":"Wedding", "weißensee":"Weißensee", "westend":"Westend", "wilmersdorf":"Wilmersdorf", "wilhelmsruh":"Wilhelmsruh", "wittenau":"Wittenau", "zehlendorf":"Zehlendorf"
};
const districtRoutes = allIndexes.filter((r) => r.startsWith("schlüsseldienst-") && districtNames[r.slice(16)] && !canonicalRoutes.has(r));

const districtNeighbors = {
  adlershof: ["johannisthal", "treptow", "koepenick", "rudow"], baumschulenweg: ["treptow", "johannisthal", "neukölln", "adlershof"], biesdorf: ["friedrichsfelde", "marzahn", "kaulsdorf", "hellersdorf", "karlshorst"], britz: ["neukölln", "buckow", "rudow", "tempelhof"],
  buch: ["karow", "pankow", "franzoesisch-buchholz"], buckow: ["britz", "rudow", "lichtenrade", "marienfelde"], charlottenburg: ["westend", "wilmersdorf", "tiergarten", "moabit"],
  dahlem: ["zehlendorf", "schmargendorf", "grunewald", "lichterfelde"], "franzoesisch-buchholz": ["pankow", "karow", "buch", "weißensee", "niederschoenhausen"], friedenau: ["schoeneberg", "wilmersdorf", "steglitz", "tempelhof"],
  fennpfuhl: ["lichtenberg", "hohenschoenhausen", "weißensee", "friedrichshain"], friedrichshain: ["kreuzberg", "rummelsburg", "lichtenberg", "mitte", "fennpfuhl"], friedrichsfelde: ["lichtenberg", "karlshorst", "rummelsburg", "biesdorf"], friedrichshagen: ["koepenick", "rahnsdorf", "mueggelheim", "adlershof"], frohnau: ["hermsdorf", "reinickendorf", "heiligensee"], gesundbrunnen: ["wedding", "mitte", "pankow", "reinickendorf"],
  grunewald: ["schmargendorf", "wilmersdorf", "dahlem", "westend", "wannsee"], haselhorst: ["siemensstadt", "spandau", "westend", "tegel", "staaken"], heiligensee: ["tegel", "frohnau", "hermsdorf", "reinickendorf"],
  hellersdorf: ["kaulsdorf", "mahlsdorf", "marzahn", "biesdorf"], hermsdorf: ["frohnau", "wittenau", "reinickendorf", "heiligensee", "rosenthal"], hohenschoenhausen: ["weißensee", "lichtenberg", "marzahn", "pankow", "fennpfuhl"],
  johannisthal: ["adlershof", "baumschulenweg", "treptow", "rudow"], karlshorst: ["friedrichsfelde", "lichtenberg", "rummelsburg", "adlershof"], karow: ["buch", "franzoesisch-buchholz", "pankow", "weißensee"], kaulsdorf: ["hellersdorf", "mahlsdorf", "biesdorf", "marzahn"], kladow: ["spandau", "staaken", "wannsee"],
  koepenick: ["adlershof", "treptow", "mueggelheim", "rahnsdorf"], kreuzberg: ["friedrichshain", "neukölln", "mitte", "tempelhof", "tiergarten", "schoeneberg"], lankwitz: ["steglitz", "lichterfelde", "mariendorf", "marienfelde"],
  lichtenberg: ["fennpfuhl", "friedrichsfelde", "rummelsburg", "hohenschoenhausen", "karlshorst"], lichtenrade: ["marienfelde", "mariendorf", "buckow", "tempelhof"], lichterfelde: ["steglitz", "lankwitz", "dahlem", "zehlendorf"],
  mahlsdorf: ["kaulsdorf", "hellersdorf", "biesdorf", "rahnsdorf"], mariendorf: ["tempelhof", "marienfelde", "lichtenrade", "lankwitz"], marienfelde: ["mariendorf", "lichtenrade", "lankwitz", "buckow"],
  marzahn: ["hellersdorf", "biesdorf", "lichtenberg", "hohenschoenhausen"], mitte: ["tiergarten", "wedding", "gesundbrunnen", "friedrichshain"], moabit: ["tiergarten", "charlottenburg", "wedding", "mitte"],
  mueggelheim: ["koepenick", "rahnsdorf", "friedrichshagen"], "neukölln": ["kreuzberg", "britz", "baumschulenweg", "tempelhof"], niederschoenhausen: ["pankow", "wilhelmsruh", "rosenthal", "franzoesisch-buchholz"], pankow: ["niederschoenhausen", "weißensee", "wilhelmsruh", "gesundbrunnen"],
  prenzlauerberg: ["pankow", "weißensee", "mitte", "friedrichshain"], rahnsdorf: ["friedrichshagen", "mueggelheim", "koepenick", "mahlsdorf"], reinickendorf: ["wittenau", "wilhelmsruh", "tegel", "wedding"], rosenthal: ["niederschoenhausen", "wilhelmsruh", "franzoesisch-buchholz", "pankow", "wittenau"], rummelsburg: ["friedrichshain", "lichtenberg", "friedrichsfelde", "karlshorst"],
  rudow: ["buckow", "britz", "adlershof", "neukölln", "johannisthal"], schmargendorf: ["wilmersdorf", "grunewald", "dahlem", "charlottenburg"], schoeneberg: ["friedenau", "tempelhof", "wilmersdorf", "kreuzberg"],
  siemensstadt: ["haselhorst", "spandau", "westend", "charlottenburg"], spandau: ["haselhorst", "siemensstadt", "staaken", "kladow"], staaken: ["spandau", "kladow", "haselhorst"],
  steglitz: ["lankwitz", "lichterfelde", "friedenau", "dahlem"], tegel: ["reinickendorf", "heiligensee", "wittenau", "haselhorst", "siemensstadt"], tempelhof: ["schoeneberg", "mariendorf", "kreuzberg", "neukölln"],
  tiergarten: ["mitte", "moabit", "charlottenburg", "wedding"], treptow: ["baumschulenweg", "adlershof", "friedrichshain", "neukölln", "johannisthal"], wannsee: ["zehlendorf", "kladow", "dahlem"],
  wedding: ["gesundbrunnen", "reinickendorf", "mitte", "moabit"], "weißensee": ["pankow", "prenzlauerberg", "hohenschoenhausen", "lichtenberg", "karow", "fennpfuhl"], westend: ["charlottenburg", "spandau", "siemensstadt", "grunewald"],
  wilmersdorf: ["charlottenburg", "schmargendorf", "friedenau", "grunewald", "schoeneberg"], wilhelmsruh: ["niederschoenhausen", "rosenthal", "reinickendorf", "pankow"], wittenau: ["reinickendorf", "hermsdorf", "tegel", "wilhelmsruh"], zehlendorf: ["dahlem", "lichterfelde", "wannsee", "grunewald"]
};

const districtDescriptions = {
  "schlüsseldienst-adlershof": "Schlüsseldienst Berlin Adlershof: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnungen und Gewerberäume klären wir Türzustand und Preis vorab.",
  "schlüsseldienst-britz": "Schlüsseldienst Berlin Britz: Türöffnung ab 59 €, 24/7 erreichbar. Bei Altbau, Siedlungshaus oder Wohnanlage stimmen wir Anfahrt und Kosten vorher ab.",
  "schlüsseldienst-biesdorf": "Schlüsseldienst Berlin Biesdorf: Türöffnung ab 59 €, 24/7 erreichbar. Für Haus-, Wohnungs- und Nebentüren klären wir Anfahrt und Festpreis vorher.",
  "schlüsseldienst-buckow": "Schlüsseldienst Berlin Buckow: Türöffnung ab 59 €, 24/7 erreichbar. Ob Wohnanlage oder Reihenhaus, Türzustand und Kosten besprechen wir vorab.",
  "schlüsseldienst-buch": "Schlüsseldienst Berlin Buch: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnhäuser und Türen nahe dem Klinikum klären wir Anfahrt und Preis vorab.",
  "schlüsseldienst-charlottenburg": "In Charlottenburg ausgesperrt? Zugefallene Tür ab 59 € öffnen lassen. Wir klären Anfahrt, mögliche Zuschläge und Gesamtpreis vorab. Rund um die Uhr erreichbar.",
  "schlüsseldienst-dahlem": "Schlüsseldienst Berlin Dahlem: Türöffnung ab 59 €, 24/7 erreichbar. Bei Wohnhaus, Villa oder Institut klären wir Berechtigung, Zufahrt und Preis vorher.",
  "schlüsseldienst-franzoesisch-buchholz": "Schlüsseldienst Berlin Französisch Buchholz: Türöffnung ab 59 €, 24/7 erreichbar. Vor der Anfahrt besprechen wir Schloss, Anfahrtsweg und Kosten.",
  "schlüsseldienst-friedrichshain": "Schlüsseldienst Berlin Friedrichshain: Türöffnung ab 59 €, 24/7 erreichbar. Bei zugefallener oder verriegelter Tür klären wir den Preis vorab.",
  "schlüsseldienst-friedenau": "Schlüsseldienst Berlin Friedenau: Türöffnung ab 59 €, 24/7 erreichbar. Für Altbauwohnungen und Hinterhäuser stimmen wir Eingang, Anfahrt und Kosten ab.",
  "schlüsseldienst-frohnau": "Schlüsseldienst Berlin Frohnau: Türöffnung ab 59 €, 24/7 erreichbar. Bei Haus- und Wohnungstüren vereinbaren wir Anfahrt, Vorgehen und Preis vorher.",
  "schlüsseldienst-grunewald": "Schlüsseldienst Berlin Grunewald: Türöffnung ab 59 €, 24/7 erreichbar. Bei Häusern und Grundstückszugängen besprechen wir betroffene Tür und Kosten vorab.",
  "schlüsseldienst-gesundbrunnen": "Schlüsseldienst Berlin Gesundbrunnen: Türöffnung ab 59 €, 24/7 erreichbar. Anfahrt und Preis klären wir vor dem konkreten Einsatz direkt am Telefon.",
  "schlüsseldienst-haselhorst": "Schlüsseldienst Berlin Haselhorst: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnhöfe und Mehrfamilienhäuser klären wir Eingang, Türart und Preis vorab.",
  "schlüsseldienst-heiligensee": "Schlüsseldienst Berlin Heiligensee: Türöffnung ab 59 €, 24/7 erreichbar. Für die Randlage stimmen wir Adresse, Anfahrt und Festpreis genau vorher ab.",
  "schlüsseldienst-hellersdorf": "Schlüsseldienst Berlin Hellersdorf: Türöffnung ab 59 €, 24/7 erreichbar. Aufgang, Etage, Türzustand und Festpreis werden vor der Anfahrt geklärt.",
  "schlüsseldienst-hermsdorf": "Schlüsseldienst Berlin Hermsdorf: Türöffnung ab 59 €, 24/7 erreichbar. Türart, Schloss und Anfahrtsweg besprechen wir passend zur Adresse vorab.",
  "schlüsseldienst-hohenschoenhausen": "Schlüsseldienst Berlin Hohenschönhausen: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnanlagen und Häuser besprechen wir Zugang und Kosten vorab.",
  "schlüsseldienst-karow": "Schlüsseldienst Berlin Karow: Türöffnung ab 59 €, 24/7 erreichbar. Ob Alt-Karow oder Neubaugebiet, den konkreten Aufwand klären wir vor Beginn.",
  "schlüsseldienst-kaulsdorf": "Schlüsseldienst Berlin Kaulsdorf: Türöffnung ab 59 €, 24/7 erreichbar. Für individuell gesicherte Haustüren prüfen wir die Angaben vor der Anfahrt.",
  "schlüsseldienst-kladow": "Schlüsseldienst Berlin Kladow: Türöffnung ab 59 €, 24/7 erreichbar. Wegen der Wege im Südwesten werden Anfahrt und Preis am Telefon genau vereinbart.",
  "schlüsseldienst-koepenick": "Schlüsseldienst Berlin Köpenick: Türöffnung ab 59 €, 24/7 erreichbar. Ob zugefallen oder abgeschlossen, Ablauf und Kosten stehen vorher fest.",
  "schlüsseldienst-kreuzberg": "Schlüsseldienst Berlin Kreuzberg: Türöffnung ab 59 €, 24/7 erreichbar. Wir fragen nach der Türsituation und vereinbaren Anfahrt und Preis vorab.",
  "schlüsseldienst-lankwitz": "Schlüsseldienst Berlin Lankwitz: Türöffnung ab 59 €, 24/7 erreichbar. Bei Wohnung, Reihenhaus oder Gewerberaum werden Anfahrt und Kosten vorher geklärt.",
  "schlüsseldienst-lichtenberg": "Schlüsseldienst Berlin Lichtenberg: Türöffnung ab 59 €, 24/7 erreichbar. Bei Schlüsselverlust oder Defekt besprechen wir das Vorgehen vor Beginn.",
  "schlüsseldienst-lichtenrade": "Schlüsseldienst Berlin Lichtenrade: Türöffnung ab 59 €, 24/7 erreichbar. Türzustand, Adresse und Kosten klären wir vor der Fahrt in den Berliner Süden.",
  "schlüsseldienst-lichterfelde": "Schlüsseldienst Berlin Lichterfelde: Türöffnung ab 59 €, 24/7 erreichbar. Bei Haus- und Wohnungstüren vereinbaren wir Anfahrt und Leistung vorher.",
  "schlüsseldienst-mahlsdorf": "Schlüsseldienst Berlin Mahlsdorf: Türöffnung ab 59 €, 24/7 erreichbar. Bei Haus-, Neben- und Wohnungstüren nennen wir Ablauf und Kosten vor Beginn.",
  "schlüsseldienst-mariendorf": "Schlüsseldienst Berlin Mariendorf: Türöffnung ab 59 €, 24/7 erreichbar. Türart, Verriegelung, Anfahrt und konkrete Kosten klären wir vor dem Einsatz.",
  "schlüsseldienst-marienfelde": "Schlüsseldienst Berlin Marienfelde: Türöffnung ab 59 €, 24/7 erreichbar. Für Siedlungshaus und Wohnanlage vereinbaren wir Anfahrt und Preis telefonisch.",
  "schlüsseldienst-marzahn": "Schlüsseldienst Berlin Marzahn: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnungstüren und Zylinderprobleme erhalten Sie vorab klare Kosten.",
  "schlüsseldienst-mitte": "Schlüsseldienst Berlin Mitte: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnung, Büro oder Gewerbe klären wir Preis und Anfahrt vor Arbeitsbeginn.",
  "schlüsseldienst-moabit": "Schlüsseldienst Berlin Moabit: Türöffnung ab 59 €, 24/7 erreichbar. Von der ersten Schilderung bis zur Öffnung bleiben Ablauf und Kosten klar.",
  "schlüsseldienst-mueggelheim": "Schlüsseldienst Berlin Müggelheim: Türöffnung ab 59 €, 24/7 erreichbar. Für die Anfahrt im Südosten vereinbaren wir Adresse und Festpreis telefonisch.",
  "schlüsseldienst-neukölln": "Schlüsseldienst Berlin Neukölln: Türöffnung ab 59 €, 24/7 erreichbar. Tür zu, Schlüssel weg oder Schloss defekt? Den Preis nennen wir vorher.",
  "schlüsseldienst-pankow": "Schlüsseldienst Berlin Pankow: Türöffnung ab 59 €, 24/7 erreichbar. Türart, Anfahrt und mögliche Zusatzarbeiten stimmen wir vor dem Einsatz ab.",
  "schlüsseldienst-prenzlauerberg": "Schlüsseldienst Berlin Prenzlauer Berg: Türöffnung ab 59 €, rund um die Uhr erreichbar. Den konkreten Preis vereinbaren wir vor der Anfahrt.",
  "schlüsseldienst-reinickendorf": "Schlüsseldienst Berlin Reinickendorf: Türöffnung ab 59 €, 24/7 erreichbar. Die Konditionen nennen wir passend zur Türsituation vor der Anfahrt.",
  "schlüsseldienst-rahnsdorf": "Schlüsseldienst Berlin Rahnsdorf: Türöffnung ab 59 €, 24/7 erreichbar. In Hessenwinkel und Wilhelmshagen klären wir Strecke und Preis adressbezogen.",
  "schlüsseldienst-rudow": "Schlüsseldienst Berlin Rudow: Türöffnung ab 59 €, 24/7 erreichbar. Ob Tür zugefallen, verriegelt oder Schloss defekt: Der Preis wird vorher geklärt.",
  "schlüsseldienst-schmargendorf": "Schlüsseldienst Berlin Schmargendorf: Türöffnung ab 59 €, 24/7 erreichbar. Für Altbau und Wohnhaus klären wir Schloss, Anfahrt und Kosten vor Beginn.",
  "schlüsseldienst-schoeneberg": "Schlüsseldienst Berlin Schöneberg: Türöffnung ab 59 €, 24/7 erreichbar. Wir prüfen Schloss und Beschlag und erklären die Kosten vor Arbeitsbeginn.",
  "schlüsseldienst-siemensstadt": "Schlüsseldienst Berlin Siemensstadt: Türöffnung ab 59 €, 24/7 erreichbar. Aufgang, Gebäudeteil, Türzustand und Festpreis stimmen wir telefonisch ab.",
  "schlüsseldienst-spandau": "Schlüsseldienst Berlin Spandau: Türöffnung ab 59 €, 24/7 erreichbar. Für zugefallene und abgeschlossene Türen klären wir den Aufwand telefonisch vorab.",
  "schlüsseldienst-staaken": "Schlüsseldienst Berlin Staaken: Türöffnung ab 59 €, 24/7 erreichbar. In Alt- und Neu-Staaken stimmen wir Türsituation, Anfahrt und Kosten vorher ab.",
  "schlüsseldienst-steglitz": "Schlüsseldienst Berlin Steglitz: Türöffnung ab 59 €, 24/7 erreichbar. Bei Aussperrung oder Schlüsselverlust vereinbaren wir den Preis vorher.",
  "schlüsseldienst-tegel": "Schlüsseldienst Berlin Tegel: Türöffnung ab 59 €, 24/7 erreichbar. Zwischen Alt-Tegel und Wohnquartieren werden Anfahrt und Festpreis vorher vereinbart.",
  "schlüsseldienst-tempelhof": "Schlüsseldienst Berlin Tempelhof: Türöffnung ab 59 €, 24/7 erreichbar. Anfahrt, Türzustand und konkrete Kosten werden vor Arbeitsbeginn besprochen.",
  "schlüsseldienst-tiergarten": "Schlüsseldienst Berlin Tiergarten: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnung, Büro oder Hotel klären wir Berechtigung, Anfahrt und Preis vorab.",
  "schlüsseldienst-treptow": "Schlüsseldienst Berlin Treptow: Türöffnung ab 59 €, 24/7 erreichbar. Bei klemmendem Schloss oder zugefallener Tür kennen Sie den Preis vorab.",
  "schlüsseldienst-wannsee": "Schlüsseldienst Berlin Wannsee: Türöffnung ab 59 €, 24/7 erreichbar. Genaue Adresse, Anfahrtsweg und Türzustand besprechen wir vor dem Einsatz.",
  "schlüsseldienst-wedding": "Schlüsseldienst Berlin Wedding: Türöffnung ab 59 €, 24/7 erreichbar. Türzustand, Anfahrt und konkrete Kosten besprechen wir vor dem Einsatz am Telefon.",
  "schlüsseldienst-weißensee": "Schlüsseldienst Berlin Weißensee: Türöffnung ab 59 €, 24/7 erreichbar. Wir stimmen Methode, Anfahrt und Preis passend zu Ihrer Tür vorher ab.",
  "schlüsseldienst-westend": "Schlüsseldienst Berlin Westend: Türöffnung ab 59 €, 24/7 erreichbar. Bei Altbauwohnung oder Haus besprechen wir Schloss, Zufahrt und Kosten vor Beginn.",
  "schlüsseldienst-wilmersdorf": "Schlüsseldienst Berlin Wilmersdorf: Türöffnung ab 59 €, 24/7 erreichbar. Schloss, Zylinder und Preis werden vor der Arbeit nachvollziehbar geklärt.",
  "schlüsseldienst-wittenau": "Schlüsseldienst Berlin Wittenau: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnanlagen und Häuser klären wir Eingang, Türzustand und Preis telefonisch.",
  "schlüsseldienst-zehlendorf": "Schlüsseldienst Berlin Zehlendorf: Türöffnung ab 59 €, 24/7 erreichbar. Für Haus- und Wohnungstüren vereinbaren wir Vorgehen und Kosten vorab."
  ,"schlüsseldienst-baumschulenweg": "Schlüsseldienst Berlin Baumschulenweg: Türöffnung ab 59 €, 24/7 erreichbar. Eingang, Aufgang und Preis klären wir passend zur Adresse vorab."
  ,"schlüsseldienst-fennpfuhl": "Schlüsseldienst Berlin Fennpfuhl: Türöffnung ab 59 €, 24/7 erreichbar. In großen Wohnanlagen stimmen wir Aufgang, Etage und Kosten vorher ab."
  ,"schlüsseldienst-friedrichsfelde": "Schlüsseldienst Berlin Friedrichsfelde: Türöffnung ab 59 €, 24/7 erreichbar. Türzustand, Gebäudeteil und Festpreis besprechen wir vor der Anfahrt."
  ,"schlüsseldienst-friedrichshagen": "Tür zugefallen in Friedrichshagen? Türöffnung ab 59 €. Rufen Sie uns rund um die Uhr an oder fragen Sie per WhatsApp nach dem Gesamtpreis inklusive Anfahrt."
  ,"schlüsseldienst-johannisthal": "Schlüsseldienst Berlin Johannisthal: Türöffnung ab 59 €, 24/7 erreichbar. Bei Wohnung, Haus oder Gewerbe werden Zugang und Preis vorher geklärt."
  ,"schlüsseldienst-karlshorst": "Schlüsseldienst Berlin Karlshorst: Türöffnung ab 59 €, 24/7 erreichbar. Für Altbau, Neubau oder Haus stimmen wir Türzustand und Kosten vorab ab."
  ,"schlüsseldienst-niederschoenhausen": "Schlüsseldienst Berlin Niederschönhausen: Türöffnung ab 59 €, 24/7 erreichbar. Für Wohnhaus und Altbau klären wir Anfahrt und Preis telefonisch."
  ,"schlüsseldienst-rosenthal": "Ausgesperrt in Berlin-Rosenthal? Zugefallene Tür ab 59 €. 24/7 erreichbar. Anfahrt und Gesamtpreis für die Türöffnung am Telefon vereinbaren."
  ,"schlüsseldienst-rummelsburg": "Schlüsseldienst Berlin Rummelsburg: Türöffnung ab 59 €, 24/7 erreichbar. Aufgang, Etage, Türzustand und Festpreis werden vor der Anfahrt geklärt."
  ,"schlüsseldienst-wilhelmsruh": "Schlüsseldienst Berlin Wilhelmsruh: Türöffnung ab 59 €, 24/7 erreichbar. Für Haus und Wohnung besprechen wir Adresse, Anfahrt und Kosten vorher."
};

const labels = {
  "dauer-tueroeffnung": "Wie lange dauert eine Türöffnung?",
  "schluesseldienst-preis-vor-ort": "Schlüsseldienst: Preis vor Ort",
  "leistung":"Leistungen", "ratgeber":"Ratgeber", "impressum":"Impressum", "sitemap":"Sitemap", "startseite":"Startseite",
  "schlüsseldienst-berlin-preise":"Schlüsseldienst Berlin Preise", "schlüsseldienst-in-der-nähe":"Schlüsseldienst in der Nähe",
  "schlüssel-steckt-innen-tür-zu":"Schlüssel steckt innen – Tür zu", "tür-zugefallen-was-tun":"Tür zugefallen – was tun?",
  "türöffnung-berlin-24h-notdienst":"Türöffnung Berlin", "türöffnung-berlin-kosten":"Türöffnung Berlin Kosten",
  "schlüsselnotdienst":"Schlüsselnotdienst Berlin", "öffnung-bei-abgeschlossenen-türen":"Öffnung bei abgeschlossenen Türen",
  "öffnung-bei-zugefallenen-türen":"Öffnung bei zugefallenen Türen", "montage-von-sicherheitsschlösser":"Montage von Sicherheitsschlössern",
  "schlosswechsel-berlin-schlösser-schnell-sicher-wechseln":"Schlosswechsel Berlin",
  "sicherheitstechnik-berlin-einbruchschutz-vom-profi":"Sicherheitstechnik & Einbruchschutz Berlin",
  "schlüsseldienst-berlin-türöffnung-notdienst-24h":"Schlüsseldienst Berlin – Türöffnung & Notdienst 24h",
  "zusatzschloss-vergleich":"Zusatzschloss, Stangenschloss oder Panzerriegel?",
  "transponder-studentenwohnheim-verloren-berlin":"Transponder im Studentenwohnheim verloren",
  "tuer-zugefallen-berlin":"Tür zugefallen in Berlin", "schluesseldienst-kosten-berlin":"Schlüsseldienst Kosten Berlin",
  "schluessel-verloren-berlin":"Schlüssel verloren in Berlin", "tuer-zugefallen-wedding":"Tür zugefallen in Wedding",
  "schluessel-verloren-gesundbrunnen":"Schlüssel verloren in Gesundbrunnen", "tuer-zugefallen-pankow":"Tür zugefallen in Pankow",
  "schluessel-verloren-mitte":"Schlüssel verloren in Mitte"
};

const titleOverrides = {
  [transponderGuideSlug]: "Transponder im Studentenwohnheim verloren? Berlin",
  [securityGuideSlug]: "Zusatzschloss, Stangenschloss oder Panzerriegel? Vergleich",
  "ratgeber/dauer-tueroeffnung": "Wie lange dauert eine Türöffnung? Anfahrt & Öffnungszeit",
  "ratgeber/schluesseldienst-preis-vor-ort": "Schlüsseldienst verlangt mehr als vereinbart – was tun?",
  "": "Schlüsseldienst Berlin 24/7 | Türöffnung ab 59 €",
  "sitemap": "Sitemap | Trust Schlüsseldienst Berlin",
  "startseite": "Schlüsseldienst Berlin | 24/7 Notdienst & Türöffnung",
  "leistung": "Schlüsseldienst Berlin: Leistungen & Türöffnung ab 59 €",
  "leistung/schlüsselnotdienst": "Schlüsselnotdienst Berlin 24/7 | Trust Schlüsseldienst",
  "leistung/öffnung-bei-zugefallenen-türen": "Tür zugefallen Berlin | Türöffnung ohne unnötige Schäden",
  "leistung/öffnung-bei-abgeschlossenen-türen": "Abgeschlossene Tür öffnen Berlin | Seriöse Türöffnung",
  "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": "Schloss wechseln Berlin | Schließzylinder wechseln nach Absprache",
  "leistung/montage-von-sicherheitsschlösser": "Sicherheitsschloss montieren Berlin | Schloss & Einbruchschutz",
  "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi": "Einbruchschutz Berlin | Sicherheitstechnik für Tür und Schloss",
  "leistung/schlüsseldienst-berlin-türöffnung-notdienst-24h": "Türöffnung Berlin 24h Notdienst | Schlüsseldienst Berlin",
  "schlüsseldienst-berlin-preise": "Schlüsseldienst Berlin Preise | Kosten transparent am Telefon klären",
  "schlüsseldienst-in-der-nähe": "Schlüsseldienst in der Nähe Berlin | Einsatzgebiete & Bezirke",
  "schlüsseldienst-franzoesisch-buchholz": "Schlüsseldienst Französisch Buchholz Berlin | Türöffnung 24/7",
  "schlüsseldienst-französisch-buchholz": "Schlüsseldienst Französisch-Buchholz | Türöffnung 24/7",
  "schlüsseldienst-koepenick": "Schlüsseldienst Koepenick Berlin | Türöffnung 24/7",
  "schlüsseldienst-köpenick": "Schlüsseldienst Köpenick | Türöffnung 24/7",
  "schlüsseldienst-schoeneberg": "Schlüsseldienst Schoeneberg Berlin | Türöffnung 24/7",
  "schlüsseldienst-schöneberg": "Schlüsseldienst Schöneberg | Türöffnung 24/7",
  "türöffnung-berlin-24h-notdienst": "Türöffnung Berlin 24/7 | Preise vor Beginn",
  "türöffnung-berlin-kosten": "Türöffnung Berlin Kosten | Preis vor Beginn klären",
  "tür-zugefallen-was-tun": "Tür zugefallen was tun? Berlin Ratgeber vom Schlüsseldienst",
  "schlüssel-steckt-innen-tür-zu": "Schlüssel steckt innen Tür zu | Hilfe vom Schlüsseldienst Berlin",
  "ratgeber/schluesseldienst-kosten-berlin": "Schlüsseldienst Kosten Berlin | Preise, Zuschläge & Festpreis",
  "ratgeber/schluessel-verloren-berlin": "Schlüssel verloren Berlin | Was tun und wann Schloss wechseln?",
  "ratgeber/tuer-zugefallen-berlin": "Tür zugefallen Berlin | Hilfe, Kosten und seriöser Ablauf"
};

const descriptionOverrides = {
  [transponderGuideSlug]: "Transponder im Berliner Studentenwohnheim verloren? So klären Sie Sperrung, Ersatzkarte, Zugang zum Zimmer und die nötige Beauftragung.",
  [securityGuideSlug]: "Welcher zusätzliche Türschutz passt zu Ihrer Wohnungstür? Unterschiede zwischen Zusatzschloss, Stangenschloss und Panzerriegel sowie Fragen vor der Montage in Berlin.",
  "ratgeber/dauer-tueroeffnung": "Wie lange dauert eine Türöffnung in Berlin? Anfahrt, Zugangsprüfung und Öffnungszeit unterscheiden. Tipps für eine realistische Zeitplanung.",
  "ratgeber/schluesseldienst-preis-vor-ort": "Was tun, wenn der Schlüsseldienst vor Ort mehr verlangt als am Telefon vereinbart? Festpreis, Zusatzarbeiten und Rechnung richtig prüfen.",
  "": `Schlüsseldienst Berlin: Türöffnung ab 59 €, 24/7 erreichbar und in 10–30 Minuten vor Ort. Festpreis vor der Anfahrt am Telefon klären. Jetzt anrufen.`,
  "sitemap": `Sitemap von Trust Schlüsseldienst Berlin mit allen Leistungen, Bezirksseiten, Ratgebern und den englischen, spanischen und portugiesischen Seiten.`,
  "schlüsseldienst-in-der-nähe": `Schlüsseldienst in der Nähe für Berlin, 24/7 erreichbar. Türöffnung ab 59 €. Finden Sie schnelle Hilfe mit klarer Preisabsprache in Ihrem Bezirk.`,
  "leistung/schlüsselnotdienst": `Schlüsselnotdienst Berlin bei Aussperrung, 24/7 erreichbar und meist in 10 bis 30 Minuten vor Ort. Türöffnung ab 59 €, Preis vor Beginn geklärt.`,
  "leistung/öffnung-bei-zugefallenen-türen": `Tür zugefallen in Berlin? Wir öffnen eine nur ins Schloss gefallene Tür ohne Schäden. 24/7 erreichbar, Türöffnung ab 59 € mit Preisabsprache.`,
  "leistung/öffnung-bei-abgeschlossenen-türen": `Abgeschlossene Tür öffnen in Berlin. Wir prüfen Schloss und Zylinder, erklären das Vorgehen und öffnen 24/7 ab 59 € nach klarer Preisabsprache.`,
  "schlüsseldienst-zehlendorf": `Schlüsseldienst Zehlendorf bei Aussperrung, 24/7 erreichbar und meist in 10 bis 30 Minuten vor Ort. Türöffnung ab 59 €, Preis vor Beginn geklärt.`,
  "schlüsseldienst-wilmersdorf": `Schlüsseldienst Wilmersdorf, 24/7 erreichbar. Türöffnung ab 59 €. Wir klären Türzustand, Vorgehen und Preis, bevor der Einsatz bei Ihnen beginnt.`,
  "schlüsseldienst-friedrichshain": `Schlüsseldienst Friedrichshain für zugefallene und abgeschlossene Türen. 24/7 erreichbar, Türöffnung ab 59 € mit klarer Preisabsprache vor Beginn.`,
  "schlüsseldienst-lichtenberg": `Schlüsseldienst Lichtenberg für Türöffnungen, 24/7 erreichbar und meist in 10 bis 30 Minuten vor Ort. Türöffnung ab 59 € nach Preisabsprache.`,
  "schlüsseldienst-charlottenburg": `Schlüsseldienst Charlottenburg, 24/7 erreichbar. Türöffnung ab 59 €. Wir prüfen die Situation und stimmen den Preis vor Arbeitsbeginn mit Ihnen ab.`,
  "schlüsseldienst-franzoesisch-buchholz": `Schlüsseldienst Französisch Buchholz für zugefallene und abgeschlossene Türen. 24/7 erreichbar, Türöffnung ab 59 € nach klarer Preisabsprache.`,
  "schlüsseldienst-schoeneberg": `Schlüsseldienst Schöneberg bei Aussperrung, 24/7 erreichbar und meist in 10 bis 30 Minuten vor Ort. Türöffnung ab 59 €, Preis vorher geklärt.`,
  "leistung/montage-von-sicherheitsschlösser": `Sicherheitsschloss montieren in Berlin. Wir prüfen Tür und Schloss, wählen das Modell und stärken den Einbruchschutz. Einbau nach Absprache.`,
  "schlüssel-steckt-innen-tür-zu": `Schlüssel steckt innen und die Tür ist zu? Wir öffnen die zugefallene Tür möglichst ohne Schäden, 24/7 erreichbar und ab 59 € nach Preisabsprache.`,
  "türöffnung-berlin-24h-notdienst": `Türöffnung Berlin 24/7 für zugefallene oder abgeschlossene Türen. Türzustand, Berechtigung, Preis und mögliche Zusatzarbeiten klären wir vor Beginn.`,
  "schlüsseldienst-berlin-preise": `Schlüsseldienst Berlin Preise verständlich erklärt: Tür zugefallen, abgeschlossene Tür, Zylinderwechsel, Zuschläge und Festpreis am Telefon.`,
  "ratgeber/schluesseldienst-kosten-berlin": `Was kostet ein Schlüsseldienst in Berlin? Orientierung zu Türöffnung, Nachtzuschlag, Anfahrt, Material und fairer Preisabsprache.`,
  "ratgeber/schluessel-verloren-berlin": `Schlüssel verloren in Berlin? Erfahren Sie, wann Türöffnung, Zylinderwechsel oder neue Schlüssel sinnvoll sind und worauf Sie achten sollten.`,
  "ratgeber/tuer-zugefallen-berlin": `Tür zugefallen in Berlin? Was Sie sofort tun können, wann der Schlüsseldienst hilft und wie Preis, Legitimation und Ablauf geklärt werden.`,
  "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": `Schloss oder Schließzylinder wechseln in Berlin nach Schlüsselverlust, Defekt oder Sicherheitsbedenken. Material nur nach Absprache.`,
  "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi": `Einbruchschutz in Berlin: Beratung zu Sicherheitsschloss, Schließzylinder und Türsicherung. Transparent, ohne unnötige Zusatzarbeiten.`
};

for (const [slug, page] of Object.entries(priorityDistrictPages)) {
  titleOverrides[slug] = page.title;
  descriptionOverrides[slug] = page.description;
}

const priorityLinks = [
  ["/leistung/schlüsselnotdienst/", "Schlüsselnotdienst Berlin"],
  ["/leistung/öffnung-bei-zugefallenen-türen/", "Tür zugefallen"],
  ["/türöffnung-berlin-24h-notdienst/", "Türöffnung Berlin"],
  ["/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/", "Schloss wechseln"],
  ["/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/", "Einbruchschutz"],
  ["/schlüsseldienst-berlin-preise/", "Schlüsseldienst Preise"],
  ["/ratgeber/schluesseldienst-kosten-berlin/", "Kosten-Ratgeber"],
  ["/ratgeber/schluessel-verloren-berlin/", "Schlüssel verloren"],
  ["/schlüsseldienst-in-der-nähe/", "Einsatzgebiete"]
];

const esc = (s) => String(s).replace(/[&<>\"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const routeUrl = (slug) => `${site}/${slug ? `${slug}/` : ""}`;
const canonicalSlugFor = (slug) => canonicalRoutes.get(slug) ?? slug;
const leaf = (slug) => slug.split("/").at(-1);
const titleFor = (slug) => {
  if (slug === "schlüsseldienst-rahnsdorf") return "Schlüsseldienst Rahnsdorf | 24h-Türöffnung ab 59 €";
  if (slug === "schlüsseldienst-franzoesisch-buchholz") return "Schlüsseldienst Französisch Buchholz – 24h, ab 59 €";
  if (slug === "schlüsseldienst-rosenthal") return "Schlüsseldienst Rosenthal Berlin | 24h ab 59 €";
  if (["schlüsseldienst-charlottenburg", "schlüsseldienst-friedrichshagen"].includes(slug)) {
    return `Schlüsseldienst ${districtNames[slug.slice(16)]} | Türöffnung ab 59 €`;
  }
  if (districtRoutes.includes(slug)) {
    const district = districtNames[slug.slice(16)];
    return `Schlüsseldienst ${district} | ${district.length > 12 ? "Ab 59 €" : "Türöffnung ab 59 €"}`;
  }
  if (titleOverrides[slug]) return titleOverrides[slug];
  if (slug.startsWith("schlüsseldienst-") && districtNames[slug.slice(16)]) {
    const district = districtNames[slug.slice(16)];
    return `Schlüsseldienst ${district} | ${district.length > 12 ? "Ab 59 €" : "Türöffnung ab 59 €"}`;
  }
  return `${labels[leaf(slug)] || leaf(slug).replaceAll("-", " ")} | Trust Schlüsseldienst Berlin`;
};
const keywordFor = (slug) => !slug ? "Schlüsseldienst Berlin" : slug.startsWith("schlüsseldienst-") && districtNames[slug.slice(16)] ? `Schlüsseldienst ${districtNames[slug.slice(16)]}` : labels[leaf(slug)] || leaf(slug).replaceAll("-", " ");
const descriptionFor = (slug) => {
  if (slug === "schlüsseldienst-rahnsdorf") return "Ausgesperrt in Rahnsdorf, Wilhelmshagen oder Hessenwinkel? 24h-Schlüsseldienst, Türöffnung ab 59 €. Gesamtpreis und Anfahrt vorher telefonisch klären.";
  if (slug === "schlüsseldienst-franzoesisch-buchholz") return "Tür zugefallen in Französisch Buchholz? Mobiler Schlüsseldienst rund um die Uhr, Türöffnung ab 59 €. Gesamtpreis inklusive Anfahrt telefonisch klären.";
  const canonicalSlug = canonicalSlugFor(slug);
  const district = canonicalSlug.startsWith("schlüsseldienst-") ? districtNames[canonicalSlug.slice(16)] : null;
  const districtDescription = districtDescriptions[canonicalSlug];
  if (district && districtDescription) return districtDescription.replace(`Schlüsseldienst Berlin ${district}`, `Schlüsseldienst ${district} in Berlin`);
  return descriptionOverrides[slug] || `${keywordFor(slug)}: Türöffnung, Schlüsselnotdienst, Schloss- und Zylinderwechsel mit klarer Preisabsprache vor Beginn. 24/7 erreichbar unter ${phoneDisplay}.`;
};

const pageTypeFor = (slug) => {
  if (internationalGuides[slug]) return "guide";
  if (!slug || slug === "startseite") return "home";
  if (slug === "impressum") return "legal";
  if (slug === "ratgeber") return "guide-index";
  if (slug.startsWith("ratgeber/")) return "guide";
  if (slug === "leistung") return "service-index";
  if (slug.startsWith("leistung/")) return "service";
  if (slug.startsWith("schlüsseldienst-") && districtNames[slug.slice(16)]) return "district";
  if (slug.includes("preise") || slug.includes("kosten")) return "price";
  return "service";
};

const serviceTypes = {
  "leistung/schlüsselnotdienst": "Schlüsselnotdienst",
  "leistung/öffnung-bei-zugefallenen-türen": "Öffnung einer zugefallenen Tür",
  "leistung/öffnung-bei-abgeschlossenen-türen": "Öffnung einer abgeschlossenen Tür",
  "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": "Schlosswechsel und Schließzylinderwechsel",
  "leistung/montage-von-sicherheitsschlösser": "Montage von Sicherheitsschlössern",
  "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi": "Einbruchschutz und Sicherheitstechnik",
  "türöffnung-berlin-24h-notdienst": "Türöffnung und Schlüsselnotdienst",
  "schlüssel-steckt-innen-tür-zu": "Türöffnung bei innen steckendem Schlüssel",
  "schlüsseldienst-in-der-nähe": "Schlüsseldienst und Türöffnung in Berlin"
};

const offerCatalogServices = [
  ["Türöffnung bei zugefallener Tür", "Öffnung einer zugefallenen, nicht abgeschlossenen Tür", "leistung/öffnung-bei-zugefallenen-türen"],
  ["Türöffnung bei abgeschlossener Tür", "Öffnung einer abgeschlossenen Tür nach Prüfung von Schloss und Zylinder", "leistung/öffnung-bei-abgeschlossenen-türen"],
  ["Schlüsselnotdienst Berlin", "Hilfe bei Aussperrung, Schlüsselverlust und abgebrochenem Schlüssel", "leistung/schlüsselnotdienst"],
  ["Schloss- und Schließzylinderwechsel", "Austausch von Schloss oder Schließzylinder nach vorheriger Absprache", "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln"],
  ["Einbruchschutz und Sicherheitstechnik", "Prüfung und Montage geeigneter Sicherungstechnik für Türen", "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi"]
];

const businessEntity = (includeCatalog = false) => ({
  "@type": "Locksmith",
  "@id": businessId,
  name: "Trust Schlüsseldienst Berlin",
  legalName: "Trust B&M Service UG (haftungsbeschränkt)",
  description: businessDescription,
  url: `${site}/`,
  telephone: schemaPhone,
  email,
  logo: `${site}/assets/logo-trust-transparent.png`,
  image: [
    `${site}/assets/images/hero-schloss.jpg`,
    `${site}/assets/logo-trust-transparent.png`
  ],
  address: {
    "@type": "PostalAddress",
    streetAddress,
    postalCode: "13355",
    addressLocality: "Berlin",
    addressCountry: "DE"
  },
  areaServed: { "@type": "AdministrativeArea", name: "Berlin" },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59"
  },
  currenciesAccepted: "EUR",
  priceRange: "€€",
  sameAs: [googleReviewUrl],
  ...(includeCatalog ? {
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Leistungen von Trust Schlüsseldienst Berlin",
      itemListElement: offerCatalogServices.map(([name, description, route]) => ({
        "@type": "Service",
        name,
        description,
        url: routeUrl(route),
        provider: { "@id": businessId },
        areaServed: { "@type": "AdministrativeArea", name: "Berlin" }
      }))
    }
  } : {})
});

const websiteEntity = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  name: "Trust Schlüsseldienst Berlin",
  url: `${site}/`,
  inLanguage: ["de-DE", "en", "es", "pt-BR"],
  publisher: { "@id": businessId }
});

const serviceEntity = (slug, keyword, url, area) => ({
  "@type": "Service",
  "@id": `${url}#service`,
  name: keyword,
  description: descriptionFor(slug),
  url,
  serviceType: slug.startsWith("schlüsseldienst-") && districtNames[slug.slice(16)]
    ? `Schlüsseldienst und Türöffnung in ${area}`
    : serviceTypes[slug] || keyword,
  provider: { "@id": businessId },
  areaServed: {
    "@type": "AdministrativeArea",
    name: area === "Berlin" ? "Berlin" : `${area}, Berlin`
  }
});

function schema(slug, keyword, faqs) {
  const canonicalSlug = canonicalSlugFor(slug);
  const url = routeUrl(canonicalSlug);
  const area = slug.startsWith("schlüsseldienst-") ? districtNames[slug.slice(16)] : "Berlin";
  const pageType = pageTypeFor(slug);
  const breadcrumbId = `${url}#breadcrumb`;
  const hasService = pageType === "district" || Boolean(serviceTypes[slug]);
  const graph = [websiteEntity()];
  if (pageType !== "legal" && slug !== "sitemap") graph.unshift(businessEntity(!slug));
  graph.push({
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: titleFor(slug),
    description: descriptionFor(slug),
    inLanguage: "de-DE",
    isPartOf: { "@id": websiteId },
    about: { "@id": businessId },
    breadcrumb: { "@id": breadcrumbId },
    ...(hasService ? { mainEntity: { "@id": `${url}#service` } } : {})
  });
  graph.push({
    "@type": "BreadcrumbList",
    "@id": breadcrumbId,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Startseite", item: `${site}/` },
      ...(slug ? [{ "@type": "ListItem", position: 2, name: keyword, item: url }] : [])
    ]
  });
  if (hasService) graph.push(serviceEntity(slug, keyword, url, area || "Berlin"));
  if (faqs.length) graph.push({
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map(([q, a]) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a }
    }))
  });
  if (pageType === "guide") graph.push({
    "@type": guideArticles[slug]?.published ? "BlogPosting" : "Article",
    "@id": `${url}#article`,
    headline: guideArticles[slug]?.published ? guideArticles[slug].h1 : titleFor(slug),
    ...(guideArticles[slug]?.published ? { datePublished: guideArticles[slug].published, dateModified: guideArticles[slug].published } : {}),
    description: descriptionFor(slug),
    inLanguage: "de-DE",
    mainEntityOfPage: { "@id": `${url}#webpage` },
    author: { "@id": businessId },
    publisher: { "@id": businessId }
  });
  return `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":graph})}</script>`;
}

const alternateLanguages = [
  ["de", "/", "DE", "Deutsch"],
  ["en", "/en/locksmith-berlin/", "EN", "English"],
  ["es", "/es/cerrajero-berlin/", "ES", "Español"],
  ["pt-BR", "/pt/chaveiro-berlim/", "PT", "Português"]
];

const internationalWhatsApp = (config) =>
  `https://wa.me/${schemaPhone.replace(/\D/g, "")}?text=${encodeURIComponent(config.whatsapp.message)}`;

const languageSwitcher = (current = "de", ariaLabel = "Sprache wählen") => {
  const selected = alternateLanguages.find(([code]) => code === current) || alternateLanguages[0];
  const options = alternateLanguages.filter(([code]) => code !== selected[0]);
  return `<div class="language-switcher" data-language-switcher><button class="language-toggle" type="button" aria-label="${esc(ariaLabel)}" aria-haspopup="true" aria-expanded="false" aria-controls="language-menu"><span>${selected[2]}</span><span class="language-arrow" aria-hidden="true">▾</span></button><div class="language-menu" id="language-menu" role="menu" aria-label="${esc(ariaLabel)}">${options.map(([code, href, , label]) => `<a href="${href}" lang="${code}" hreflang="${code}" role="menuitem">${label}</a>`).join("")}</div></div>`;
};

function headerFor(config = null, slug = "") {
  if (!config) return `<header class="site-header"><div class="container-wide header-inner"><a class="brand" href="/" aria-label="Trust Schlüsseldienst Berlin – Startseite"><img src="/assets/logo-trust-420.webp" srcset="/assets/logo-trust-420.webp 420w, /assets/logo-trust.webp 673w" sizes="174px" width="673" height="220" alt="Trust Schlüsseldienst Berlin"></a><button class="menu-toggle" type="button" aria-label="Menü öffnen" aria-expanded="false" aria-controls="main-nav">&#9776;</button><nav id="main-nav" class="main-nav"><a href="/">Startseite</a><a href="/leistung/">Leistungen</a><a href="/türöffnung-berlin-24h-notdienst/">Türöffnung</a><a href="/schlüsseldienst-berlin-preise/">Preise</a><a href="/schlüsseldienst-in-der-nähe/">Einsatzgebiete</a><a href="/ratgeber/">Ratgeber</a></nav><div class="header-actions"><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-primary" href="tel:${phone}">Jetzt anrufen</a></div>${languageSwitcher("de")}</div></header>`;
  const pageUrl = `/${slug}/`;
  return `<header class="site-header"><div class="container-wide header-inner"><a class="brand" href="${pageUrl}" aria-label="Trust Schlüsseldienst Berlin"><img src="/assets/logo-trust-420.webp" srcset="/assets/logo-trust-420.webp 420w, /assets/logo-trust.webp 673w" sizes="174px" width="673" height="220" alt="Trust Schlüsseldienst Berlin"></a><button class="menu-toggle" type="button" aria-label="${esc(config.nav.menu)}" aria-expanded="false" aria-controls="main-nav">&#9776;</button><nav id="main-nav" class="main-nav"><a href="${pageUrl}">${esc(config.nav.home)}</a><a href="#situations">${esc(config.nav.situations)}</a><a href="#services">${esc(config.nav.services)}</a><a href="#process">${esc(config.nav.process)}</a><a href="#prices">${esc(config.nav.prices)}</a><a href="#faq">${esc(config.nav.faq)}</a></nav><div class="header-actions"><a class="button button-whatsapp" href="${internationalWhatsApp(config)}" aria-label="${esc(config.whatsapp.label)}">WhatsApp</a><a class="button button-primary" href="${internationalPhone}">${esc(config.nav.call)}</a></div>${languageSwitcher(config.hreflang, config.nav.language)}</div></header>`;
}

function footerFor(config = null) {
  if (!config) return `<footer class="site-footer"><div class="container-wide"><div class="footer-grid footer-grid-compact"><div><img class="footer-logo" loading="lazy" decoding="async" src="/assets/logo-trust-420.webp" srcset="/assets/logo-trust-420.webp 420w, /assets/logo-trust.webp 673w" sizes="174px" width="673" height="220" alt="Trust Schlüsseldienst Berlin"><div class="footer-title">Trust Schlüsseldienst Berlin</div><p>Türöffnung, Schloss- und Zylinderwechsel in Berlin – mit Preisabsprache vor Beginn.</p>${googleReviewBadge}</div><div><div class="footer-title">Schnellzugriff</div><a href="/schlüsseldienst-berlin-preise/">Preise</a><a href="/leistung/schlüsselnotdienst/">Schlüsselnotdienst</a><a href="/türöffnung-berlin-24h-notdienst/">Türöffnung Berlin</a><a href="/schlüsseldienst-in-der-nähe/">Einsatzgebiete</a><a href="/impressum/">Impressum</a><a href="/sitemap/">Sitemap</a></div><div><div class="footer-title">Kontakt</div><p>${streetAddress}<br>13355 Berlin</p><a href="tel:${phone}">${phoneDisplay}</a><a href="https://wa.me/493040563878">WhatsApp</a><a href="mailto:${email}">${email}</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Trust Schlüsseldienst Berlin</span></div></div></footer><div class="mobile-callbar"><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-primary" href="tel:${phone}">Anrufen</a></div>`;
  const whatsapp = internationalWhatsApp(config);
  return `<footer class="site-footer"><div class="container-wide"><div class="footer-grid footer-grid-compact"><div><img class="footer-logo" loading="lazy" decoding="async" src="/assets/logo-trust-420.webp" srcset="/assets/logo-trust-420.webp 420w, /assets/logo-trust.webp 673w" sizes="174px" width="673" height="220" alt="Trust Schlüsseldienst Berlin"><div class="footer-title">Trust Schlüsseldienst Berlin</div><p>${esc(config.footerSummary)}</p></div><div><div class="footer-title">${esc(config.footerLinks.overview)}</div><a href="#situations">${esc(config.footerLinks.situations)}</a><a href="#services">${esc(config.footerLinks.services)}</a><a href="#prices">${esc(config.footerLinks.prices)}</a><a href="#faq">${esc(config.footerLinks.faq)}</a><a href="/impressum/">${esc(config.footerLinks.legal)}</a><a href="/sitemap/">${esc(config.footerLinks.sitemap)}</a></div><div><div class="footer-title">${esc(config.footerLinks.contact)}</div><p>${streetAddress}<br>13355 Berlin</p><a href="${internationalPhone}">${schemaPhone}</a><a href="${whatsapp}" aria-label="${esc(config.whatsapp.label)}">WhatsApp</a><a href="mailto:${email}">${email}</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Trust Schlüsseldienst Berlin</span></div></div></footer><div class="mobile-callbar"><a class="button button-whatsapp" href="${whatsapp}" aria-label="${esc(config.whatsapp.label)}">WhatsApp</a><a class="button button-primary" href="${internationalPhone}">${esc(config.footerLinks.call)}</a></div>`;
}

const header = headerFor();
const footer = footerFor();

function faq(slug) {
  const authored = pageCustomerFaq[slug] || [];
  const local = localCustomerFaq[slug] || [];
  const existing = faqReplacements[slug] || [...baseFaq(slug), ...(faqAdditions[slug] || [])];
  if (!slug || slug === "schlüsseldienst-wedding") return [...authored, ...local];
  const district = pageTypeFor(slug) === "district";
  if (district && !priorityDistrictPages[slug]) {
    const districtName = districtNames[slug.slice(16)];
    return [...local, ...districtCustomerFaq(districtName), ...(districtEnhancements[slug]?.faqs || [])];
  }
  return [...new Map([...authored, ...local, ...existing].map(([q, a]) => [q, a]))];
}

function baseFaq(slug) {
  if (slug === "ratgeber/schluesseldienst-preis-vor-ort" || slug === durationGuideSlug || slug === securityGuideSlug || slug === transponderGuideSlug) return [];
  if (slug === "ratgeber" || slug === "leistung" || slug === "impressum" || canonicalRoutes.has(slug)) return [];
  if (priorityDistrictPages[slug]) return priorityDistrictPages[slug].faqs;
  if (districtEnhancements[slug]?.faqs) return districtEnhancements[slug].faqs;
  if (!slug) return [
    ["Was kostet eine Türöffnung in Berlin?", "Die Öffnung einer nur zugefallenen, nicht abgeschlossenen Tür kostet von 07 bis 20 Uhr ab 59 €, von 20 bis 00 Uhr 79 € und von 00 bis 07 Uhr 99 €. Alle genannten Preise enthalten die Mehrwertsteuer. Der konkrete Festpreis und die Anfahrt werden vor der Anfahrt am Telefon vereinbart."],
    ["Wird der Festpreis wirklich vor der Anfahrt am Telefon vereinbart?", "Ja. Sie beschreiben Türzustand, Adresse, Uhrzeit und erkennbare Besonderheiten. Auf dieser Grundlage werden der konkrete Festpreis, die Anfahrt und das geplante Vorgehen am Telefon vereinbart, bevor der Auftrag beginnt."],
    ["Wie schnell ist der Schlüsseldienst vor Ort?", "Die übliche Anfahrt in Berlin beträgt 10 bis 30 Minuten. Die genaue Zeit hängt von Einsatzadresse, Verkehr, Tageszeit, Baustellen und aktueller Auftragslage ab. Beim Anruf nennen wir die voraussichtliche Anfahrtszeit."],
    ["Wird eine zugefallene Tür ohne Beschädigung geöffnet?", "Ja. Eine nur zugefallene und nicht abgeschlossene Tür wird ohne Beschädigung geöffnet. Bei einer abgeschlossenen, bereits beschädigten oder technisch defekten Tür hängt das Vorgehen vom Zustand von Schloss, Zylinder, Beschlag und Tür ab."],
    ["Was passiert, wenn die Tür abgeschlossen ist?", "Bei einer abgeschlossenen Tür prüfen wir Verriegelung, Schloss, Zylinder und Beschlag. Das passende Vorgehen sowie der dafür geltende Preis werden vor Arbeitsbeginn erklärt und vereinbart."],
    ["Welche Legitimation ist für die Türöffnung erforderlich?", "Vor oder unmittelbar nach der Öffnung prüfen wir die Berechtigung durch einen Ausweis. Liegt der Ausweis in der Wohnung, erfolgt die Prüfung direkt nach der Öffnung. Alternativ kann ein Nachbar die Berechtigung bestätigen."],
    ["Ist ein Profilzylinder im Türöffnungspreis enthalten?", "Nein. Profilzylinder, Schlösser, Beschläge und anderes Material sind nicht automatisch im Türöffnungspreis enthalten. Material wird nur nach vorheriger Absprache eingesetzt und berechnet."],
    ["Ist der Schlüsselnotdienst nachts und am Wochenende erreichbar?", "Ja. Trust Schlüsseldienst Berlin ist 24 Stunden täglich und an sieben Tagen in der Woche erreichbar, auch nachts, am Wochenende und an Feiertagen. Es gelten die sichtbaren Preise des jeweiligen Zeitfensters."]
  ];
  if (slug === "leistung/schlüsselnotdienst") return [
    ["Wann hilft der Schlüsselnotdienst in Berlin?", "Der Schlüsselnotdienst hilft bei Aussperrung, zugefallener oder abgeschlossener Tür, verlorenem oder abgebrochenem Schlüssel und einem Schlüssel, der innen steckt."],
    ["Was ist der Unterschied zwischen zugefallener und abgeschlossener Tür?", "Eine zugefallene Tür ist nicht verriegelt und lässt sich häufig mit einer schonenden Methode öffnen. Bei einer abgeschlossenen Tür müssen Schloss, Zylinder und Verriegelung genauer geprüft werden."],
    ["Wie werden Preis und mögliche Zusatzkosten vereinbart?", "Türzustand, Uhrzeit, Anfahrt und erkennbare Besonderheiten werden am Telefon besprochen. Material oder besondere Arbeiten werden nur nach zusätzlicher Absprache berechnet."],
    ["Welche Berechtigung ist für die Öffnung erforderlich?", "Vor der Türöffnung wird geprüft, ob Sie zum Zugang berechtigt sind. Liegt der Ausweis in der Wohnung, kann die Prüfung unmittelbar nach der Öffnung ergänzt werden."]
  ];
  if (slug === "türöffnung-berlin-24h-notdienst") return [
    ["Welche Türen öffnet Trust Schlüsseldienst Berlin?", "Wir helfen bei nur zugefallenen und abgeschlossenen Türen sowie bei innen steckenden oder abgebrochenen Schlüsseln. Das konkrete Vorgehen hängt von Tür, Schloss und Beschlag ab."],
    ["Kann eine zugefallene Tür ohne Beschädigung geöffnet werden?", "Ja. Eine nur zugefallene und nicht abgeschlossene Tür öffnen wir ohne Beschädigung. Sagen Sie beim Anruf, ob ein Schlüssel innen steckt oder eine zusätzliche Sicherung vorhanden ist. Bei einer verriegelten, bereits beschädigten oder technisch defekten Tür gilt diese Zusage nicht pauschal. Dann prüfen wir vor Ort, welche Methode zur Tür passt."],
    ["Was kostet eine Türöffnung in Berlin?", "Eine nur zugefallene Tür kostet von 07 bis 20 Uhr ab 59 €, von 20 bis 00 Uhr 79 € und von 00 bis 07 Uhr 99 €, jeweils inklusive Mehrwertsteuer. Für abgeschlossene Türen gelten die gesonderten Tabellenpreise. Den Gesamtpreis für Ihre Türsituation einschließlich Anfahrt und möglicher Zusatzarbeiten besprechen wir vor der Beauftragung."],
    ["Warum wird vor der Öffnung die Berechtigung geprüft?", "Die Prüfung schützt Bewohner und Eigentümer vor unberechtigten Öffnungen. Ein geeigneter Nachweis kann je nach Situation vor oder unmittelbar nach der Öffnung erfolgen."]
  ];
  if (slug.includes("schluessel-verloren") || slug === "schlüssel-steckt-innen-tür-zu") return [
    ["Muss nach einem verlorenen Schlüssel immer der Zylinder gewechselt werden?", "Nicht automatisch. Entscheidend ist, ob der Schlüssel einer konkreten Adresse zugeordnet werden kann und ein Sicherheitsrisiko besteht. Im Zweifel sollte die Situation fachlich geprüft werden."],
    ["Was sollte ich nach einem Schlüsselverlust zuerst tun?", "Prüfen Sie mögliche Fundorte, informieren Sie bei Mietobjekten gegebenenfalls Vermieter oder Hausverwaltung und lassen Sie sich beraten, bevor Material ausgetauscht wird."],
    ["Wie wird vor einer Türöffnung die Berechtigung geprüft?", "Vor der Öffnung wird die Zugangsberechtigung nachvollziehbar geprüft. Liegt der Ausweis in der Wohnung, kann die Prüfung unmittelbar nach der Öffnung ergänzt werden."]
  ];
  if (slug.includes("tuer-zugefallen") || slug.includes("tür-zugefallen") || slug.includes("zugefallenen-türen")) return [
    ["Lässt sich eine nur zugefallene Tür meist ohne Schaden öffnen?", "Eine nicht verriegelte Tür kann häufig mit einer schonenden Methode geöffnet werden. Welche Methode passt, hängt von Tür, Beschlag und Schloss ab."],
    ["Was darf ich bei einer zugefallenen Tür selbst versuchen?", "Prüfen Sie zuerst, ob ein Ersatzschlüssel erreichbar ist. Gewaltsame Versuche können Tür, Rahmen und Beschlag beschädigen und sollten vermieden werden."],
    ["Welche Angaben helfen bei der telefonischen Preiseinschätzung?", "Wichtig sind Bezirk, Uhrzeit, Türart, ob die Tür nur zugefallen oder abgeschlossen ist und ob ein Schlüssel von innen steckt."]
  ];
  if (slug.includes("kosten") || slug.includes("preise")) return [
    ["Wovon hängen die Kosten einer Türöffnung ab?", "Relevant sind Türzustand, Uhrzeit, Anfahrt, notwendige Öffnungsmethode und nur nach Absprache eingebautes Material."],
    ["Werden mögliche Zuschläge vor Beginn genannt?", "Ja. Uhrzeit, Anfahrt, Leistung und erkennbare Besonderheiten werden vor Arbeitsbeginn besprochen."],
    ["Ist Material im Preis der Türöffnung enthalten?", "Ein neuer Zylinder, Beschlag oder anderes Material ist nur enthalten, wenn dies ausdrücklich vereinbart wurde."]
  ];
  if (slug.includes("schlosswechsel") || slug.includes("sicherheitsschlösser") || slug.includes("sicherheitstechnik")) return [
    ["Wann ist ein Zylinder- oder Schlosswechsel sinnvoll?", "Typische Gründe sind Schlüsselverlust mit Sicherheitsrisiko, ein Defekt, ein Einbruchschaden oder der Wunsch nach besserem Schutz."],
    ["Wird Material ohne Zustimmung eingebaut?", "Nein. Ausführung, Material und Kosten werden vor dem Einbau besprochen."],
    ["Was gehört zu wirksamem Einbruchschutz an der Tür?", "Zylinder, Schutzbeschlag, Schloss, Schließblech und Türblatt sollten zusammen betrachtet werden. Einzelne Komponenten allein lösen nicht jedes Sicherheitsproblem."]
  ];
  return [
    ["Kann eine zugefallene Tür schonend geöffnet werden?", "Eine nur zugefallene, nicht verriegelte Tür lässt sich häufig ohne Beschädigung öffnen. Die konkrete Situation wird vor Ort geprüft."],
    ["Welche Legitimation ist für die Türöffnung nötig?", "Vor der Öffnung prüfen wir die Berechtigung. Liegt der Ausweis in der Wohnung, kann die Legitimation unmittelbar nach der Öffnung ergänzt werden."],
    ["Ist Trust Schlüsseldienst Berlin rund um die Uhr erreichbar?", "Ja, Trust Schlüsseldienst Berlin ist telefonisch 24 Stunden am Tag und an sieben Tagen pro Woche erreichbar."]
  ];
}

const trustBar = `<section class="trust-strip"><div class="container trust-grid"><div><strong>24/7 erreichbar</strong><span>Tag und Nacht anrufen</span></div><div><strong>Preis vor Beginn</strong><span>Klare Absprache</span></div><div><strong>Legitimation</strong><span>Sicherer Ablauf</span></div><div><strong>Rechnung möglich</strong><span>Nachvollziehbare Leistung</span></div></div></section>`;

function prices() { return `<section id="preise" class="section-soft"><div class="container"><div class="section-intro"><span class="eyebrow">Transparente Orientierung</span><h2>Preise für Türöffnung und Zylinderwechsel</h2><p>Alle Beträge inkl. MwSt. Anfahrt und mögliche Zusatzarbeiten werden telefonisch genannt und vor Arbeitsbeginn vereinbart.</p></div><div class="price-table-wrap"><table><thead><tr><th>Leistung</th><th>07–20 Uhr</th><th>20–00 Uhr</th><th>00–07 Uhr</th></tr></thead><tbody><tr><td>Zugefallene Tür öffnen</td><td>59 €</td><td>79 €</td><td>99 €</td></tr><tr><td>Abgeschlossene Tür öffnen</td><td>89 €</td><td>109 €</td><td>129 €</td></tr><tr><td>Zylinderwechsel</td><td>89 €</td><td>109 €</td><td>129 €</td></tr></tbody></table></div><div class="mobile-price-list"><article><h3>Zugefallene Tür</h3><p><span>07–20 Uhr</span><strong>59 €</strong></p><p><span>20–00 Uhr</span><strong>79 €</strong></p><p><span>00–07 Uhr</span><strong>99 €</strong></p></article><article><h3>Abgeschlossene Tür</h3><p><span>07–20 Uhr</span><strong>89 €</strong></p><p><span>20–00 Uhr</span><strong>109 €</strong></p><p><span>00–07 Uhr</span><strong>129 €</strong></p></article><article><h3>Zylinderwechsel</h3><p><span>07–20 Uhr</span><strong>89 €</strong></p><p><span>20–00 Uhr</span><strong>109 €</strong></p><p><span>00–07 Uhr</span><strong>129 €</strong></p></article></div><p class="fine-print">Profilzylinder, Sicherheitsbeschläge und sonstiges Material sind nur nach ausdrücklicher Absprache Bestandteil des Auftrags.</p></div></section>`; }

const homepageReviews = [
  ["Bike Pro", "Extrem schnell, professionell, zuvorkommend und vor allem freundlich und nett. Klärt auf und spricht nicht von oben herab. 100%ige Empfehlung!"],
  ["Christoph Eder", "Super nett, schnell da und macht auch am Wochenende einen total fairen Preis!"],
  ["Himanshu Dubey", "Bilal is very prompt and kind. He came within 20 mins late in the evening to help open the door. Thanks again."],
  ["Simon Mayer", "Ich hatte mich Samstag Abend in Berlin Wedding ausgesperrt. Der Schlüsseldienst war schnell da, die Tür war offen und der Preis fair."],
  ["Viktoria Wagner", "Selbst am Feiertag keinen 100% Zuschlag wie die anderen. Die Tür war schnell offen und dazu war er super nett!"],
  ["Bianca E", "Super unkompliziert, freundlich und fairer Preis!"]
];

function reviewsSection(slug) {
  if (slug && slug !== "startseite") return "";
  return `<section class="customer-feedback"><div class="container"><div class="section-intro review-intro"><span class="eyebrow">Kundenerfahrungen</span><h2>Kundenbewertungen</h2><p>Diese Rückmeldungen sind bereits im Google-Profil von Trust Schlüsseldienst Berlin veröffentlicht. Die Auswahl zeigt Erfahrungen mit Anfahrt, Preisabsprache, Abend- und Wochenendeinsätzen sowie einer Türöffnung in Wedding.</p></div><div class="review-grid">${homepageReviews.map(([name, text]) => `<article class="review-card"><div class="review-card-stars" aria-label="5 von 5 Sternen">★★★★★</div><p>${esc(text)}</p><footer>~ ${esc(name)}</footer></article>`).join("")}</div><div class="review-actions"><a class="review-action-primary" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer"><span class="review-google-mark">G</span> Alle Bewertungen ansehen</a><a class="review-action-secondary" href="${googleWriteReviewUrl}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">☆</span> Bewerten Sie uns auf Google</a></div></div></section>`;
}

function districts(prioritize = false) {
  if (!prioritize) return `<section id="einsatzgebiete"><div class="container"><div class="section-intro"><span class="eyebrow">Lokaler Schlüsseldienst</span><h2>Einsatzgebiete in ganz Berlin</h2><p>Wählen Sie den Bezirk oder Ortsteil der Einsatzadresse.</p></div><div class="area-links"><a href="/schlüsseldienst-in-der-nähe/">Alle Berliner Einsatzgebiete</a></div></div></section>`;
  const priority = priorityDistrictSlugs.filter((slug) => districtRoutes.includes(slug));
  return `<section id="einsatzgebiete"><div class="container"><div class="section-intro"><span class="eyebrow">Einsatz in Berlin</span><h2>Schlüsseldienst in wichtigen Berliner Einsatzgebieten</h2><p>Für diese Gebiete finden Sie konkrete Hinweise zu Türsituationen, Anfahrt und Preisen. Die Seiten beschreiben Einsatzgebiete, keine zusätzlichen Filialen. Der Unternehmenssitz bleibt Ramlerstr. 2a in 13355 Berlin.</p></div><div class="area-links priority-area-links">${priority.map((slug) => `<a href="/${slug}/"><strong>Schlüsseldienst ${districtNames[slug.slice(16)]}</strong><span>24/7 Türöffnung ab 59 €</span></a>`).join("")}</div><div class="area-hub-action"><p>Alle weiteren Bezirke und Ortsteile sind im zentralen Einsatzgebietsverzeichnis nach Berliner Stadtbereichen geordnet.</p><a class="button button-secondary" href="/schlüsseldienst-in-der-nähe/">Alle Einsatzgebiete ansehen</a></div></div></section>`;
}

const serviceAreaGroups = [
  ["Zentrum und innerer Norden", ["mitte", "tiergarten", "moabit", "wedding", "gesundbrunnen", "prenzlauerberg"]],
  ["Norden", ["pankow", "niederschoenhausen", "franzoesisch-buchholz", "wilhelmsruh", "rosenthal", "karow", "buch", "reinickendorf", "wittenau", "tegel", "hermsdorf", "frohnau", "heiligensee"]],
  ["Westen und Nordwesten", ["charlottenburg", "westend", "wilmersdorf", "schmargendorf", "grunewald", "spandau", "siemensstadt", "haselhorst", "staaken", "kladow"]],
  ["Süden und Südwesten", ["schoeneberg", "friedenau", "steglitz", "lankwitz", "lichterfelde", "dahlem", "zehlendorf", "wannsee", "tempelhof", "mariendorf", "marienfelde", "lichtenrade"]],
  ["Osten und Nordosten", ["weißensee", "friedrichshain", "lichtenberg", "fennpfuhl", "friedrichsfelde", "rummelsburg", "karlshorst", "hohenschoenhausen", "marzahn", "biesdorf", "hellersdorf", "kaulsdorf", "mahlsdorf"]],
  ["Kreuzberg, Neukölln und Südosten", ["kreuzberg", "neukölln", "britz", "buckow", "rudow", "treptow", "baumschulenweg", "johannisthal", "adlershof", "koepenick", "friedrichshagen", "rahnsdorf", "mueggelheim"]]
];

function serviceAreaHubContent(faqs) {
  const groups = serviceAreaGroups.map(([heading, keys]) => {
    const links = keys.map((key) => `schlüsseldienst-${key}`).filter((route) => districtRoutes.includes(route));
    return `<section class="card service-area-group"><h2>${heading}</h2><div class="area-links compact-links">${links.map((route) => `<a href="/${route}/">Schlüsseldienst ${esc(districtNames[route.slice(16)])}</a>`).join("")}</div></section>`;
  }).join("");
  return `${commercialHero("Schlüsseldienst in Ihrer Nähe: Berlin", "Trust Schlüsseldienst Berlin fährt zu Türöffnungen und Schlüsselnotfällen im gesamten Berliner Stadtgebiet. Wählen Sie den passenden Bezirk oder Ortsteil für lokale Hinweise. Die aufgeführten Seiten sind Einsatzgebiete und keine zusätzlichen Geschäftsstandorte.", "/schlüsseldienst-berlin-preise/")}<section><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">67 lokale Infoseiten</span><h2>Bezirk oder Ortsteil auswählen</h2><p>Die Übersicht bündelt alle vorhandenen Ortsseiten. Für den Einsatz zählen immer die konkrete Adresse, der Türzustand und die aktuelle Verkehrslage. Anfahrt und Preis werden deshalb vor der Beauftragung für den einzelnen Auftrag besprochen.</p></div><div class="service-area-groups">${groups}</div></div></section><section class="section-soft"><div class="container split"><div><h2>Mein Ortsteil fehlt in der Liste. Was jetzt?</h2><p>Auch aus einem Ortsteil ohne eigene Seite können Sie uns direkt unter <a href="tel:03040563878">030 40563878</a> erreichen. Nennen Sie bitte die tatsächliche Einsatzadresse mit Postleitzahl. Sie müssen keinen Nachbarort auswählen.</p><p>In Blankenburg, Heinersdorf oder Blankenfelde im Bezirk Pankow hilft uns bei einem Grundstück mit mehreren Häusern die Angabe, welcher Eingang zur Wohnung führt. In einer Kleingartenanlage, etwa in Lübars oder Wartenberg, vereinbaren wir am besten einen Treffpunkt am Tor. In Gatow, Hakenfelde oder Konradshöhe können Sie uns bei schwer sichtbaren Hausnummern auch den Standort per <a href="https://wa.me/493040563878">WhatsApp</a> schicken.</p><h2>Welche Seite passt zu Ihrer Situation?</h2><p>Die Ortsseiten beantworten lokale Fragen zur Anfahrt und zu typischen Zugängen. Auf den Seiten zur <a href="/türöffnung-berlin-24h-notdienst/">Türöffnung in Berlin</a>, zum <a href="/leistung/schlüsselnotdienst/">Schlüsselnotdienst</a> und zur <a href="/schlüsseldienst-berlin-preise/">Preisübersicht</a> finden Sie weitere Details.</p></div><div class="card"><h3>Ein Betrieb, ein Unternehmenssitz</h3><p>Trust Schlüsseldienst Berlin hat seinen ausgewiesenen Sitz in der Ramlerstr. 2a, 13355 Berlin. Die Ortsseiten stellen keine Niederlassungen dar.</p></div></div></section>${faqSection("schlüsseldienst-in-der-nähe", "Schlüsseldienst in Ihrer Nähe: Berlin", faqs)}${contactCta}`;
}

function priorityDistrictLinks() {
  const districtLinks = [...priorityDistrictSlugs, "schlüsseldienst-charlottenburg", "schlüsseldienst-friedenau", "schlüsseldienst-friedrichshagen", "schlüsseldienst-kladow", "schlüsseldienst-rosenthal", "schlüsseldienst-franzoesisch-buchholz"];
  return `<section class="section-soft local-priority-links"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Lokale Einsatzinformationen</span><h2>Weitere Informationen zur Anfahrt in Berlin</h2><p>Wählen Sie Ihren Ortsteil für Hinweise zu Anfahrt, Türöffnung und Preisabsprache.</p></div><div class="area-links priority-area-links">${districtLinks.map((slug) => `<a href="/${slug}/">Schlüsseldienst ${esc(districtNames[slug.slice(16)])}</a>`).join("")}</div><p><a href="/schlüsseldienst-in-der-nähe/">Alle Berliner Einsatzgebiete</a></p></div></section>`;
}

function relatedDistricts(slug) {
  const districtKey = slug.slice(16);
  const links = (districtNeighbors[districtKey] || []).map((neighbor) => `schlüsseldienst-${neighbor}`).filter((route) => districtRoutes.includes(route));
  return `<section class="district-related"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Weitere Einsatzgebiete</span><h2>Weitere Einsatzgebiete in der Nähe</h2><p>Liegt Ihre Einsatzadresse in einem anderen Ortsteil? Hier finden Sie weitere Gebiete in der Umgebung.</p></div><div class="area-links compact-links">${links.map((route) => `<a href="/${route}/">Schlüsseldienst Berlin ${esc(districtNames[route.slice(16)])}</a>`).join("")}<a href="/schlüsseldienst-in-der-nähe/">Alle Berliner Einsatzgebiete</a></div></div></section>`;
}

function internalLinkList(slug) {
  const contextualLinks = slug === "leistung/öffnung-bei-zugefallenen-türen"
    ? [["/ratgeber/tuer-zugefallen-berlin/", "Ratgeber: Tür zugefallen"]]
    : slug === "leistung/montage-von-sicherheitsschlösser" ? [["/ratgeber/zusatzschloss-vergleich/", "Zusatzschloss, Stangenschloss und Panzerriegel vergleichen"]] : [];
  return [...contextualLinks, ...priorityLinks]
    .filter(([href]) => href !== `/${slug}/`)
    .slice(0, 6)
    .map(([href, label]) => `<a href="${href}">${label}</a>`)
    .join("");
}

const pageDetails = {
  "schlüsseldienst-treptow": ["Türöffnung im Berliner Südosten: Welche Adresse und welche Tür?", "Wenn Sie im Bezirk Treptow-Köpenick Hilfe benötigen, nennen Sie den tatsächlichen Ortsteil. Grünau liegt an der Dahme; bei einem Grundstück oder einem Haus mit mehreren Zugängen hilft die genaue Zufahrt sowie die Hausnummer.", "Klären Sie am Telefon, ob Sie vor dem Grundstück, vor dem Hauseingang oder vor der Wohnungstür stehen. Für die bezeichnete Tür stimmen wir Anfahrt, Türzustand und Gesamtpreis vor Beginn ab."],
  "schlüsseldienst-spandau": [
    "Ausgesperrt in Spandau: Türöffnung und Anfahrt vorher klären",
    "Ob in der Altstadt rund um den Markt oder in einem Wohnhaus nahe der Havel: Nennen Sie uns die vollständige Adresse und bei mehreren Hofeingängen den richtigen Aufgang. Kommen Sie bereits ins Haus oder stehen Sie noch vor der Haustür? Das sind unterschiedliche Zugangssituationen.",
    "Fragen Sie für die beschriebene Tür nach dem Gesamtpreis einschließlich Anfahrt, Mehrwertsteuer und möglichen Zuschlägen. Ist das Schloss defekt oder die Tür verriegelt, sagen Sie das gleich. Wir besprechen die voraussichtliche Anfahrt und den passenden Auftrag vor der Fahrt."
  ],
  "schlüsseldienst-charlottenburg": [
    "Ausgesperrt in Charlottenburg – welche Tür ist zu?",
    "Sie stehen vor dem Haus und der Wohnungsschlüssel liegt drinnen? Prüfen Sie zuerst, ob Ihnen jemand im Haus die Haustür öffnen kann. Dann können wir am Telefon gleich die Öffnung der Wohnungstür besprechen. Falls auch der Hauseingang verschlossen bleibt, klären wir vor der Anfahrt, wie Sie ins Haus kommen und welche Kosten dafür anfallen.",
    "Rund um den Savignyplatz und die Kantstraße gibt es oft mehrere Eingänge unter derselben Hausnummer. Sagen Sie uns zum Beispiel „Seitenflügel links, zweiter Hof“ und nennen Sie den Namen an der Klingel. Bei einer Ferienwohnung hilft es, wenn der Gastgeber erreichbar ist und Ihren Aufenthalt bestätigen kann."
  ],
  "schlüsseldienst-baumschulenweg": ["Ausgesperrt in Baumschulenweg: Zugang zum richtigen Hauseingang", "Wenn Sie beispielsweise nahe dem S-Bahnhof Baumschulenweg oder in der Kiefholzstraße vor einem Mehrfamilienhaus warten, nennen Sie Hausnummer, Aufgang und Klingelnamen. Stehen Sie bereits vor der Wohnungstür oder kommen Sie auch nicht durch den Hauseingang? Geben Sie das vor der Anfahrt an, damit wir den richtigen Öffnungsauftrag besprechen können.", "Warten Sie an einem gut erreichbaren, sicheren Treffpunkt und bleiben Sie telefonisch erreichbar. Die voraussichtliche Anfahrt und den Festpreis für die beschriebene Türsituation vereinbaren wir vor der Fahrt. Ist der Ausweis drinnen, besprechen wir den Berechtigungsnachweis vorab."],
  "schlüsseldienst-fennpfuhl": ["Schlüsselhilfe in den Wohnanlagen am Fennpfuhl", "Die großen Wohnhäuser rund um Anton-Saefkow-Platz, Landsberger Allee und den Fennpfuhl besitzen häufig mehrere Aufgänge und ähnlich angelegte Eingänge.", "Für eine direkte Anfahrt benötigen wir Aufgang, Etage und Klingelname. Ist die Tür abgeschlossen oder steckt innen ein Schlüssel, sollte das bereits am Telefon genannt werden."],
  "schlüsseldienst-friedrichsfelde": ["Türöffnung in Berlin-Friedrichsfelde (Bezirk Lichtenberg)", "Zwischen Tierpark, Alt-Friedrichsfelde und den Wohnanlagen an der Sewanstraße gibt es unterschiedliche Eingänge und Schließsysteme. Sagen Sie uns bei der Anfrage, ob Sie bereits ins Wohnhaus kommen, aber vor Ihrer eigenen Wohnung stehen, oder ob der gemeinsame Hauseingang betroffen ist.", "Bei Verlust eines Schlüssels, der mehrere Türen der Wohnanlage öffnet, informieren Sie auch die Hausverwaltung. Die Öffnung Ihrer Wohnungstür und ein möglicher Austausch des eigenen Schließzylinders sind getrennte Leistungen. Ein Eingriff an der gemeinsamen Haustür erfordert die entsprechende Beauftragung."],
  "schlüsseldienst-friedrichshagen": ["Ausgesperrt zwischen Bölschestraße und Müggelsee", "Sagen Sie uns, ob Sie vor der Haustür oder vor der Wohnungstür stehen. In einem Hinterhaus an der Bölschestraße helfen Aufgang und Klingelname. Bei einer Unterkunft am Müggelsee nennen Sie den erreichbaren Eingang und halten Sie, falls nötig, den Gastgeber für die Zugangsbestätigung erreichbar.", "Für die Preisabsprache ist wichtig, ob die Tür nur ins Schloss gefallen oder mit dem Schlüssel verriegelt ist. Anfahrt und Gesamtpreis für die beschriebene Öffnung vereinbaren wir vor dem Einsatz."],
  "schlüsseldienst-franzoesisch-buchholz": ["Türöffnung in Französisch Buchholz im Bezirk Pankow", "Ob rund um die Hauptstraße oder in einer Wohnanlage mit mehreren Eingängen: Geben Sie beim Anruf die Hausnummer, den Aufgang und die Etage an. Wenn schon die Haustür den Zugang blockiert, sagen Sie das gleich, damit klar ist, welche Tür geöffnet werden muss.", "Bei einem Schlüssel auf der Innenseite hilft uns die Info, ob die Tür nur zugefallen oder verriegelt ist. Sobald Adresse und Türzustand geklärt sind, vereinbaren wir den Preis und nennen die voraussichtliche Ankunft."],
  "schlüsseldienst-kladow": ["Türnotdienst rund um Alt-Kladow und die Imchenallee", "Bei einem Einsatz in Alt-Kladow oder an der Imchenallee brauchen wir die Hausnummer und die erreichbare Zufahrt. Wenn das Grundstück mehrere Zugänge hat, nennen Sie den Treffpunkt, an dem wir Sie abholen können.", "Sagen Sie, ob eine Haus-, Wohnungs- oder Nebentür betroffen ist. Auf dieser Grundlage nennen wir die voraussichtliche Ankunft und den Gesamtpreis für die beschriebene Öffnung einschließlich Anfahrt."],
  "schlüsseldienst-johannisthal": ["Schlüsseldienst für Johannisthaler Wohnungen und Häuser", "Zwischen Sterndamm, Landschaftspark und den Wohnstraßen Johannisthals finden sich Mehrfamilienhäuser, Einfamilienhäuser und gewerblich genutzte Gebäude.", "Beschreiben Sie die tatsächlich betroffene Tür und sichtbare Sicherungen. Bei Firmenräumen muss eine berechtigte Person die Beauftragung nachvollziehbar bestätigen."],
  "schlüsseldienst-karlshorst": ["Türöffnung in Karlshorster Wohnlagen", "Rund um Treskowallee, Theaterplatz und die Wohnquartiere nahe dem Tierpark stehen Altbauten, Stadtvillen und Neubauten mit sehr unterschiedlichen Türen und Beschlägen.", "Ob die Tür nur zugefallen, verriegelt oder durch einen defekten Zylinder blockiert ist, wird vorab getrennt erfasst. Danach vereinbaren wir Vorgehen und Preis."],
  "schlüsseldienst-niederschoenhausen": ["Schlüsselnotdienst rund um Schloss Schönhausen", "Niederschönhausen verbindet Altbauten an der Dietzgenstraße mit Villen, Einfamilienhäusern und Wohnquartieren rund um Schlosspark und Pastor-Niemöller-Platz.", "Nennen Sie bei Grundstücken den richtigen Zugang und ob Haus- oder Wohnungstür betroffen ist. Zusätzliche Sicherungen und Material werden separat besprochen."],
  "schlüsseldienst-rosenthal": ["Hilfe bei verschlossenen Türen rund um den Rosenthaler Anger", "Rund um die Hauptstraße und den Rosenthaler Anger nennen Sie uns am besten gleich die betroffene Tür. Bei einem Haus mit Vor- oder Nebeneingang ist für die Anfahrt wichtig, welcher Zugang erreichbar ist und an welcher Tür das Schloss klemmt.", "Wenn der Schlüssel noch da ist, beschreiben Sie, ob er sich drehen lässt. So können wir die Öffnung von einem möglichen Schloss- oder Zylinderwechsel unterscheiden und den Auftrag vorab mit Ihnen besprechen."],
  "schlüsseldienst-rummelsburg": ["Türöffnung im Weitlingkiez und an der Rummelsburger Bucht", "Altbauten im Weitlingkiez, moderne Häuser am Wasser und größere Wohnanlagen rund um die Hauptstraße bringen verschiedene Eingangs- und Türsituationen mit sich.", "Geben Sie Gebäudeteil, Aufgang, Etage und Türzustand an. Damit lassen sich Anfahrt, benötigte Leistung und Festpreis vor Beginn nachvollziehbar abstimmen."],
  "schlüsseldienst-wilhelmsruh": ["Schlüsselhilfe zwischen Wilhelmsruh und Nordend", "Wohnhäuser an der Hauptstraße, kleinere Siedlungen und Gewerbeflächen nahe dem Bahnhof Wilhelmsruh unterscheiden sich bei Zufahrt, Eingang und Schließtechnik.", "Sagen Sie uns, ob Haus-, Wohnungs- oder Gewerbetür betroffen ist und ob ein Schlüssel innen steckt. Preis und Anfahrtsweg werden vor dem Auftrag geklärt."],
  "schlüsseldienst-friedenau": ["Türöffnung in Friedenauer Altbauten", "Sie haben sich in Friedenau ausgesperrt und jemand ist schon mit dem Ersatzschlüssel unterwegs? Wenn innen noch ein Schlüssel steckt, lässt sich die Tür je nach Zylinder trotzdem von außen aufschließen. Probieren Sie es ohne Kraft. Wenn der Schlüssel klemmt, hören Sie auf, bevor er abbricht.", "Für die Anfahrt rund um den Breslauer Platz, die Bundesallee und die Rheinstraße brauchen wir Hausnummer und Aufgang. Sagen Sie uns bitte auch, ob der Ersatzschlüssel ins Schloss passt und sich drehen lässt. So können wir die Türöffnung und den Gesamtpreis einschließlich Anfahrt vorab mit Ihnen klären."],
  "schlüsseldienst-dahlem": ["Schlüsselhilfe für Wohnhäuser und Einrichtungen in Dahlem", "Dahlem verbindet Villenstraßen mit Universitäts-, Museums- und Institutsgebäuden. Bei nicht privaten Objekten muss eine berechtigte Kontaktperson den Auftrag nachvollziehbar bestätigen.", "Bei Grundstücken ist wichtig, welche Tür tatsächlich betroffen ist. Gartentor, Haustür und Wohnungstür besitzen häufig getrennte Schließungen und erfordern unterschiedliche Arbeiten."],
  "schlüsseldienst-grunewald": ["Tür- und Schlossservice für Grunewalder Wohnlagen", "Zwischen Hagenplatz, Koenigsallee und den Wohnstraßen am Forst stehen viele freistehende Häuser mit Grundstückstoren, Nebeneingängen und zusätzlicher Sicherungstechnik.", "Beschreiben Sie die betroffene Tür und vorhandene Beschläge möglichst genau. Material, Schlosswechsel oder Arbeiten an einer weiteren Schließung sind separate Leistungen."],
  "schlüsseldienst-schmargendorf": ["Schlüsseldienst rund um den Ortskern Schmargendorf", "Altbauwohnungen am Hohenzollerndamm, kleinere Wohnstraßen und Häuser nahe dem Messelpark bringen verschiedene Tür- und Zylinderarten mit sich.", "Ob die Tür zugefallen, abgeschlossen oder durch ein klemmendes Schloss blockiert ist, wird am Telefon getrennt erfasst. Daraus ergeben sich Vorgehen und Preisabsprache."],
  "schlüsseldienst-siemensstadt": ["Türöffnung in Siemensstädter Wohnanlagen", "Die Großsiedlung Siemensstadt, ältere Werkswohnungen und Gebäude rund um Nonnendammallee besitzen oft mehrere Aufgänge und ähnlich bezeichnete Eingänge.", "Geben Sie Hausnummer, Aufgang, Etage und Klingelname vollständig an. Bei Gewerbe- oder Betriebsflächen prüfen wir zusätzlich, wer zur Beauftragung berechtigt ist."],
  "schlüsseldienst-haselhorst": ["Schlüsselnotdienst zwischen Altstadt und Haselhorst", "Wohnhöfe, Mehrfamilienhäuser und Neubauten entlang der Gartenfelder Straße und rund um den Haselhorster Damm unterscheiden sich bei Zugang und Schließtechnik.", "Für eine gezielte Anfahrt benötigen wir den richtigen Gebäudeteil und die konkrete Tür. Zusatzsicherungen oder ein innen steckender Schlüssel sollten bereits beim Anruf genannt werden."],
  "schlüsseldienst-lankwitz": ["Türöffnung für Wohnungen und Häuser in Lankwitz", "Zwischen Lankwitz Kirche, Kaiser-Wilhelm-Straße und den ruhigeren Siedlungsstraßen stehen Mehrfamilienhäuser, Reihenhäuser und einzelne Gewerbeobjekte.", "Wir unterscheiden Haustür, Wohnungstür und Nebenzugang. Ist die Tür verriegelt oder das Schloss defekt, wird der technische Zustand vor der Ausführung erneut geprüft."],
  "schlüsseldienst-marienfelde": ["Schloss- und Türhilfe in Marienfelde", "Marienfelde reicht von Siedlungshäusern nahe dem alten Dorfkern bis zu großen Wohnanlagen und Gewerbeflächen entlang der Motzener Straße.", "Nennen Sie bei weitläufigen Grundstücken den richtigen Zugang und einen Treffpunkt. Die Öffnung einer Tür und ein eventuell gewünschter Zylinderwechsel werden getrennt angeboten."],
  "schlüsseldienst-buckow": ["Türöffnung zwischen Alt-Buckow und Buckower Feldern", "In Buckow treffen Reihenhäuser, ältere Siedlungsbauten und große Wohnanlagen aufeinander. Aufgang und Etage sind ebenso wichtig wie die Information, ob die Tür verriegelt wurde.", "Eine nur zugefallene Tür öffnen wir ohne Beschädigung. Bei einem Defekt prüfen wir, ob Schlüssel, Zylinder, Schloss oder Türspannung die Ursache ist."],
  "schlüsseldienst-biesdorf": ["Schlüsseldienst für Biesdorfer Häuser und Wohnungen", "Biesdorf ist durch Einfamilienhäuser, Siedlungsstraßen und Wohnanlagen rund um Schloss Biesdorf und den Elsterwerdaer Platz geprägt.", "Teilen Sie mit, ob Haus-, Wohnungs- oder Nebentür betroffen ist und welche Sicherung sichtbar ist. Anfahrt und Arbeitsumfang werden vor Beginn passend dazu vereinbart."],
  "schlüsseldienst-tiergarten": ["Türöffnung zwischen Tiergarten und Hansaviertel", "In Tiergarten liegen Altbauten, moderne Wohnhäuser, Büros und Hotels nah beieinander. Nennen Sie uns deshalb neben der Straße auch Gebäudenutzung, Eingang und Etage.", "Bei Hotel- oder Gewerberäumen muss die Beauftragung eindeutig sein. Türzustand, Berechtigungsnachweis, Zufahrt und Preis werden vor Arbeitsbeginn geklärt."],
  "schlüsseldienst-tegel": ["Schlüsselhilfe von Alt-Tegel bis zum Borsighafen", "Rund um Alt-Tegel, Greenwichpromenade und Borsigwerke treffen ältere Haustüren auf moderne Wohnanlagen. Eine genaue Beschreibung von Schloss und Beschlag erleichtert die Vorbereitung.", "Ob die Tür nur zugefallen oder verriegelt ist, entscheidet über das Vorgehen. Die Anfahrt wird anhand der vollständigen Adresse und der aktuellen Verkehrslage eingeordnet."],
  "schlüsseldienst-wittenau": ["Schlüsseldienst für Wittenauer Wohnlagen", "Zwischen Rathaus Reinickendorf, Oranienburger Straße und den Wohnanlagen am Wilhelmsruher Damm sind Aufgang, Hausnummer und Etage für eine gezielte Anfahrt wichtig.", "Teilen Sie uns mit, ob ein Schlüssel innen steckt oder sich der Zylinder nicht drehen lässt. Zusatzarbeiten und Material erfolgen nur nach einer neuen, eindeutigen Vereinbarung."],
  "schlüsseldienst-hellersdorf": ["Türöffnung in Hellersdorf ohne unnötige Umwege", "Große Wohnanlagen rund um Helle Mitte, Neue Grottkauer Straße und Kaulsdorf-Nord besitzen oft mehrere Aufgänge. Klingelname, Etage und Hauseingang gehören deshalb zur Einsatzangabe.", "Eine nur zugefallene Tür öffnen wir ohne Beschädigung. Bei Verriegelung oder Defekt werden Schloss, Zylinder und Beschlag geprüft, bevor die Methode festgelegt wird."],
  "schlüsseldienst-hohenschoenhausen": ["Hilfe für Türen in Hohenschönhausen", "Von Alt-Hohenschönhausen bis zu den Wohnquartieren am Prerower Platz unterscheiden sich Gebäudestruktur und Schließtechnik. Wenn Sie in Wartenberg Hilfe benötigen, nennen Sie Straße und Postleitzahl statt nur den S-Bahnhof Wartenberg; bei Hofgebäuden zusätzlich den erreichbaren Eingang.", "Beschreiben Sie Tür, Verriegelung und einen eventuell innen steckenden Schlüssel. Vor der Ausführung bestätigen wir den vereinbarten Preis und prüfen die Zugangsberechtigung."],
  "schlüsseldienst-lichterfelde": ["Tür- und Schlüsselservice in Lichterfelde", "Lichterfelde umfasst Gründerzeitvillen, Einfamilienhäuser und größere Wohnanlagen rund um den Kranoldplatz. Haustür, Gartenzugang und Wohnungstür können getrennte Schließungen besitzen.", "Nennen Sie beim Anruf die tatsächlich betroffene Tür und sichtbare Sicherungen. Ein Zylinder- oder Schlosswechsel wird separat angeboten und nicht automatisch ausgeführt."],
  "schlüsseldienst-mariendorf": ["Türöffnung rund um Alt-Mariendorf", "Zwischen Alt-Mariendorf, Britzer Straße und den Wohngebieten am Volkspark gibt es Mehrfamilienhäuser, Reihenhäuser und Gewerbeobjekte mit verschiedenen Zugangssituationen.", "Wir klären, ob die Tür zugefallen, abgeschlossen oder technisch blockiert ist. Bei größeren Anlagen helfen Aufgang, Hoflage und ein genauer Treffpunkt bei der Anfahrt."],
  "schlüsseldienst-britz": ["Schlüsselnotdienst für Britzer Häuser und Wohnungen", "Britz verbindet Altbauten, Siedlungshäuser und große Wohnanlagen rund um den Britzer Garten und die Hufeisensiedlung. Entsprechend verschieden sind Türen und Schließsysteme.", "Eine präzise Schilderung verhindert falsche Annahmen zum Aufwand. Festpreis, Anfahrt und erkennbare Besonderheiten werden am Telefon besprochen, bevor wir losfahren."],
  "schlüsseldienst-adlershof": ["Türöffnung im Wohn- und Wissenschaftsstandort Adlershof", "In Adlershof liegen Wohnquartiere, Institute, Büros und Gewerbeflächen eng beieinander. Bei nicht privaten Räumen benötigen wir eine nachvollziehbare Beauftragung durch eine berechtigte Person.", "Nennen Sie Firmen- oder Gebäudename, Eingang und Türzustand. Eine zugefallene Wohnungstür behandeln wir anders als eine verriegelte Büro- oder Außentür. Falls ein elektronischer Firmenausweis oder Transponder fehlt, melden Sie dies zuerst der zuständigen Stelle im Betrieb oder Institut. Eine Sperrung oder Neuausgabe ist von einer mechanischen Türöffnung zu unterscheiden."],
  "schlüsseldienst-westend": ["Schlüsseldienst für Westender Altbauten und Wohnhäuser", "Rund um Theodor-Heuss-Platz, Reichsstraße und Olympiastadion finden sich Altbauwohnungen, Stadtvillen und Mehrfamilienhäuser mit unterschiedlichen Beschlägen.", "Sagen Sie uns, ob es um Haus-, Wohnungs- oder Nebentür geht und welche Sicherungen sichtbar sind. Vorgehen, Anfahrt und Preis werden vor Beginn vereinbart."],
  "leistung": ["Schlüsseldienst-Leistungen in Berlin", "Von der schonenden Öffnung einer zugefallenen Tür bis zum abgestimmten Schloss- oder Zylinderwechsel: Wählen Sie die Leistung, die zu Ihrer Situation passt.", "Wir unterscheiden klar zwischen Türöffnung, Schlüsselnotdienst und Sicherheitsarbeiten. So erhalten Sie vor Beginn eine nachvollziehbare Einschätzung."],
  "leistung/schlüsselnotdienst": ["Schlüsselnotdienst Berlin bei akuten Schlüsselfällen", "Wir helfen, wenn Sie ausgesperrt sind, der Schlüssel fehlt, abgebrochen ist oder innen steckt. Am Telefon klären wir Türzustand, Bezirk, Uhrzeit und die voraussichtliche Leistung.", "Vor der Öffnung prüfen wir Ihre Berechtigung. Ein Zylinderwechsel erfolgt nur, wenn er technisch oder aus Sicherheitsgründen sinnvoll ist und Sie zugestimmt haben."],
  "türöffnung-berlin-24h-notdienst": ["Türöffnung Berlin – zugefallen oder abgeschlossen", "Eine nur zugefallene Tür erfordert meist ein anderes Vorgehen als eine verriegelte Tür. Deshalb fragen wir bereits am Telefon nach Türart, Schloss, Beschlag und einem möglicherweise innen steckenden Schlüssel.", "Vor Ort bestätigen wir die Situation und die Berechtigung. Anschließend verwenden wir die passende, möglichst schonende Öffnungsmethode."],
  "leistung/öffnung-bei-zugefallenen-türen": ["Zugefallene Tür in Berlin öffnen lassen", "Ist die Tür lediglich ins Schloss gefallen und nicht verriegelt, ist häufig eine schonende Öffnung möglich. Bitte vermeiden Sie gewaltsame Eigenversuche, die Rahmen oder Beschlag beschädigen können.", "Nennen Sie uns am Telefon Bezirk, Türart und Besonderheiten. Preis, Anfahrt und mögliche Zuschläge werden vor Beginn besprochen."],
  "leistung/öffnung-bei-abgeschlossenen-türen": ["Abgeschlossene Tür in Berlin fachgerecht öffnen", "Bei einer verriegelten Tür müssen Schloss, Zylinder, Beschlag und Verriegelung genauer geprüft werden. Der Aufwand kann deshalb höher sein als bei einer nur zugefallenen Tür.", "Wir erklären die geeignete Methode und mögliche Materialkosten vor der Ausführung. Ein Austausch erfolgt ausschließlich nach Ihrer Zustimmung."],
  "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": ["Schloss und Schließzylinder in Berlin wechseln", "Ein Wechsel kann bei Defekt, Schlüsselverlust mit Sicherheitsrisiko, Einbruchschaden oder veränderten Zugangsberechtigungen sinnvoll sein.", "Wir prüfen Maße und vorhandene Komponenten, besprechen geeignete Varianten und bauen Material nur nach ausdrücklicher Preis- und Leistungsabsprache ein."],
  "leistung/montage-von-sicherheitsschlösser": ["Sicherheitsschlösser fachgerecht montieren", "Die Montage richtet sich nach Tür, Beschlag, vorhandenem Einsteckschloss und dem gewünschten Schutzniveau.", "Vor dem Einbau klären wir, welche Komponenten technisch zusammenpassen. Material und Montageumfang werden verständlich vereinbart."],
  "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi": ["Einbruchschutz und Sicherheitstechnik in Berlin", "Wir betrachten Türblatt, Zylinder, Schutzbeschlag, Schloss und Schließblech als System. So lassen sich Schwachstellen gezielt erkennen.", "Empfehlungen richten sich nach der vorhandenen Tür und dem tatsächlichen Bedarf. Unnötige Komponenten werden nicht ohne Absprache eingebaut."],
  "schlüsseldienst-berlin-preise": ["Schlüsseldienst Berlin: Preise transparent einordnen", "Die Preisübersicht unterscheidet zwischen zugefallener und abgeschlossener Tür sowie den angegebenen Zeitfenstern. Anfahrt und erkennbare Besonderheiten werden vor Beginn geklärt.", "Material wie Profilzylinder oder Sicherheitsbeschlag ist nur nach ausdrücklicher Vereinbarung Bestandteil des Auftrags."],
  "türöffnung-berlin-kosten": ["Kosten einer Türöffnung in Berlin", "Für die Kosten ist entscheidend, ob die Tür nur zugefallen oder abgeschlossen ist, wann der Einsatz erfolgt und ob besondere Sicherheitstechnik vorhanden ist.", "Diese Seite erklärt die Kostenfaktoren einer Türöffnung. Die vollständige Preisübersicht zeigt zusätzlich Zylinderwechsel und Zeitfenster."],
  "schlüssel-steckt-innen-tür-zu": ["Tür zu und Schlüssel steckt innen", "Ein innen steckender Schlüssel verändert die Situation am Schloss. Teilen Sie uns am Telefon mit, ob ein zweiter Schlüssel vorhanden ist und ob die Tür nur zugefallen oder zusätzlich abgeschlossen wurde.", "Wir prüfen zuerst eine schonende Öffnung. Ein Austausch von Zylinder oder Schloss erfolgt nur, wenn er notwendig ist und vereinbart wurde. Kostet die Öffnung mehr, wenn der Schlüssel innen steckt? Vergleichen Sie zwei nur zugefallene, nicht verriegelte Wohnungstüren zur gleichen Uhrzeit: Bei der ersten liegt der Schlüssel auf dem Tisch, bei der zweiten steckt er innen. Der innen steckende Schlüssel allein bedeutet nicht automatisch einen höheren Preis. Entscheidend sind der tatsächliche Türzustand und der notwendige Arbeitsaufwand. Fragen Sie am Telefon: Meine Tür ist nur zugefallen, der Schlüssel steckt innen. Was kostet die Öffnung insgesamt inklusive Anfahrt, Mehrwertsteuer und möglicher Zuschläge?"]
};

const districtEnhancements = {
  "schlüsseldienst-friedenau": {
    title: "Was wir bei Altbautüren in Friedenau prüfen",
    paragraphs: [
      "In Friedenauer Altbauten unterscheiden sich Wohnungstüren in Vorderhaus, Seitenflügel und Hinterhaus häufig bei Beschlag, Falz und Schließzylinder. Deshalb reicht die Angabe „Tür ist zu“ für eine verlässliche Einschätzung nicht aus. Wichtig ist, ob die Tür nur zugefallen oder abgeschlossen ist, ob ein Schlüssel innen steckt und ob sich der Zylinder noch bewegen lässt.",
      "Das Foto zeigt die Arbeit an einem Schließzylinder bei einem Berliner Türeinsatz. Vor einer Öffnung wird zuerst geprüft, welches Bauteil die Tür blockiert. Ein Zylinder- oder Schlosswechsel ist ein eigener Auftrag und wird nur nach vorheriger Preis- und Materialabsprache ausgeführt."
    ],
    image: "/assets/images/bezirke/schluesseldienst-friedenau-zylinderarbeit.jpg",
    imageAlt: "Arbeit an einem Schließzylinder bei einem Berliner Türeinsatz",
    imageCaption: "Beispiel aus einem Berliner Türeinsatz: Der Zustand von Zylinder, Schloss und Beschlag wird vor der Arbeit geprüft.",
    links: [["/leistung/öffnung-bei-zugefallenen-türen/", "Zugefallene Tür öffnen"], ["/leistung/öffnung-bei-abgeschlossenen-türen/", "Abgeschlossene Tür öffnen"]],
    faqs: [
      ["Was kostet eine Türöffnung in Berlin Friedenau?", "Eine nur zugefallene Tür kostet von 07 bis 20 Uhr ab 59 €. Für andere Zeitfenster und eine abgeschlossene Tür gelten die veröffentlichten Tabellenpreise. Anfahrt und erkennbare Besonderheiten werden vor dem Einsatz telefonisch geklärt."],
      ["Wie schnell ist der Schlüsseldienst in Friedenau?", "Abhängig von genauer Adresse, Verkehr und Zugang sind wir in 10 bis 30 Minuten vor Ort. Bei Seitenflügeln und Hinterhäusern helfen Aufgang, Etage und Klingelname bei der Anfahrt."],
      ["Öffnen Sie eine nur zugefallene Altbautür ohne Beschädigung?", "Ja. Eine nur zugefallene und nicht verriegelte Tür öffnen wir ohne Beschädigung. Bei einer abgeschlossenen oder bereits defekten Tür prüfen wir die passende Methode vor Arbeitsbeginn."],
      ["Was muss ich bei einem innen steckenden Schlüssel angeben?", "Sagen Sie am Telefon, ob der Schlüssel nur in der Wohnung liegt oder auf der Innenseite im Zylinder steckt. Diese Angabe hilft bei der Vorbereitung. Sie erhöht den Preis der Türöffnung bei Trust nicht."],
      ["Wird in Friedenau automatisch ein neuer Zylinder eingebaut?", "Nein. Türöffnung und Zylinderwechsel sind getrennte Leistungen. Material wird nur eingebaut, wenn ein Austausch sinnvoll ist und Sie dem angebotenen Preis ausdrücklich zugestimmt haben."]
    ]
  },
  "schlüsseldienst-lankwitz": {
    title: "Tür, Schloss und Zugang in Lankwitz richtig einordnen",
    paragraphs: [
      "In Lankwitz kommen neben Wohnungstüren in Mehrfamilienhäusern auch Haus-, Keller- und Nebentüren in Reihenhäusern vor. Für die Vorbereitung muss deshalb klar sein, welche Tür betroffen ist und ob sie zugefallen, verriegelt oder durch ein klemmendes Bauteil blockiert ist. Bei einem Gewerberaum gehört außerdem eine berechtigte Kontaktperson zum Auftrag.",
      "Das Foto zeigt einen Türbeschlag mit Profilzylinder bei einer Berliner Tür. Beschlag, Zylinder und Schloss werden zusammen betrachtet, bevor eine Methode festgelegt wird. Ist ein Austausch nötig, nennen wir Material und Montage getrennt von der Türöffnung und beginnen erst nach Ihrer Zustimmung."
    ],
    image: "/assets/images/bezirke/schluesseldienst-lankwitz-tuerbeschlag.jpg",
    imageAlt: "Türbeschlag mit Profilzylinder an einer Berliner Tür",
    imageCaption: "Beispiel einer Berliner Türsituation: Beschlag, Profilzylinder und Schloss müssen technisch zusammenpassen.",
    links: [["/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/", "Schloss und Zylinder wechseln"], ["/schlüssel-steckt-innen-tür-zu/", "Schlüssel steckt innen"]],
    faqs: [
      ["Was kostet eine Türöffnung in Berlin Lankwitz?", "Die Öffnung einer nur zugefallenen Tür beginnt von 07 bis 20 Uhr bei 59 €. Weitere Zeitfenster und abgeschlossene Türen stehen in der Preistabelle. Anfahrt und mögliche Zusatzarbeiten werden vor Beginn besprochen."],
      ["Wie lange dauert die Anfahrt nach Lankwitz?", "Je nach genauer Anschrift, Verkehr und Zugang benötigen wir 10 bis 30 Minuten. Bei Reihenhäusern oder Anlagen mit mehreren Eingängen sollte der richtige Treffpunkt bereits beim Anruf genannt werden."],
      ["Öffnen Sie auch Haus- und Nebentüren in Lankwitz?", "Ja, wenn die Beauftragung und Zugangsberechtigung nachvollziehbar sind. Türart, Verriegelung und sichtbare Sicherungen werden vorab erfragt und vor Ort geprüft."],
      ["Was passiert bei einem klemmenden Schloss oder Zylinder?", "Wir prüfen, ob Schlüssel, Profilzylinder, Einsteckschloss oder Türspannung die Ursache sind. Ein Austausch erfolgt nur nach einer Erklärung des Befunds sowie einer Preis- und Materialabsprache."],
      ["Ist der Schlüsselnotdienst in Lankwitz nachts erreichbar?", "Ja. Trust Schlüsseldienst Berlin ist rund um die Uhr erreichbar. Der Preis richtet sich nach Türzustand und Zeitfenster. Die konkrete Vereinbarung erfolgt vor der Anfahrt."]
    ]
  }
};

function districtEnhancementSection(slug) {
  const item = districtEnhancements[slug];
  if (!item) return "";
  return `<section class="district-intro district-evidence section-soft"><div class="container split district-intro-grid"><div><span class="eyebrow">Türtechnik aus Berliner Einsätzen</span><h2>${esc(item.title)}</h2>${item.paragraphs.map((text) => `<p>${esc(text)}</p>`).join("")}<div class="area-links compact-links">${item.links.map(([href, label]) => `<a href="${href}">${esc(label)}</a>`).join("")}</div></div><figure class="district-photo"><img src="${item.image}?v=${version}" width="1200" height="750" alt="${esc(item.imageAlt)}" loading="lazy"><figcaption>${esc(item.imageCaption)}</figcaption></figure></div></section>`;
}

function intentBlock(slug, keyword, district) {
  if (slug === "impressum" || slug === "impressum.html") return "";
  const detail = pageDetails[slug] || (district ? [
    `${keyword}: Hilfe vor Ort`,
    `Trust Schlüsseldienst Berlin ist in ${district} für zugefallene und abgeschlossene Türen, Schlüsselnotfälle sowie abgestimmte Schloss- und Zylinderwechsel erreichbar.`,
    `Nennen Sie uns Straße, Türzustand und Besonderheiten am Schloss. Anfahrt, Leistung, Uhrzeit und mögliche Zuschläge werden vor Arbeitsbeginn geklärt.`
  ] : [
    `${keyword} mit klarer Absprache`,
    "Wir klären am Telefon, ob die Tür zugefallen oder abgeschlossen ist, ob ein Schlüssel innen steckt und welche Leistung tatsächlich benötigt wird.",
    "Vor Arbeitsbeginn werden Berechtigung, Vorgehen, Anfahrt und mögliche Zuschläge nachvollziehbar besprochen."
  ]);
  return `<section class="seo-focus"><div class="container split"><div>${slug === "schlüsseldienst-moabit" ? '<h2>Türöffnung in Moabit am 19. Dezember 2026</h2><p>Eine Kundin aus Moabit hatte uns über ChatGPT gefunden. Ihre Tür war ins Schloss gefallen, aber nicht abgeschlossen. Wir haben die Tür für sie geöffnet.</p><h3>Was sollte ich am Telefon sagen?</h3><p>Wenn Ihnen das auch passiert ist, reicht für den Anfang ein Satz wie „Ich stehe in Moabit vor meiner Wohnungstür. Sie ist nur zugefallen. Was kostet die Öffnung inklusive Anfahrt?“</p><p>Nennen Sie uns Straße und Hausnummer. Liegt die Wohnung im Hinterhaus oder im Seitenflügel, hilft uns der Hinweis, den richtigen Eingang zu finden. Wir klären vor der Anfahrt den Gesamtpreis für die beschriebene Öffnung einschließlich möglicher Zuschläge.</p>' : `<h2>${esc(detail[0])}</h2><p>${esc(detail[1])}</p><p>${esc(detail[2])}</p>`}${slug === "schlüsseldienst-baumschulenweg" ? '<p>Was nach dem Eintreffen passiert, erklärt unser <a href="/ratgeber/dauer-tueroeffnung/">Ratgeber zur Dauer einer Türöffnung</a>. Die vereinbarte Anfahrtszeit ist nicht automatisch die Zeit bis zur offenen Tür.</p>' : ""}${slug === "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln" ? '<p>Für einen Austausch bei geöffneter Tür ist kein zusätzlicher Öffnungsauftrag nötig. Hinweise zur Vorbereitung des Zugangs und zur Anfahrt finden Sie für <a href="/schlüsseldienst-wedding/">Wohnungen in Wedding</a> und <a href="/schlüsseldienst-prenzlauerberg/">Altbautüren in Prenzlauer Berg</a>. Ob Schloss oder Zylinder betroffen ist und welche Teile passen, prüfen wir vor dem Einbau.</p>' : ""}</div><div class="card seo-link-card"><h3>Passende Leistungen und Informationen</h3><div class="area-links compact-links">${internalLinkList(slug)}</div></div></div></section>`;
}

function standardDistrictContent(slug, keyword, district, intro, faqs) {
  const localEvidence = districtEnhancementSection(slug);
  return `${districtHero(keyword, intro, slug)}${intentBlock(slug, keyword, district)}${localEvidence}<section class="district-service-choice"><div class="container"><div class="section-intro clean-intro"><h2>Welche Hilfe wird in ${esc(district)} benötigt?</h2><p>Türöffnung, Schlossproblem und Materialwechsel sind unterschiedliche Leistungen. Wählen Sie die Beschreibung, die zu Ihrer Situation passt.</p></div><div class="grid-3 service-cards-clean"><a class="card service-card-clean" href="/leistung/öffnung-bei-zugefallenen-türen/"><h3>Tür nur zugefallen</h3><p>Die Tür ist ins Schloss gefallen, wurde aber nicht mit dem Schlüssel verriegelt. Für diesen Zustand gilt die Öffnung ab 59 €.</p><span class="card-button">Zugefallene Tür öffnen</span></a><a class="card service-card-clean" href="/leistung/öffnung-bei-abgeschlossenen-türen/"><h3>Tür abgeschlossen</h3><p>Bei einer verriegelten Tür werden Schloss, Zylinder und Beschlag vor der Wahl der Methode geprüft.</p><span class="card-button">Abgeschlossene Tür öffnen</span></a><a class="card service-card-clean" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/"><h3>Schloss oder Zylinder</h3><p>Ein Austausch nach Defekt oder Schlüsselverlust wird getrennt angeboten und nur nach Ihrer Zustimmung ausgeführt.</p><span class="card-button">Schlosswechsel ansehen</span></a></div></div></section>${prices()}${relatedDistricts(slug)}${faqSection(slug, keyword, faqs)}${contactCta}`;
}

function headingHtml(keyword) {
  if (keyword.startsWith("Schlüsseldienst ")) {
    return `<span class="title-primary">Schlüsseldienst</span><span class="title-location">${esc(keyword.slice("Schlüsseldienst ".length))}</span>`;
  }
  return esc(keyword);
}

const guideArticles = {
  "ratgeber/transponder-studentenwohnheim-verloren-berlin": {
  "h1": "Transponder im Studentenwohnheim in Berlin verloren – was jetzt?",
  "intro": "Sie kommen nach einem Seminartag zurück ins Wohnheim, doch der elektronische Schlüssel ist weg. Melden Sie den Verlust möglichst sofort der Wohnheimverwaltung und lassen Sie dort klären, welche Zugänge betroffen sind. Bei einem programmierbaren System kann die zuständige Stelle das verlorene Medium gegebenenfalls sperren. Wenn Sie gleichzeitig vor Ihrer Zimmertür stehen, muss der Zugang separat organisiert werden.",
  "published": "2026-12-27",
  "sections": [
    [
      "Chip, Schlüsselkarte oder normaler Schlüssel?",
      "In Berliner Wohnheimen gibt es unterschiedliche Zutrittssysteme. Bei manchen öffnet eine Karte oder ein Chip die Haustür, während für das Zimmer ein mechanischer Schlüssel gebraucht wird; bei anderen Anlagen wird auch der Zimmerzugang elektronisch verwaltet. Ob ein Transponder gesperrt werden kann, hängt von der Anlage ab. Eine Schlüsselkarte ist daher nicht automatisch ein Fall für den Schließzylinderwechsel.",
      "Schreiben Sie auf, welches Medium fehlt und welche Türen es im Alltag öffnete. Notieren Sie auch, wann Sie den Chip zuletzt sicher bei sich hatten, ohne Zugangsdaten oder ein Foto der Karte öffentlich zu teilen."
    ],
    [
      "Wer kann den verlorenen Transponder sperren?",
      "Kontaktieren Sie Rezeption, Hausmeisterdienst oder Verwaltung Ihres Wohnheims. Diese Stelle kennt die Anlage und kann die Sperrung, eine Neuausgabe oder einen vorübergehenden Zugang organisieren. Ein mobiler Schlüsseldienst kann nicht allein aus dem Verlust eines Transponders schließen, dass er eine elektronische Anlage programmieren oder das gemeinsame Schloss austauschen darf.",
      "Bei Anlagen mit mehreren Nutzergruppen sollte die Verwaltung entscheiden, ob nur der einzelne Chip deaktiviert werden kann oder weitere Schritte erforderlich sind. Warten Sie nicht darauf, dass der Chip vielleicht wieder auftaucht, wenn er zusammen mit Unterlagen zum Wohnheim verloren ging."
    ],
    [
      "Was tun, wenn Sie vor dem Zimmer stehen?",
      "Wenn die Karte lediglich die Eingangstür öffnete, hilft eine mechanische Türöffnung an der Zimmertür möglicherweise gar nicht bei dem akuten Problem. Klären Sie zuerst, vor welcher Tür Sie stehen. Ist die eigene Zimmertür ins Schloss gefallen, während der normale Schlüssel innen liegt, handelt es sich dagegen um eine übliche Aussperrung.",
      "Bei Wohnheimen des studierendenWERKs Berlin können Bewohnerinnen und Bewohner den verlinkten Bereitschaftsdienst für Notfälle nutzen. Die dort beschriebenen Regeln gelten für dessen Wohnheime, nicht automatisch für private Betreiber. Erfragen Sie bei Ihrem Wohnheim, wer eine externe Türöffnung beauftragen darf."
    ],
    [
      "Diese Angaben braucht die Verwaltung",
      "Nennen Sie Wohnheimname, Gebäude, Zimmernummer, erreichbare Telefonnummer und Art des verlorenen Mediums. Fragen Sie: „Kann mein Transponder gesperrt werden? Wie bekomme ich Zugang zu meinem Zimmer, und wie wird ein Ersatzmedium ausgegeben?“ Ist der Miet- oder Wohnheimvertrag im Zimmer, sprechen Sie vor einer möglichen externen Öffnung ab, wie die Berechtigung bestätigt werden kann.",
      "Ein Ersatzmedium, eine Notöffnung und eine Reparatur an der Tür sind drei verschiedene Leistungen. Lassen Sie sich sagen, wer welche Leistung organisiert, welche Kosten anfallen und an wen die Rechnung geht. Veranlassen Sie keine Arbeiten an einer gemeinschaftlichen Tür ohne die zuständige Freigabe."
    ],
    [
      "Türöffnung durch Trust in Prenzlauer Berg und anderen Ortsteilen",
      "Trust hat bereits eine zugefallene Tür in einem Studentenwohnheim in Prenzlauer Berg geöffnet. Dieser Praxisfall betraf eine mechanische Türöffnung und ist kein Beispiel für die Sperrung eines Transponders. Wenn Sie für Ihre eigene Tür eine Öffnung benötigen und die Beauftragung berechtigt ist, schildern Sie uns den Türzustand und Standort. Wir besprechen Preis und Anfahrt vor der Beauftragung.",
      "Ist ausschließlich der Chip verloren gegangen, wenden Sie sich zuerst an die zuständige Wohnheimverwaltung. So vermeiden Sie, eine mechanische Öffnung zu bezahlen, die das eigentliche Zugangsproblem nicht behebt."
    ]
  ],
  "source": [
    "https://www.stw.berlin/wohnen/faq-wohnen/bereitschaftsdienst-f%C3%BCr-notf%C3%A4lle.html",
    "studierendenWERK Berlin: Bereitschaftsdienst für Notfälle"
  ],
  "link": [
    "/leistung/schlüsselnotdienst/",
    "Berechtigte Türöffnung anfragen"
  ],
  "related": [
    [
      "/schlüsseldienst-prenzlauerberg/",
      "Praxisfall aus Prenzlauer Berg"
    ],
    [
      "/ratgeber/schluessel-verloren-berlin/",
      "Mechanischen Schlüssel verloren"
    ],
    [
      "/schlüsseldienst-berlin-preise/",
      "Preise für Türöffnungen"
    ]
  ]
},
  "ratgeber/zusatzschloss-vergleich": {
  "h1": "Zusatzschloss, Stangenschloss oder Panzerriegel – was passt zur Wohnungstür?",
  "intro": "Sie möchten Ihre Wohnungstür in Berlin besser sichern, ohne gleich die ganze Tür auszutauschen? Ein Zusatzschloss, ein Stangenschloss und ein Panzerriegel sind keine austauschbaren Produkte. Entscheidend sind der Zustand Ihrer Tür, die verfügbare Fläche, der Rahmen und die Bedienung im Alltag. Lassen Sie die Tür zuerst als Ganzes beurteilen.",
  "published": "2026-12-21",
  "sections": [
    [
      "Zusatzschloss mit Sperrbügel: zusätzlicher Verschlusspunkt",
      "Ein Türzusatzschloss ergänzt das vorhandene Hauptschloss. Ein Modell mit Sperrbügel kann zusätzlich ermöglichen, die Tür einen Spalt weit zu öffnen, ohne sie ganz freizugeben. Für eine Wohnungstür, an der der Platz begrenzt ist, kann dies eine interessante Lösung sein. Wie sinnvoll sie ist, hängt auch von Rahmen und Türblatt ab.",
      "Beispiel: Sie möchten tagsüber an der Tür mit Besuchern sprechen, ohne sie vollständig zu öffnen. Dann ist die Bedienbarkeit eines Sperrbügels wichtiger als möglichst viele zusätzliche Verriegelungspunkte. Prüfen lassen sollten Sie trotzdem den Zustand des vorhandenen Schlosses und des Beschlags."
    ],
    [
      "Stangenschloss: vertikale Sicherung",
      "Bei einem Stangenschloss wird die zusätzliche Verriegelung über Stangen in vertikaler Richtung geführt. Die Ausführung muss zum Türblatt, Rahmen, Boden- und oberen Anschluss passen. Gerade bei älteren oder profilierten Türen ist vor der Auswahl zu prüfen, ob genügend geeignete Fläche für die Bauteile vorhanden ist.",
      "Diese Lösung lohnt sich als Beratungsthema, wenn eine seitliche Zusatzsicherung konstruktiv nicht ohne Weiteres passt oder eine vertikale Verriegelung gewünscht ist. Sie ist nicht automatisch für jede Altbautür geeignet."
    ],
    [
      "Panzerriegel oder Querriegelschloss: Sicherung über die Türbreite",
      "Ein Querriegelschloss sichert eine geeignete Tür quer über das Türblatt mit Verriegelung an beiden Seiten. Es benötigt Platz auf der Innenseite und tragfähige Anschlussbereiche. Bei einer Tür mit Glaseinsatz, besonderen Verzierungen oder einem empfindlichen Rahmen sollte erst geklärt werden, ob die Konstruktion dafür geeignet ist.",
      "Ein breiter Riegel ist kein Ersatz für ein intaktes Hauptschloss. Die Polizeiliche Kriminalprävention empfiehlt, Türblatt, Rahmen, Beschlag und Verriegelung zusammen zu betrachten und Nachrüstungen fachgerecht planen zu lassen."
    ],
    [
      "Vergleich vor der Montage: Platz, Nutzung und Aufwand",
      "Zusatzschloss: zusätzlicher Verschlusspunkt, abhängig von seitlichem Platz und Rahmen. Stangenschloss: vertikale Sicherung, abhängig von den oberen und unteren Anschlüssen. Querriegel: Sicherung über die Türbreite, abhängig von geeigneter Türfläche und beidseitiger Befestigung. Der konkrete Montageaufwand lässt sich erst nach Prüfung der Tür einschätzen.",
      "Wer in einer Mietwohnung wohnt, sollte vor Eingriffen an Tür und Rahmen die Zustimmung bzw. Vorgaben der Vermieterseite klären. Bei Türen mit besonderen Brandschutz- oder Fluchtweganforderungen ist die technische Eignung vor jeder Änderung zu prüfen. Sicherheit darf die sichere Nutzung von innen nicht beeinträchtigen."
    ],
    [
      "Was gehört in eine Anfrage an den Schlüsseldienst?",
      "Beschreiben Sie das Ziel: zusätzlicher Schutz, defektes vorhandenes Schloss oder Ersatz einer bestehenden Sicherung. Ein Übersichtsbild der Türinnenseite, Angaben zum Türmaterial und zum vorhandenen Beschlag helfen bei der Vorbereitung; versenden Sie keine detaillierten Fotos von Schlüsselprofilen oder vertraulichen Zugangsdaten.",
      "Lassen Sie sich Material, Montageumfang und Gesamtpreis getrennt erklären. Wenn nur der Schließzylinder defekt ist, kann ein passender Zylinderwechsel genügen. Trust klärt vor der Beauftragung, welche Arbeit an der vorhandenen Tür möglich ist und welche Komponenten angeboten werden können."
    ]
  ],
  "source": [
    "https://www.polizei-beratung.de/fileadmin/Medien/001-BR-Sicher-wohnen.pdf",
    "Polizeiliche Kriminalprävention: Sicher wohnen (Abschnitt Türen)"
  ],
  "link": [
    "/leistung/montage-von-sicherheitsschlösser/",
    "Sicherheitsschloss und Montage anfragen"
  ],
  "related": [
    [
      "/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/",
      "Einbruchschutz für Berliner Türen"
    ],
    [
      "/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/",
      "Schloss- und Zylinderwechsel"
    ],
    [
      "/schlüsseldienst-berlin-preise/",
      "Preisabsprache"
    ]
  ]
},
  "ratgeber/dauer-tueroeffnung": {
    h1: "Wie lange dauert eine Türöffnung in Berlin?",
    intro: "Wenn der Schlüsseldienst in 15 Minuten da ist, bedeutet das nicht, dass die Tür in 15 Minuten offen ist. Zur Anfahrt kommen die Prüfung der Zugangsberechtigung und die eigentliche Öffnungszeit hinzu. Eine nur zugefallene Tür ist oft schnell geöffnet; bei einer verriegelten oder defekten Tür kann es länger dauern.",
    published: "2026-12-18",
    sections: [
      ["1. Anfahrt: Wann ist der Monteur bei mir?", "Trust ist in Berlin rund um die Uhr erreichbar. Die übliche Anfahrt liegt bei 10–30 Minuten, abhängig von der Adresse, der Verkehrslage und der aktuellen Auftragslage. Die voraussichtliche Ankunftszeit klären wir beim Anruf. In einem Hinterhaus oder einer größeren Wohnanlage hilft es, den genauen Aufgang mitzuteilen.", "Fragen Sie konkret: Wann sind Sie voraussichtlich an meiner Adresse? Sind Sie schon unterwegs? So können Sie die Wartezeit besser einschätzen, ohne eine nicht haltbare Zeitgarantie vorauszusetzen."],
      ["2. Vor Ort: Warum beginnt die Öffnung nicht sofort?", "Zunächst muss klar sein, dass Sie zum Zugang berechtigt sind und welche Tür geöffnet werden soll. Wir prüfen deshalb den Auftrag, die Türsituation und den passenden Nachweis. Liegt Ihr Ausweis in der Wohnung, teilen Sie uns das bereits am Telefon mit, damit wir den Ablauf abstimmen können.", "Wenn die Tür anders beschaffen ist als telefonisch beschrieben, erklären wir das vor der Arbeit. Eine geänderte Leistung oder zusätzliches Material wird erst nach Preisabsprache und Zustimmung ausgeführt."],
      ["3. Öffnungszeit: Zugefallen, abgeschlossen oder defekt?", "Bei einer nur zugefallenen, nicht verriegelten Tür ist die eigentliche Öffnung häufig eine Sache weniger Minuten. Bei einer tatsächlich abgeschlossenen Tür, einer zusätzlichen Verriegelung oder einem mechanischen Defekt lässt sich die Dauer erst nach der Prüfung genauer einschätzen.", "Ein festsitzender Riegel oder ein defektes Schloss erfordert unter Umständen mehr Arbeit. Entscheidend ist, dass die passende und möglichst schonende Methode gewählt wird, statt nur auf die Uhr zu schauen."],
      ["Beispiel: In 15 Minuten da – wann bin ich wieder drin?", "Reines Rechenbeispiel, keine Messung eines Einsatzes: Angenommen, die Anfahrt dauert 15 Minuten, die Klärung vor Ort 3 Minuten und die eigentliche Öffnung 5 Minuten. Dann sind es insgesamt 23 Minuten ab der Auftragsbestätigung. Bei einem anderen Türzustand kann die Zeit deutlich abweichen.", "Auch nach der Öffnung kann Zeit hinzukommen, etwa für die Rechnung oder eine ausdrücklich beauftragte Reparatur. Wenn Sie einen Termin haben, planen Sie deshalb einen Puffer ein."],
      ["So helfen Sie, unnötige Wartezeit zu vermeiden", "Nennen Sie beim Anruf Straße, Hausnummer, Postleitzahl, Aufgang und Etage. Schildern Sie, ob die Tür zugefallen, abgeschlossen oder das Schloss defekt ist. Sagen Sie auch, wenn der Schlüssel innen steckt oder der Ausweis in der Wohnung liegt. Halten Sie das Telefon erreichbar.", "Vergleichen Sie nicht nur Ankunftszeiten, sondern auch den Gesamtpreis für die beschriebene Leistung samt Anfahrt und möglichen Zuschlägen. Fragen Sie vor der Beauftragung nach dem Festpreis."]
    ],
    source: ["https://www.verbraucherzentrale.de/wissen/vertraege-reklamation/abzocke/schluesseldienste-so-schuetzen-sie-sich-vor-ueberzogen-hohen-rechnungen-6687", "Verbraucherzentrale: Schlüsseldienste und faire Preisvereinbarungen"],
    link: ["/türöffnung-berlin-24h-notdienst/", "Türöffnung in Berlin anfragen"]
  },
  "ratgeber/schluesseldienst-preis-vor-ort": {
  "h1": "Schlüsseldienst verlangt mehr als vereinbart – was tun?",
  "intro": "Ein am Telefon verbindlich vereinbarter Festpreis für die beschriebene Leistung ist grundsätzlich bindend. Anders kann es bei einem unverbindlichen Kostenvoranschlag oder einem tatsächlich geänderten Auftrag aussehen. Klären Sie Unterschiede vor Beginn der Arbeit.",
  "sections": [
    [
      "Festpreis oder Kostenschätzung?",
      "Ein Preis ab einem bestimmten Betrag ist noch kein verbindlicher Gesamtpreis. Fragen Sie ausdrücklich, ob Anfahrt, Mehrwertsteuer und Zuschläge enthalten sind. Notieren Sie die vereinbarte Leistung und den Betrag."
    ],
    [
      "Wenn die Tür anders beschaffen ist als beschrieben",
      "Eine abgeschlossene Tür kann mehr Aufwand erfordern als eine nur zugefallene Tür. Lassen Sie sich den Unterschied erklären und einen neuen Gesamtpreis nennen, bevor Sie einem geänderten Auftrag zustimmen."
    ],
    [
      "Zusatzarbeiten nicht ungefragt akzeptieren",
      "Ein neuer Schließzylinder ist nicht automatisch Teil einer Türöffnung. Fragen Sie, warum er erforderlich ist, welche Kosten für Material und Montage entstehen und ob die Öffnung ohne Austausch möglich ist."
    ],
    [
      "Wenn die Rechnung höher ausfällt",
      "Bitten Sie um eine nachvollziehbare Aufschlüsselung und vergleichen Sie diese mit der Vereinbarung. Dokumentieren Sie Abweichungen und wenden Sie sich bei Streit an die Verbraucherzentrale oder eine Rechtsberatung. Unterschreiben Sie keine unklaren Zusatzaufträge."
    ],
    [
      "So vereinbaren wir den Preis bei Trust",
      "Nennen Sie uns Adresse, Uhrzeit und Türzustand. Wir besprechen Anfahrt und konkreten Festpreis vor der Beauftragung. Zusatzarbeiten und Material werden vor der Ausführung gesondert abgestimmt."
    ]
  ],
  "link": [
    "/ratgeber/schluesseldienst-kosten-berlin/",
    "Kostenratgeber ansehen"
  ]
},
  "ratgeber/schluesseldienst-kosten-berlin": {
    h1: "Schlüsseldienst-Kosten in Berlin verstehen",
    intro: "Die Kosten hängen vor allem von Türzustand, Uhrzeit, Anfahrt, Öffnungsmethode und vereinbartem Material ab. Dieser Ratgeber hilft Ihnen, ein telefonisches Angebot richtig einzuordnen.",
    sections: [
      ["Diese Angaben beeinflussen den Preis", "Teilen Sie mit, ob die Tür nur zugefallen oder abgeschlossen ist, ob ein Schlüssel innen steckt, welche Türart vorliegt und in welchem Berliner Bezirk Sie Hilfe benötigen."],
      ["Vor Beginn vollständig nachfragen", "Lassen Sie sich Anfahrt, Grundpreis, zeitabhängige Zuschläge und mögliche Materialkosten erklären. Ein neuer Zylinder oder Beschlag sollte nur nach ausdrücklicher Zustimmung eingebaut werden."],
      ["Preisübersicht statt Überraschungen", "Bei Trust beginnt die Türöffnung einer nur zugefallenen, nicht abgeschlossenen Tür zwischen 7 und 20 Uhr bei 59 € inklusive Mehrwertsteuer. Von 20 bis 24 Uhr sind 79 € und von 0 bis 7 Uhr 99 € veröffentlicht. Anfahrt und konkreten Gesamtpreis klären wir vor der Beauftragung am Telefon.", "Beispiel: Wenn Ihre Tür tagsüber nur zugefallen ist, fragen Sie nach dem Gesamtpreis für die Öffnung einschließlich Anfahrt. Ist sie abgeschlossen oder das Schloss defekt, kann eine andere Leistung erforderlich sein. Ein Zylinderwechsel oder weiteres Material wird nur nach Ihrer Zustimmung berechnet."]
    ],
    link: ["/schlüsseldienst-berlin-preise/", "Zur Preisübersicht"]
  },
  "ratgeber/schluessel-verloren-berlin": {
    h1: "Schlüssel verloren in Berlin – was jetzt wichtig ist",
    intro: "Nach einem Schlüsselverlust zählt zuerst die Sicherheitslage. Nicht jeder verlorene Schlüssel macht sofort einen Zylinderwechsel nötig, doch ein Bezug zur Adresse kann das Risiko erhöhen.",
    sections: [
      ["Fundorte und Ersatzschlüssel prüfen", "Gehen Sie die letzten Wege durch und klären Sie, ob eine Vertrauensperson einen Ersatzschlüssel besitzt. Bei Mietobjekten kann auch die Hausverwaltung ein sinnvoller Ansprechpartner sein."],
      ["Sicherheitsrisiko realistisch einschätzen", "Ist der Schlüssel zusammen mit Ausweis, Anschrift oder eindeutig zuordenbaren Unterlagen verloren gegangen, sollte ein Zylinderwechsel geprüft werden."],
      ["Nur passende Maßnahmen beauftragen", "Türöffnung und Zylinderwechsel sind getrennte Leistungen. Lassen Sie sich erklären, was notwendig ist, welches Material verwendet wird und welche Kosten entstehen."]
    ],
    link: ["/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/", "Schloss- und Zylinderwechsel ansehen"]
  },
  "ratgeber/tuer-zugefallen-berlin": {
    h1: "Tür zugefallen in Berlin – richtig handeln",
    intro: "Bleiben Sie ruhig und prüfen Sie zuerst, ob ein Ersatzschlüssel erreichbar ist. Eine nur zugefallene Tür unterscheidet sich technisch und preislich von einer verriegelten Tür.",
    sections: [
      ["Gewaltsame Versuche vermeiden", "Ein kurzer Gang zum Briefkasten, die Wohnungstür fällt ins Schloss und der Schlüssel steckt auf der Innenseite. In der Schönhauser Allee hatten wir genau diese Ausgangslage bei einem Einsatz. Für die Einschätzung zählt vor allem, ob die Tür tatsächlich verriegelt ist. Ein innen steckender Schlüssel allein macht einen Zylinderwechsel nicht notwendig. Wer jetzt mit Werkzeug am Beschlag hebelt, riskiert Schäden, die vorher nicht vorhanden waren. Trust prüft zunächst die Möglichkeit einer schonenden Türöffnung und bespricht notwendige Zusatzarbeiten vorab."],
      ["Woran erkenne ich, ob meine Tür zugefallen oder abgeschlossen ist?", "Wenn die Tür hinter Ihnen ins Schloss gefallen ist und niemand den Schlüssel zum Abschließen gedreht hat, ist sie in der Regel nur zugefallen. Wenn Sie unsicher sind, schildern Sie am Telefon, was passiert ist und ob innen ein Schlüssel steckt. Die Öffnung und der Preis hängen vom tatsächlichen Türzustand ab."],
      ["Was sage ich dem Schlüsseldienst, wenn ich ausgesperrt bin?", "Nennen Sie Straße, Hausnummer und Postleitzahl sowie bei Bedarf Hinterhaus, Aufgang und Etage. Sagen Sie, ob es um die Haustür oder die Wohnungstür geht. Fragen Sie vor der Beauftragung nach dem Gesamtpreis inklusive Anfahrt und der voraussichtlichen Ankunftszeit.", "Liegt Ihr Ausweis in der Wohnung, sagen Sie vorab Bescheid. Dann können wir klären, wie Sie Ihre Berechtigung vor Ort nachweisen können."]
    ],
    link: ["/leistung/öffnung-bei-zugefallenen-türen/", "Türöffnung bei zugefallener Tür"]
  }
};

const faqHeading = (slug, keyword) => {
  if (!slug) return "Häufige Fragen zum Schlüsseldienst in Berlin";
  if (priorityDistrictPages[slug]) return `Häufige Fragen zum Schlüsseldienst in ${priorityDistrictPages[slug].name}`;
  return ({
    "türöffnung-berlin-24h-notdienst": "Häufige Fragen zur Türöffnung in Berlin",
    "leistung/schlüsselnotdienst": "Häufige Fragen zum Schlüsselnotdienst in Berlin",
    "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": "Häufige Fragen zum Schlosswechsel in Berlin",
    "schlüsseldienst-berlin-preise": "Häufige Fragen zu Schlüsseldienst-Kosten"
  })[slug] || `Antworten zu ${esc(keyword)}`;
};
const faqItems = (faqs) => faqs.map(([q,a]) => `<details class="faq-item"><summary><h3>${esc(q)}</h3></summary><p>${esc(a)}</p></details>`).join("");
const faqSection = (slug, keyword, faqs) => faqs.length ? `<section class="section-soft"${!slug ? ' id="faq"' : ""}><div class="container"><div class="section-intro"><span class="eyebrow">Häufige Fragen</span><h2>${faqHeading(slug, keyword)}</h2></div><div class="faq-list">${faqItems(faqs)}</div></div></section>` : "";
const contactCta = `<section><div class="container"><div class="cta-panel"><div><h2>Hilfe vom Schlüsseldienst Berlin</h2><p>Schildern Sie Bezirk und Türsituation. Preis und Vorgehen werden vor Beginn besprochen.</p></div><div class="cta-actions"><a class="button button-primary" href="tel:${phone}">${phoneDisplay}</a><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a></div></div></div></section>`;
const internationalContactLinks = `<section class="section-soft"><div class="container"><div class="section-intro clean-intro"><h2>Türöffnung in weiteren Sprachen</h2></div><div class="area-links"><a href="/en/locksmith-berlin/" lang="en" hreflang="en">Emergency locksmith in English</a><a href="/es/cerrajero-berlin/" lang="es" hreflang="es">Cerrajero en Berlín</a><a href="/pt/chaveiro-berlim/" lang="pt-BR" hreflang="pt">Chaveiro em Berlim</a></div></div></section>`;

function guideIndexContent() {
  return `<section class="page-hero compact"><div class="container"><span class="eyebrow">Praktische Hilfe</span><h1>Ratgeber zum Schlüsseldienst in Berlin</h1><p>Verständliche Hinweise für typische Schlüsselsituationen – damit Sie Risiken, Kostenfaktoren und sinnvolle nächste Schritte besser einschätzen können.</p></div></section><section><div class="container"><div class="section-intro clean-intro"><h2>Hilfreiche Informationen für den Ernstfall</h2><p>Die Artikel erklären konkrete Situationen und führen bei Bedarf zur passenden Leistung. Sie ersetzen keine Prüfung der individuellen Tür- oder Sicherheitslage.</p></div><div class="grid-3 service-cards-clean">${Object.entries(guideArticles).map(([slug, article]) => `<a class="card service-card-clean" href="/${slug}/"><h3>${esc(article.h1)}</h3><p>${esc(article.intro)}</p><span class="card-button">Ratgeber lesen</span></a>`).join("")}</div></div></section>${contactCta}`;
}

function serviceIndexContent() {
  const services = [
    ["/türöffnung-berlin-24h-notdienst/", "Türöffnung Berlin", "Hilfe bei zugefallenen und abgeschlossenen Türen – mit Prüfung der Situation und Preisabsprache vor Beginn."],
    ["/leistung/schlüsselnotdienst/", "Schlüsselnotdienst Berlin", "Akute Hilfe bei Aussperrung, Schlüsselverlust, abgebrochenem oder innen steckendem Schlüssel."],
    ["/schlüssel-steckt-innen-tür-zu/", "Schlüssel steckt innen", "Gezielte Hilfe, wenn die Tür geschlossen ist und der Schlüssel auf der Innenseite steckt."],
    ["/leistung/öffnung-bei-zugefallenen-türen/", "Nur zugefallene Tür", "Schonende Öffnung einer nicht verriegelten Tür nach Prüfung von Tür, Schloss und Beschlag."],
    ["/leistung/öffnung-bei-abgeschlossenen-türen/", "Abgeschlossene Tür", "Fachgerechte Einschätzung einer verriegelten Tür und nachvollziehbare Erklärung des Vorgehens."],
    ["/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/", "Schloss- und Zylinderwechsel", "Passender Austausch nach Defekt, Schlüsselverlust oder Sicherheitsbedenken – Material nur nach Absprache."],
    ["/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/", "Einbruchschutz Berlin", "Beratung zu Zylinder, Schutzbeschlag, Schloss und Schließblech als abgestimmtes Sicherheitssystem."],
    ["/leistung/montage-von-sicherheitsschlösser/", "Sicherheitsschloss montieren", "Montage geeigneter Komponenten nach technischer Prüfung und transparenter Materialvereinbarung."]
  ];
  return `<section class="page-hero compact"><div class="container"><span class="eyebrow">Leistungsübersicht</span><h1>Schlüsseldienst-Leistungen in Berlin</h1><p>Trust hilft bei Türöffnungen und Schlossproblemen in ganz Berlin. Suchen Sie einen <a href="/schlüsseldienst-in-der-nähe/">Schlüsseldienst in Ihrer Nähe</a>, finden Sie dort Ihren Ortsteil. Bei einer Aussperrung erreichen Sie uns rund um die Uhr per Telefon und WhatsApp.</p></div></section><section><div class="container"><div class="section-intro clean-intro"><h2>Türöffnung, Schlosswechsel und Einbruchschutz</h2><p>Jede Leistung beginnt mit einer klaren Einschätzung. Berechtigung, Preis, mögliche Zuschläge und Material werden vor der Ausführung besprochen.</p></div><div class="grid-3 service-cards-clean">${services.map(([href, heading, text]) => `<a class="card service-card-clean" href="${href}"><h2>${esc(heading)}</h2><p>${esc(text)}</p><span class="card-button">Mehr erfahren</span></a>`).join("")}</div></div></section>${prices()}${contactCta}`;
}

const localGuides = {
  "ratgeber/tuer-zugefallen-berlin": {
    districts: ["Pankow", "Prenzlauer Berg"],
    heading: "Tür zugefallen, Schlüssel noch in der Wohnung?",
    text: "In der Schwedter Straße haben wir einer englischsprachigen Kundin die zugefallene Wohnungstür geöffnet. Wenn Sie uns schreiben, reicht für die erste Einschätzung schon die Angabe, ob Sie beim Gehen den Schlüssel gedreht haben."
  },
  "ratgeber/schluessel-verloren-berlin": {
    districts: ["Mitte", "Gesundbrunnen"],
    heading: "Fehlt nur der Schlüssel oder auch der Ausweis?",
    text: "Wenn Sie beides zusammen verloren haben, könnte ein Finder den Schlüssel Ihrer Adresse zuordnen. Sagen Sie uns das beim Anruf. Wir besprechen die Türöffnung und einen möglichen Zylinderwechsel getrennt."
  },
  "ratgeber/schluesseldienst-kosten-berlin": {
    districts: ["Wedding", "Reinickendorf"],
    heading: "Was kostet die Fahrt zu meiner Tür?",
    text: "Nennen Sie Straße, Hausnummer und Postleitzahl. Fragen Sie vor der Zusage nach der Gesamtsumme für die Öffnung einschließlich Anfahrt und möglicher Zuschläge zur gewünschten Uhrzeit."
  }
};

function localHelp(slug) {
  const guide = localGuides[slug];
  if (!guide) return "";
  const links = guide.districts.map(name =>
    `<a href="/schlüsseldienst-${name.toLowerCase().replaceAll(" ", "")}/">Schlüsseldienst ${esc(name)}</a>`);
  return `<section class="district-links"><div class="container"><div class="section-intro clean-intro"><h2>${esc(guide.heading)}</h2><p>${esc(guide.text)}</p></div><div class="area-links district-service-links">${links.join("")}<a href="/schlüsseldienst-in-der-nähe/">Andere Berliner Stadtteile</a></div></div></section>`;
}

function guideArticleContent(slug, faqs) {
  const article = guideArticles[slug];
  if (!article) return guideIndexContent();
  if (article.published) {
    return `<article><section class="page-hero compact"><div class="container"><h1>${esc(article.h1)}</h1><p class="article-meta">Veröffentlicht am <time datetime="${article.published}">${new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(article.published))}</time></p><p>${esc(article.intro)}</p></div></section><section><div class="container international-copy">${article.sections.map(([heading, ...paragraphs]) => `<section><h2>${esc(heading)}</h2>${paragraphs.map(text => `<p>${esc(text)}</p>`).join("")}</section>`).join("")}<h2>Weitere Informationen</h2><p>${article.related ? article.related.map(([href,label]) => `<a href="${esc(href)}">${esc(label)}</a>`).join(" · ") : `<a href="/schlüsseldienst-berlin-preise/">Preise für Türöffnungen</a> · <a href="/ratgeber/tuer-zugefallen-berlin/">Was tun, wenn die Tür zugefallen ist?</a> · <a href="/schlüssel-steckt-innen-tür-zu/">Schlüssel steckt innen</a>`}</p><p>${article.related ? "Weiterführende Fachinformation" : "Weiterführende Verbraucherinformation"}: <a href="${esc(article.source[0])}" rel="noopener noreferrer">${esc(article.source[1])}</a>.</p><div class="review-actions"><a class="button button-primary" href="${article.link[0]}">${esc(article.link[1])}</a><a class="button button-secondary" href="/ratgeber/">Alle Ratgeber</a></div></div></section>${contactCta}</article>`;
  }
  return `<article><section class="page-hero compact"><div class="container"><span class="eyebrow">Ratgeber</span><h1>${esc(article.h1)}</h1><p>${esc(article.intro)}</p></div></section><section><div class="container"><div class="grid-3 service-cards-clean">${article.sections.map(([heading, ...paragraphs]) => `<section class="card service-card-clean"><h2>${esc(heading)}</h2>${paragraphs.map((text) => `<p>${esc(text)}</p>`).join("")}</section>`).join("")}</div><div class="review-actions"><a class="button button-primary" href="${article.link[0]}">${esc(article.link[1])}</a><a class="button button-secondary" href="/ratgeber/">Alle Ratgeber</a></div></div></section>${localHelp(slug)}${faqSection(slug, article.h1, faqs)}${contactCta}</article>`;
}

const commercialHero = (h1, intro, priceHref = "/#preise") => `<section class="page-hero page-hero-image"><div class="container"><div class="hero-copy"><h1>${esc(h1)}</h1><p>${esc(intro)}</p>${googleReviewBadge}<div class="hero-actions"><a class="button button-primary" href="tel:${phone}">Jetzt anrufen</a><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-secondary" href="${priceHref}">Preise ansehen</a></div><ul class="hero-points"><li>Festpreis am Telefon</li><li>24/7 Türöffnung</li><li>Einbruchschutz</li></ul></div></div></section>`;

const districtHero = (h1, intro, slug) => `<section class="page-hero page-hero-image home-hero district-home-hero"><div class="container"><div class="hero-copy"><a class="home-hero-rating" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer" aria-label="Google-Bewertungen von Trust Schlüsseldienst Berlin ansehen"><span class="google-word" aria-hidden="true"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span><span class="review-stars" aria-hidden="true">★★★★★</span><span><strong>5,0</strong> Sterne</span></a><h1>${esc(h1)}</h1><p class="home-hero-intro">${esc(intro)}</p><ul class="home-hero-checks"><li>24/7 im Berliner Bezirk erreichbar</li><li>In 10–30 Minuten vor Ort, abhängig von Adresse und Verkehr</li><li>${["schlüsseldienst-franzoesisch-buchholz", "schlüsseldienst-rahnsdorf"].includes(slug) ? "Zugefallene Tür meist beschädigungsfrei" : "Zugefallene Tür ohne Beschädigung"}</li><li>Festpreis vor der Anfahrt am Telefon</li></ul><div class="hero-actions home-hero-actions"><a class="button home-call-button" href="tel:${phone}">${phoneIcon}030 40563878 anrufen</a><a class="button button-whatsapp home-whatsapp-button" href="https://wa.me/493040563878">${whatsappIcon}WhatsApp-Kontakt</a></div></div></div></section>`;

function linkedDistrictText(text, reference) {
  if (!reference) return esc(text);
  const [phrase, href] = reference;
  const index = text.indexOf(phrase);
  if (index < 0) throw new Error(`Kontextlink ohne passende Textstelle: ${phrase}`);
  return esc(text.slice(0, index)) + `<a href="${href}">${esc(phrase)}</a>` + esc(text.slice(index + phrase.length));
}

const districtAdvice = {
  "schlüsseldienst-mitte": 'Kein Schlüssel nach dem Heimweg? Hier erfahren Sie, <a href="/ratgeber/schluessel-verloren-berlin/">wann nach einem Verlust ein Zylinderwechsel sinnvoll ist</a>.',
  "schlüsseldienst-gesundbrunnen": 'Sie kommen mit einem Ersatzschlüssel hinein? Lesen Sie, <a href="/ratgeber/schluessel-verloren-berlin/">was Sie nach dem Schlüsselverlust noch klären sollten</a>.',
  "schlüsseldienst-pankow": 'Der Schlüssel liegt noch drinnen? Unser Ratgeber erklärt, <a href="/ratgeber/tuer-zugefallen-berlin/">was Sie bei einer zugefallenen Tür zuerst prüfen können</a>.',
  "schlüsseldienst-prenzlauerberg": 'Die Tür ist ins Schloss gefallen? Lesen Sie, <a href="/ratgeber/tuer-zugefallen-berlin/">welche Angaben wir für die Türöffnung brauchen</a>.',
  "schlüsseldienst-wedding": 'Sie möchten Angebote vergleichen? Prüfen Sie, <a href="/ratgeber/schluesseldienst-kosten-berlin/">welche Kosten im genannten Preis enthalten sind</a>.',
  "schlüsseldienst-reinickendorf": 'Sie brauchen nachts Hilfe? Hier erfahren Sie, <a href="/ratgeber/schluesseldienst-kosten-berlin/">wie Sie Anfahrt und Zuschläge vorab klären</a>.'
};

function priorityDistrictContent(slug, page, faqs) {
  const hero = districtHero(page.h1, page.hero);
  const intro = `<section class="district-intro"><div class="container split district-intro-grid"><div><span class="eyebrow">Trust Schlüsseldienst Berlin</span><h2>${esc(page.introTitle)}</h2>${page.intro.map((text, index) => `<p>${linkedDistrictText(text, page.introReferences?.[index])}</p>`).join("")}</div><figure class="district-photo"><img src="${page.image}?v=${version}" width="1200" height="750" alt="${esc(page.imageAlt)}" loading="lazy" decoding="async"><figcaption>${esc(page.imageCaption)}</figcaption></figure></div></section>`;
  const price = `<section id="preise" class="section-soft district-prices"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Preis vor Arbeitsbeginn</span><h2>Türöffnung ab 59 € in ${esc(page.name)}</h2><p>Die Öffnung einer nur zugefallenen Tür kostet von 07–20 Uhr ab 59 €. Alle Beträge verstehen sich inklusive Mehrwertsteuer. Anfahrt und mögliche Zusatzarbeiten werden telefonisch genannt und vor Arbeitsbeginn vereinbart.</p></div><div class="price-table-wrap"><table><thead><tr><th>Leistung</th><th>07–20 Uhr</th><th>20–00 Uhr</th><th>00–07 Uhr</th></tr></thead><tbody><tr><td>Zugefallene Tür öffnen</td><td>59 €</td><td>79 €</td><td>99 €</td></tr><tr><td>Abgeschlossene Tür öffnen</td><td>89 €</td><td>109 €</td><td>129 €</td></tr><tr><td>Zylinderwechsel</td><td>89 €</td><td>109 €</td><td>129 €</td></tr></tbody></table></div><div class="mobile-price-list"><article><h3>Zugefallene Tür</h3><p><span>07–20 Uhr</span><strong>59 €</strong></p><p><span>20–00 Uhr</span><strong>79 €</strong></p><p><span>00–07 Uhr</span><strong>99 €</strong></p></article><article><h3>Abgeschlossene Tür</h3><p><span>07–20 Uhr</span><strong>89 €</strong></p><p><span>20–00 Uhr</span><strong>109 €</strong></p><p><span>00–07 Uhr</span><strong>129 €</strong></p></article><article><h3>Zylinderwechsel</h3><p><span>07–20 Uhr</span><strong>89 €</strong></p><p><span>20–00 Uhr</span><strong>109 €</strong></p><p><span>00–07 Uhr</span><strong>129 €</strong></p></article></div><p class="fine-print">Profilzylinder, Sicherheitsbeschläge und sonstiges Material sind nur nach ausdrücklicher Absprache Bestandteil des Auftrags. Eine nur zugefallene, nicht verriegelte Tür öffnen wir ohne Beschädigung.</p></div></section>`;
  const arrival = `<section class="district-arrival"><div class="container split"><div><span class="eyebrow">Lokale Anfahrt</span><h2>${esc(page.arrivalTitle)}</h2><p>${esc(page.arrival)}</p></div><div class="card district-contact-card"><h3>Für die Anfahrt bereithalten</h3><ul class="mini-list"><li>Vollständige Adresse und Bezirk</li><li>Tür nur zugefallen oder abgeschlossen?</li><li>Steckt ein Schlüssel auf der Innenseite?</li><li>Etage, Aufgang oder Hinterhof</li></ul><a class="button button-primary" href="tel:${phone}">03040563878 anrufen</a></div></div></section>`;
  const services = `<section class="district-services"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Leistungen</span><h2>${esc(page.servicesTitle)}</h2><p>${esc(page.servicesIntro)}</p></div><div class="grid-3 service-cards-clean">${page.services.map(([heading, text], index) => `<article class="card service-card-clean"><h3>${esc(heading)}</h3><p>${linkedDistrictText(text, page.serviceReferences?.[index])}</p><a class="card-button" href="${page.serviceLinks?.[index] || (index === 0 ? "/leistung/öffnung-bei-zugefallenen-türen/" : index === 1 ? "/leistung/schlüsselnotdienst/" : "/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/")}">${esc(page.serviceLinkLabels?.[index] || "Mehr erfahren")}</a></article>`).join("")}</div></div></section>`;
  const process = `<section class="section-blue district-process"><div class="container"><div class="section-intro"><span class="eyebrow">Nachvollziehbarer Auftrag</span><h2>So läuft der Einsatz in ${esc(page.name)} ab</h2></div><div class="process-grid"><div class="process-step"><span>1</span><h3>Situation schildern</h3><p>Adresse, Türzustand, Schloss und einen innen steckenden Schlüssel telefonisch nennen.</p></div><div class="process-step"><span>2</span><h3>Preis vereinbaren</h3><p>Grundpreis, Zeitfenster, Anfahrt und erkennbare Besonderheiten vor der Anfahrt klären.</p></div><div class="process-step"><span>3</span><h3>Berechtigung nachweisen</h3><p>Ausweis zeigen oder bei einem Ausweis in der Wohnung die Identität durch Nachbarn bestätigen lassen.</p></div><div class="process-step"><span>4</span><h3>Auftrag ausführen</h3><p>Tür nach Vereinbarung öffnen; Material oder Zusatzarbeiten nur nach erneuter Zustimmung ausführen.</p></div></div></div></section>`;
  const areas = `<section class="district-areas"><div class="container split"><div><span class="eyebrow">Einsatzgebiet</span><h2>${esc(page.areasTitle)}</h2><p>${esc(page.areas)}</p>${slug === "schlüsseldienst-gesundbrunnen" ? '<h3>Türöffnung am Bärbel-Bohley-Ring</h3><p>Ein englischsprachiger Kunde hatte uns über ChatGPT gefunden. Am Bärbel-Bohley-Ring in Gesundbrunnen öffneten wir für ihn eine Tür, die nur ins Schloss gefallen war.</p><p>Wie sagt man „zugefallen“ auf Englisch? „The door shut behind me. I didn’t turn the key.“ Sie können uns den Fall direkt auf Englisch schildern. <a href="/en/locksmith-berlin/" hreflang="en" lang="en">Get help in English</a></p>' : ""}</div><div class="card seo-link-card"><h3>Hilfe in der Umgebung</h3><div class="area-links compact-links">${page.neighbors.map(([href, label]) => `<a href="${href}">Schlüsseldienst ${esc(label)}</a>`).join("")}</div></div></div></section>`;
  const experience = page.experience ? `<section class="section-soft district-experience"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Echte Google-Rückmeldung</span><h2>Kundenerfahrung aus Wedding</h2></div><blockquote class="district-review"><div aria-label="5 von 5 Sternen">★★★★★</div><p>„${esc(page.experience[1])}“</p><cite>${esc(page.experience[0])}</cite></blockquote></div></section>` : "";
  const links = `<section class="district-links"><div class="container"><div class="section-intro clean-intro"><h2>Wichtige Informationen vor Ihrem Auftrag</h2><p>${districtAdvice[slug] || ""}</p></div><div class="area-links district-service-links"><a href="/">Startseite</a><a href="/türöffnung-berlin-24h-notdienst/">Türöffnung Berlin</a><a href="/leistung/schlüsselnotdienst/">Schlüsselnotdienst</a><a href="/schlüsseldienst-berlin-preise/">Preise</a><a href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/">Schloss wechseln</a><a href="/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/">Einbruchschutz</a><a href="/schlüsseldienst-in-der-nähe/">Alle Einsatzgebiete</a><a href="#kontakt">Kontakt</a></div></div></section>`;
  const blocks = { intro, price, arrival, services, process, areas };
  const orders = {
    "schlüsseldienst-gesundbrunnen": ["intro", "price", "arrival", "services", "process", "areas"],
    "schlüsseldienst-wedding": ["intro", "arrival", "price", "services", "process", "areas"],
    "schlüsseldienst-prenzlauerberg": ["intro", "services", "arrival", "price", "process", "areas"],
    "schlüsseldienst-pankow": ["intro", "price", "services", "areas", "arrival", "process"],
    "schlüsseldienst-mitte": ["intro", "arrival", "services", "price", "process", "areas"],
    "schlüsseldienst-reinickendorf": ["intro", "services", "price", "arrival", "areas", "process"]
  };
  return `${hero}${orders[slug].map((key) => blocks[key]).join("")}${experience}${links}${faqSection(slug, `Schlüsseldienst Berlin ${page.name.replace(/^Berlin-/, "")}`, faqs)}${contactCta}`;
}

const processSection = `<section class="section-blue"><div class="container"><div class="section-intro"><span class="eyebrow">So läuft es ab</span><h2>In vier klaren Schritten wieder Zugang erhalten</h2></div><div class="process-grid"><div class="process-step"><span>1</span><h3>Situation schildern</h3><p>Bezirk, Türart und Türzustand am Telefon möglichst genau beschreiben.</p></div><div class="process-step"><span>2</span><h3>Preis klären</h3><p>Anfahrt, Leistung, Uhrzeit und mögliche Besonderheiten werden vor Beginn besprochen.</p></div><div class="process-step"><span>3</span><h3>Berechtigung prüfen</h3><p>Vor Ort prüfen wir nachvollziehbar, ob Sie zum Zugang berechtigt sind.</p></div><div class="process-step"><span>4</span><h3>Tür öffnen</h3><p>Wir wählen die zur Situation passende und möglichst schonende Methode.</p></div></div></div></section>`;

function homePrices() {
  return `<section id="preise" class="section-soft home-price-section"><div class="container"><div class="home-price-card"><div class="section-intro clean-intro"><span class="eyebrow">Klare Trust-Preise inklusive Mehrwertsteuer</span><h2>Preise für die Türöffnung bei zugefallener Tür</h2><p class="home-price-lead">Festpreis und Anfahrt werden vor dem Einsatz am Telefon vereinbart.</p></div><div class="home-door-price-grid" role="list" aria-label="Preise für eine nur zugefallene Tür"><article class="home-door-price-item" role="listitem"><span>07:00–20:00 Uhr</span><strong>59 €</strong></article><article class="home-door-price-item" role="listitem"><span>20:00–00:00 Uhr</span><strong>79 €</strong></article><article class="home-door-price-item home-door-price-item-wide" role="listitem"><span>00:00–07:00 Uhr</span><strong>99 €</strong></article></div><div class="home-price-notes"><p>Die Preise gelten für eine nur zugefallene, nicht abgeschlossene Tür. Anfahrt und Festpreis werden vor dem Einsatz am Telefon vereinbart. Bei abgeschlossenen Türen, defekten Schlössern oder zusätzlichen Arbeiten gilt der vorher telefonisch vereinbarte Preis. Profilzylinder und weiteres Material sind nicht im Türöffnungspreis enthalten und werden nur nach vorheriger Absprache berechnet.</p><p>Alle sichtbaren Preise enthalten die Mehrwertsteuer.</p><div class="home-price-actions"><a class="button button-primary" href="tel:${phone}">${phoneIcon}Jetzt anrufen</a><a class="button button-secondary" href="/schlüsseldienst-berlin-preise/">Alle Preise ansehen</a></div></div></div></div></section>`;
}

function homePageContent(faqs) {
  const heroRating = `<a class="home-hero-rating" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer" aria-label="Google-Bewertungen von Trust Schlüsseldienst Berlin ansehen"><span class="google-word" aria-hidden="true"><span>G</span><span>o</span><span>o</span><span>g</span><span>l</span><span>e</span></span><span class="review-stars" aria-hidden="true">★★★★★</span><span><strong>5,0</strong> Sterne</span></a>`;
  const hero = `<section class="page-hero page-hero-image home-hero"><div class="container"><div class="hero-copy">${heroRating}<h1><span class="home-h1-brand">Trust Schlüsseldienst Berlin</span><span class="home-h1-offer"> – Türöffnung ab 59 €</span></h1><p class="home-hero-intro">Tür zugefallen, ausgesperrt, Schlüssel verloren oder Schloss defekt? Trust Schlüsseldienst Berlin ist 24/7 erreichbar. Den Festpreis und die voraussichtliche Anfahrt vereinbaren wir vor dem Einsatz am Telefon.</p><ul class="home-hero-checks"><li>24/7 Schlüsselnotdienst in Berlin</li><li>In 10–30 Minuten vor Ort, abhängig von Adresse und Verkehr</li><li>Zugefallene Tür ohne Beschädigung</li><li>Festpreis vor der Anfahrt am Telefon</li></ul><div class="hero-actions home-hero-actions"><a class="button home-call-button" href="tel:${phone}">${phoneIcon}030 40563878 anrufen</a><a class="button button-whatsapp home-whatsapp-button" href="https://wa.me/493040563878">${whatsappIcon}WhatsApp-Kontakt</a></div></div></div></section>`;

  const afterPrice = `<section class="home-after-price" id="türsituationen"><div class="container home-after-price-grid"><article class="home-after-price-content"><span class="eyebrow">Direkte Hilfe aus Berlin</span><h2>Trust Schlüsseldienst Berlin für Türöffnung und Schlüsselnotdienst</h2><p>Eine zugefallene Wohnungstür, ein innen steckender Schlüssel oder ein defektes Schloss erfordern unterschiedliche Lösungen. Beschreiben Sie beim Anruf, ob die Tür nur ins Schloss gefallen oder abgeschlossen ist und ob sich der Schlüssel noch im Zylinder befindet. So können wir das Vorgehen, die Anfahrt und den Preis passend zu Ihrer Situation vereinbaren.</p><h3>Tür zugefallen oder ausgesperrt?</h3><p>Eine nur zugefallene Tür wurde nicht mit dem Schlüssel verriegelt. Diese Tür öffnen wir ohne Beschädigung. Tagsüber beginnt der veröffentlichte Preis bei 59 Euro inklusive Mehrwertsteuer. Weitere Einzelheiten finden Sie unter <a href="/leistung/öffnung-bei-zugefallenen-türen/">Öffnung bei zugefallener Tür</a>. Bei einer abgeschlossenen Tür werden Schloss, Zylinder und Beschlag zuerst geprüft; dafür gelten andere Preise und Methoden.</p><h3>Schlüssel steckt innen, ist verloren oder abgebrochen?</h3><p>Steckt der Schlüssel innen, ist wichtig, ob die Tür verriegelt wurde und ob außen ein Schlüsselloch vorhanden ist. Unsere Hinweise zu <a href="/schlüssel-steckt-innen-tür-zu/">Schlüssel steckt innen, Tür zu</a> erklären den passenden Ablauf. Ist ein Schlüssel im Zylinder abgebrochen, nennen Sie uns bitte, ob ein Teil herausragt. Dafür ist der <a href="/leistung/schlüsselnotdienst/#schluessel-abgebrochen">Schlüsselnotdienst bei abgebrochenem Schlüssel</a> zuständig. Ein Schloss- oder Zylinderwechsel erfolgt nur, wenn er erforderlich ist und Sie dem genannten Preis zustimmen.</p><a class="button button-secondary" href="/türöffnung-berlin-24h-notdienst/">Mehr zur Türöffnung in Berlin</a></article><aside class="home-after-price-aside" aria-label="Ablauf und Preisabsprache"><section class="card home-process-card"><h2>So läuft eine Türöffnung bei Trust ab</h2><ol class="home-process-list"><li><strong>Situation schildern</strong><span>Adresse, Bezirk und Türzustand am Telefon nennen.</span></li><li><strong>Preis und Anfahrt klären</strong><span>Festpreis und voraussichtliche Ankunft werden vor der Fahrt vereinbart.</span></li><li><strong>Berechtigung prüfen</strong><span>Ausweis oder einen anderen geeigneten Nachweis bereithalten.</span></li><li><strong>Tür öffnen</strong><span>Die Methode richtet sich nach Schloss, Verriegelung und Türzustand.</span></li><li><strong>Rechnung erhalten</strong><span>Zusätzliche Arbeiten oder Material nur nach Ihrer Zustimmung.</span></li></ol></section><section class="card home-transparency-card"><h2>Vor dem Auftrag geklärt</h2><ul class="home-transparency-list"><li>Berliner Unternehmensanschrift im Impressum</li><li>Preise inklusive Mehrwertsteuer</li><li>Material nur nach ausdrücklicher Absprache</li></ul></section></aside></div></section>`;

  const services = `<section id="leistungen"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Leistungen für Tür und Schloss</span><h2>Unsere Leistungen als Schlüsseldienst in Berlin</h2><p>Welche Arbeit sinnvoll ist, hängt vom Türzustand und vom konkreten Problem ab. Eine Türöffnung, ein Schlosswechsel und ein Materialeinbau sind getrennte Leistungen und werden auch getrennt besprochen.</p></div><div class="grid-3 home-service-grid"><article class="card service-card-clean"><h3>Türöffnung bei zugefallener Tür</h3><p>Eine nur zugefallene und nicht abgeschlossene Tür wird ohne Beschädigung geöffnet. Der Preis richtet sich nach dem Zeitfenster und beginnt tagsüber bei 59 € inklusive Mehrwertsteuer.</p><a class="card-button" href="/leistung/öffnung-bei-zugefallenen-türen/">Zugefallene Tür öffnen lassen</a></article><article class="card service-card-clean"><h3>Öffnung einer abgeschlossenen Tür</h3><p>Bei einer verriegelten Tür werden Schloss, Zylinder und Beschlag geprüft. Das geplante Vorgehen und der geltende Preis werden vor Arbeitsbeginn verständlich erklärt.</p><a class="card-button" href="/leistung/öffnung-bei-abgeschlossenen-türen/">Abgeschlossene Tür öffnen lassen</a></article><article class="card service-card-clean"><h3>Schlüsselnotdienst</h3><p>Der Schlüsselnotdienst hilft bei akuter Aussperrung, einem innen steckenden Schlüssel oder einem Problem am Schloss. Er ist 24 Stunden täglich und an sieben Tagen in der Woche erreichbar.</p><a class="card-button" href="/leistung/schlüsselnotdienst/">Zum Schlüsselnotdienst Berlin</a></article><article class="card service-card-clean"><h3>Abgebrochener oder verlorener Schlüssel</h3><p>Ein abgebrochener Schlüssel kann den Zylinder blockieren; ein verlorener Schlüssel kann ein Sicherheitsrisiko darstellen. Nach der Prüfung besprechen wir, ob eine Öffnung genügt oder ein Wechsel sinnvoll ist.</p><a class="card-button" href="/leistung/schlüsselnotdienst/#schluessel-abgebrochen">Hilfe bei Schlüsselproblemen</a></article><article class="card service-card-clean"><h3>Schlosswechsel</h3><p>Ein Schlosswechsel kann nach einem Defekt, einem Einbruchversuch oder bei einer unpassenden alten Verriegelung nötig sein. Material, Montage und Preis werden vor dem Austausch vereinbart.</p><a class="card-button" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/">Schlosswechsel in Berlin</a></article><article class="card service-card-clean"><h3>Profilzylinder und Zylinderwechsel</h3><p>Ein Profilzylinder wird nach Schlüsselverlust, Defekt oder bei einem Umzug geprüft und bei Bedarf gewechselt. Der Zylinder ist nicht im Preis einer Türöffnung enthalten und wird nur nach Zustimmung eingebaut.</p><a class="card-button" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/">Zylinderwechsel erklären lassen</a></article><article class="card service-card-clean"><h3>Defektes Schloss reparieren</h3><p>Klemmt das Schloss oder greift die Verriegelung nicht, prüfen wir zuerst die Ursache. Reparatur, Austausch und möglicherweise benötigte Teile werden vor der Ausführung besprochen.</p><a class="card-button" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/">Defektes Schloss prüfen lassen</a></article><article class="card service-card-clean"><h3>Einbruchschutz und Türsicherung</h3><p>Bei der mechanischen Sicherung müssen Zylinder, Schutzbeschlag, Schloss, Schließblech und Tür zusammenpassen. Wir besprechen geeignete Maßnahmen und den Preis vor der Montage.</p><a class="card-button" href="/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/">Einbruchschutz in Berlin</a></article></div></div></section>`;

  const damageFree = `<section class="section-soft"><div class="container split home-explanation"><div><span class="eyebrow">Klare Unterscheidung</span><h2>Zugefallene Tür ohne Beschädigung öffnen</h2><p>Eine nur zugefallene und nicht abgeschlossene Tür wird ohne Beschädigung geöffnet. Sie wurde nicht mit dem Schlüssel verriegelt, sondern ist lediglich ins Schloss gefallen. Diese Aussage gilt genau für diesen Türzustand.</p><p>Ist die Tür abgeschlossen, das Schloss defekt oder sind Bauteile bereits beschädigt, wird die Situation vor Ort geprüft. Dann hängt die Methode von Verriegelung, Zylinder, Beschlag und Tür ab. Wir behaupten deshalb nicht, dass jede verriegelte oder defekte Tür ohne Schäden geöffnet werden kann.</p><a class="button button-secondary" href="/leistung/öffnung-bei-zugefallenen-türen/">Details zur zugefallenen Tür</a></div><div><span class="eyebrow">Realistische Zeitangabe</span><h2>In 10–30 Minuten in Berlin vor Ort</h2><p>Die Anfahrt beträgt je nach Einsatzadresse und Verkehr 10 bis 30 Minuten. Tageszeit, Baustellen und Auftragslage können die Fahrzeit verändern. Die Spanne ist keine starre Garantie.</p><p>Beim Anruf prüfen wir, von wo die Anfahrt erfolgt, und nennen die voraussichtliche Zeit für Ihre Adresse. So wissen Sie vor der Beauftragung, wann mit der Ankunft zu rechnen ist und welche Anfahrt vereinbart wurde.</p><a class="button button-secondary" href="/schlüsseldienst-in-der-nähe/">Schlüsseldienst in der Nähe finden</a></div></div></section>`;

  const reasons = `<section><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">Vor dem Auftrag geklärt</span><h2>Warum Kunden Trust Schlüsseldienst Berlin anrufen</h2><p>Sie erreichen uns direkt telefonisch. Anfahrtszeit und vereinbarter Preis stehen vor dem Auftrag fest.</p></div><div class="home-benefit-grid"><div class="card"><h3>Preis und Anfahrt</h3><ul class="mini-list"><li>Türöffnung einer zugefallenen Tür ab 59 €</li><li>Festpreis für den konkreten Auftrag am Telefon</li><li>Anfahrt wird vor der Beauftragung genannt</li><li>Alle Tabellenpreise inklusive Mehrwertsteuer</li></ul></div><div class="card"><h3>Ausführung und Material</h3><ul class="mini-list"><li>Zugefallene, nicht abgeschlossene Tür ohne Beschädigung</li><li>Material nur nach ausdrücklicher Absprache</li><li>Keine automatische Berechnung eines Profilzylinders</li><li>Vorgehen wird vor Arbeitsbeginn erklärt</li></ul></div><div class="card"><h3>Erreichbarkeit und Prüfung</h3><ul class="mini-list"><li>24 Stunden täglich direkt erreichbar</li><li>Voraussichtliche Anfahrt 10 bis 30 Minuten</li><li>Berechtigungsprüfung durch Ausweis oder Bestätigung</li><li>5,0 Sterne auf Google</li></ul></div></div></div></section>`;

  const security = `<section class="section-soft"><div class="container split home-security"><div><span class="eyebrow">Geplante Arbeiten</span><h2>Schlosswechsel und Einbruchschutz in Berlin</h2><p>Ein Schloss- oder Zylinderwechsel kann sinnvoll sein, wenn ein Schlüssel verloren wurde und einer Adresse zugeordnet werden kann, wenn der Zylinder defekt ist, nach einem Umzug oder nach einem Einbruchversuch. Auch veraltete Beschläge und eine schwache mechanische Türsicherung können Anlass für eine Prüfung sein.</p><p>Der Preis einer Türöffnung umfasst nicht automatisch einen neuen Profilzylinder, ein Schloss oder einen Beschlag. Vor einer Montage erklären wir, welche Teile benötigt werden, was die Arbeit kostet und ob eine Reparatur als Alternative möglich ist. Erst nach Ihrer Zustimmung wird Material eingebaut.</p><div class="hero-actions"><a class="button button-secondary" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/">Schlosswechsel Berlin</a><a class="button button-secondary" href="/leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi/">Einbruchschutz Berlin</a></div></div><div class="card"><h3>Kontakt und Unternehmensadresse</h3><p><strong>Trust Schlüsseldienst Berlin</strong><br>Ramlerstr. 2a<br>13355 Berlin</p><p><a href="tel:${phone}">${phoneDisplay}</a><br><a href="mailto:${email}">${email}</a></p><a class="button button-primary" href="/#kontakt">Kontakt zum Schlüsseldienst</a></div></div></section>`;

  return `${hero}${homePrices()}${afterPrice}${services}${damageFree}${districts(true)}${reasons}${reviewsSection("")}${security}${faqSection("", "Schlüsseldienst Berlin", faqs)}${internationalContactLinks}${contactCta}`;
}

function emergencyServiceContent(faqs) {
  return `${commercialHero("Schlüsselnotdienst Berlin", "Akut ausgesperrt, Schlüssel verloren oder Schlüssel abgebrochen? Der Trust Schlüsselnotdienst Berlin ist 24/7 erreichbar. Wir klären Türzustand, Berechtigung und Preis vor Beginn.", "/schlüsseldienst-berlin-preise/")}<section><div class="container"><div class="section-intro clean-intro"><h2>24/7 Hilfe bei akuten Schlüsselfällen</h2><p>Beschreiben Sie am Telefon genau, was passiert ist. Je nach Türzustand, Schloss und Schlüsselproblem unterscheidet sich das notwendige Vorgehen.</p></div><div class="grid-3 service-cards-clean"><a class="card service-card-clean" href="/leistung/öffnung-bei-zugefallenen-türen/"><h3>Tür nur zugefallen</h3><p>Die Tür ist ins Schloss gefallen, wurde aber nicht mit dem Schlüssel verriegelt. Diese Situation lässt sich häufig schonender lösen.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/leistung/öffnung-bei-abgeschlossenen-türen/"><h3>Tür abgeschlossen</h3><p>Bei einer verriegelten Tür prüfen wir Schloss, Zylinder und Beschlag und erklären das geeignete Vorgehen vor Beginn.</p><span class="card-button">Mehr erfahren</span></a><div class="card service-card-clean" id="schluessel-abgebrochen"><h3>Schlüssel verloren oder abgebrochen</h3><p>Wir prüfen, ob eine Türöffnung genügt oder ob wegen Defekt oder Sicherheitsrisiko weitere Arbeiten sinnvoll sind. Ein Austausch erfolgt nur nach Absprache.</p><a class="card-button" href="/ratgeber/schluessel-verloren-berlin/">Hinweise lesen</a></div></div></div></section><section class="section-soft"><div class="container split"><div><h2>Zugefallen oder abgeschlossen?</h2><p>Eine zugefallene Tür ist nicht verriegelt. Eine abgeschlossene Tür wurde mit dem Schlüssel zugesperrt. Diese Unterscheidung beeinflusst Methode, Aufwand und mögliche Kosten. Teilen Sie uns den Zustand bereits am Telefon mit.</p><a class="button button-secondary" href="/türöffnung-berlin-24h-notdienst/">Türöffnung Berlin</a></div><div class="card"><h3>Berechtigungsprüfung</h3><p>Vor einer Öffnung muss nachvollziehbar sein, dass Sie zum Zugang berechtigt sind. Liegt der Ausweis in der Wohnung, kann die Prüfung nach der Öffnung ergänzt werden.</p><a class="button button-secondary" href="/schlüsseldienst-berlin-preise/">Preise und Zuschläge</a></div></div></section>${processSection}${prices()}<section><div class="container"><div class="section-intro clean-intro"><h2>Preis, Material und Zusatzarbeiten</h2><p>Der veröffentlichte Preis richtet sich nach Türzustand und Zeitfenster. Material, ein notwendiger Zylinderwechsel oder andere Zusatzarbeiten sind nicht automatisch enthalten und werden nur nach Prüfung und Ihrer Zustimmung ausgeführt.</p></div></div></section>${priorityDistrictLinks()}${faqSection("leistung/schlüsselnotdienst", "Schlüsselnotdienst Berlin", faqs)}${contactCta}`;
}

function doorOpeningContent(faqs) {
  return `${commercialHero("Türöffnung Berlin", "Tür zu, Schlüssel nicht erreichbar oder im Schloss abgebrochen? Bei einer Türöffnung in Berlin klären wir Situation, Berechtigung, Preis und mögliche Zusatzarbeiten vor Beginn.", "/schlüsseldienst-berlin-preise/")}<section><div class="container"><div class="section-intro clean-intro"><h2>Welche Türsituation liegt vor?</h2><p>Die genaue Ausgangslage entscheidet über Methode und Aufwand. Wählen Sie den Fall, der Ihrer Situation am nächsten kommt.</p></div><div class="grid-3 service-cards-clean"><a class="card service-card-clean" href="/leistung/öffnung-bei-zugefallenen-türen/"><h3>Tür zugefallen</h3><p>Die Tür ist ins Schloss gefallen, aber nicht abgeschlossen.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/leistung/öffnung-bei-abgeschlossenen-türen/"><h3>Tür abgeschlossen</h3><p>Die Tür wurde mit dem Schlüssel verriegelt.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/schlüssel-steckt-innen-tür-zu/"><h3>Schlüssel steckt innen</h3><p>Der Schlüssel steckt auf der Innenseite und die Tür ist geschlossen.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/leistung/schlüsselnotdienst/#schluessel-abgebrochen"><h3>Schlüssel abgebrochen</h3><p>Ein Teil des Schlüssels steckt im Schloss oder Zylinder.</p><span class="card-button">Zum Schlüsselnotdienst</span></a></div></div></section>${processSection}<section class="section-soft"><div class="container split"><div><h2>Berechtigung vor der Türöffnung</h2><p>Wir öffnen nur, wenn die Zugangsberechtigung nachvollziehbar ist. Halten Sie einen Ausweis, Mietvertrag oder eine andere geeignete Bestätigung bereit. Befindet sich der Nachweis in der Wohnung, kann er direkt nach der Öffnung geprüft werden.</p></div><div class="card"><h3>Akuter Notfall?</h3><p>Der Schlüsselnotdienst ist rund um die Uhr für akute Aussperrungen und Schlüsselprobleme erreichbar.</p><a class="button button-secondary" href="/leistung/schlüsselnotdienst/">Schlüsselnotdienst Berlin</a></div></div></section>${prices()}<section><div class="container"><div class="section-intro clean-intro"><h2>Material und mögliche Zusatzarbeiten</h2><p>Eine Türöffnung und ein Schloss- oder Zylinderwechsel sind getrennte Leistungen. Falls Material oder zusätzliche Arbeit erforderlich ist, erklären wir Grund und Kosten vor der Ausführung. Ohne Ihre Zustimmung erfolgt kein Austausch.</p><a class="button button-secondary" href="/schlüsseldienst-berlin-preise/">Alle Preise ansehen</a></div></div></section>${priorityDistrictLinks()}${faqSection("türöffnung-berlin-24h-notdienst", "Türöffnung Berlin", faqs)}${internationalContactLinks}${contactCta}`;
}

const hreflangTags = () => {
  const alternates = alternateLanguages.flatMap(([code, href]) =>
    (code === "pt-BR" ? [code, "pt"] : [code]).map((language) => `<link rel="alternate" hreflang="${language}" href="${site}${href}">`)
  );
  return `${alternates.join("")}<link rel="alternate" hreflang="x-default" href="${site}/">`;
};

const openGraphTags = ({ title, description, ogLocale }, url, includeTwitterDetails = false) => `<meta property="og:type" content="website"><meta property="og:site_name" content="Trust Schlüsseldienst Berlin"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="${ogLocale}"><meta property="og:image" content="${site}/assets/images/hero-schloss.jpg"><meta name="twitter:card" content="summary_large_image">${includeTwitterDetails ? `<meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${site}/assets/images/hero-schloss.jpg">` : ""}`;

function internationalSchema(slug, config) {
  const url = routeUrl(slug);
  const breadcrumbId = `${url}#breadcrumb`;
  const graph = [
    businessEntity(),
    websiteEntity(),
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: config.title,
      description: config.description,
      inLanguage: config.lang,
      isPartOf: { "@id": websiteId },
      about: { "@id": businessId },
      breadcrumb: { "@id": breadcrumbId },
      mainEntity: { "@id": `${url}#service` }
    },
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: config.nav.home, item: `${site}/` },
        { "@type": "ListItem", position: 2, name: config.h1, item: url }
      ]
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: config.h1,
      description: config.description,
      url,
      serviceType: config.h1,
      provider: { "@id": businessId },
      areaServed: { "@type": "AdministrativeArea", name: "Berlin" }
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: config.lang,
      mainEntity: config.faqs.map(([question, answer]) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    }
  ];
  return `<script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":graph})}</script>`;
}

const localizedCards = (items) => items.map(([heading, text]) => `<article class="card service-card-clean"><h3>${esc(heading)}</h3><p>${esc(text)}</p></article>`).join("");

function internationalPrices(config) {
  const [serviceLabel, ...timeLabels] = config.priceTable.columns;
  const desktopRows = config.priceTable.rows.map(([service, ...prices]) => `<tr><td>${esc(service)}</td>${prices.map((price) => `<td>${esc(price)}</td>`).join("")}</tr>`).join("");
  const mobileRows = config.priceTable.rows.map(([service, ...prices]) => `<article><h3>${esc(service)}</h3>${prices.map((price, index) => `<p><span>${esc(timeLabels[index])}</span><strong>${esc(price)}</strong></p>`).join("")}</article>`).join("");
  return `<section id="prices" class="section-soft international-price-section"><div class="container"><div class="section-intro clean-intro"><span class="eyebrow">${esc(config.priceTable.eyebrow)}</span><h2>${esc(config.priceTitle)}</h2><p>${esc(config.priceIntro)}</p></div><div class="international-price-layout"><div><div class="price-table-wrap"><table><thead><tr><th>${esc(serviceLabel)}</th>${timeLabels.map((label) => `<th>${esc(label)}</th>`).join("")}</tr></thead><tbody>${desktopRows}</tbody></table></div><div class="mobile-price-list">${mobileRows}</div></div><aside class="card international-price-points"><ul>${config.pricePoints.map((point) => `<li>${esc(point)}</li>`).join("")}</ul></aside></div><p class="fine-print">${esc(config.priceTable.finePrint)}</p></div></section>`;
}

const publishedInternationalReviews = [
  ["Christoph Eder", "Super nett, schnell da und macht auch am Wochenende einen total fairen Preis!"],
  ["Himanshu Dubey", "Bilal is very prompt and kind. He came within 20 mins late in the evening to help open the door. Thanks again."],
  ["Bianca E", "Super unkompliziert, freundlich und fairer Preis!"]
];

function internationalReviewsSection(config) {
  return `<section class="international-reviews section-soft"><div class="container"><div class="section-intro clean-intro"><h2>${esc(config.reviewsTitle)}</h2><p>${esc(config.reviewsIntro)}</p></div><div class="international-review-grid">${publishedInternationalReviews.map(([name, text]) => `<article class="card international-review-card"><div class="review-stars" aria-label="${esc(config.reviewAria)}">★★★★★</div><blockquote>${esc(text)}</blockquote><cite>${esc(name)}</cite></article>`).join("")}</div><p class="international-review-link"><a class="button button-secondary" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer">${esc(config.reviewLink)}</a></p></div></section>`;
}

function internationalGuideLinks(config) {
  const links = Object.entries(internationalGuides).filter(([, guide]) => internationalPages[guide.parent] === config);
  if (!links.length) return "";
  return `<section class="section-soft"><div class="container international-copy"><h2>${esc(({en:"Practical locksmith guides for Berlin",es:"Guías de cerrajería y acceso en Berlín","pt-BR":"Guias de chaveiro e serralheiro em Berlim"})[config.lang] || links[0][1].guideHeading)}</h2><ul>${links.map(([slug, guide]) => `<li><a href="/${slug}/">${esc(guide.h1)}</a></li>`).join("")}</ul></div></section>`;
}

function renderInternationalGuide(slug, guide) {
  const config = internationalPages[guide.parent];
  const url = routeUrl(slug);
  const parent = `/${guide.parent}/`;
  const breadcrumbId = `${url}#breadcrumb`;
  const graph = [
    businessEntity(), websiteEntity(),
    {"@type":"WebPage", "@id":`${url}#webpage`, url, name:guide.title, description:guide.description, inLanguage:config.lang, isPartOf:{"@id":websiteId}, about:{"@id":businessId}, breadcrumb:{"@id":breadcrumbId}, mainEntity:{"@id":`${url}#article`}},
    {"@type":"BreadcrumbList", "@id":breadcrumbId, itemListElement:[{"@type":"ListItem",position:1,name:guide.back,item:routeUrl(guide.parent)},{"@type":"ListItem",position:2,name:guide.h1,item:url}]},
    {"@type":"BlogPosting","@id":`${url}#article`,headline:guide.h1,description:guide.description,inLanguage:config.lang,datePublished:guide.published,dateModified:guide.published,author:{"@id":businessId},publisher:{"@id":businessId},mainEntityOfPage:{"@id":`${url}#webpage`}}
  ];
  const navigation = headerFor(config, guide.parent).replaceAll('href="#', `href="${parent}#`);
  const pageFooter = footerFor(config).replaceAll('href="#', `href="${parent}#`);
  const date = new Intl.DateTimeFormat(config.lang, {dateStyle:"long",timeZone:"UTC"}).format(new Date(guide.published));
  const content = `<article><section class="page-hero compact"><div class="container"><p>${esc(guide.label)}</p><h1>${esc(guide.h1)}</h1><p class="article-meta"><time datetime="${guide.published}">${esc(date)}</time> · Trust Schlüsseldienst Berlin</p><p>${esc(guide.intro)}</p></div></section><section><div class="container international-copy">${guide.sections.map(([heading,...paragraphs])=>`<section><h2>${esc(heading)}</h2>${paragraphs.map(p=>`<p>${esc(p)}</p>`).join("")}</section>`).join("")}<h2>${esc(guide.sourceLabel)}</h2><ul>${guide.sources.map(([label,href])=>`<li><a href="${esc(href)}" rel="noopener noreferrer">${esc(label)}</a></li>`).join("")}</ul><p><a href="${parent}">${esc(guide.back)}</a> · <a href="${parent}#prices">${esc(config.nav.prices)}</a></p>${guide.related ? `<p><a href="${esc(guide.related[1])}">${esc(guide.related[0])}</a></p>` : ""}</div></section><section><div class="container"><div class="cta-panel"><div><h2>${esc(config.ctaTitle)}</h2><p>${esc(config.ctaText)}</p></div><div class="cta-actions"><a class="button button-primary" href="${internationalPhone}">${schemaPhone}</a><a class="button button-whatsapp" href="${internationalWhatsApp(config)}">${esc(config.whatsapp.buttonText ?? "WhatsApp")}</a></div></div></div></section></article>`;
  return `<!doctype html><html lang="${config.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(guide.title)}</title><meta name="description" content="${esc(guide.description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${url}">${openGraphTags({...guide,ogLocale:config.ogLocale},url,true).replace('content="website"','content="article"')}<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/styles.css?v=${styleVersion}"><script type="application/ld+json">${JSON.stringify({"@context":"https://schema.org","@graph":graph})}</script></head><body class="international-page">${navigation}<main><nav class="breadcrumb" aria-label="${esc(config.nav.home)}"><div class="container"><a href="${parent}">${esc(guide.back)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(guide.h1)}</span></div></nav>${content}</main>${pageFooter}<script src="/assets/js/main.js?v=${version}" defer></script></body></html>`;
}

function internationalContent(config) {
  const ratingText = config.hreflang === "en" ? "5.0 stars" : config.hreflang === "es" ? "5,0 estrellas" : "5,0 estrelas";
  const whatsapp = internationalWhatsApp(config);
  const contactCard = `<aside class="card international-call-card"><h3>${esc(config.whatsapp.title)}</h3><ul>${config.whatsapp.details.map((detail) => `<li>${esc(detail)}</li>`).join("")}</ul>${config.contactExtra || ""}</aside>`;
  return `<section class="page-hero page-hero-image international-hero"><div class="container"><div class="hero-copy"><a class="international-hero-rating" href="${googleReviewUrl}" target="_blank" rel="noopener noreferrer"><span class="google-word">Google</span><span class="review-stars" aria-hidden="true">★★★★★</span><span>${esc(ratingText)}</span></a><h1>${esc(config.h1)}</h1><p class="international-hero-lead">${esc(config.hero)}</p><ul class="international-hero-facts">${config.heroFacts.map((fact) => `<li>${esc(fact)}</li>`).join("")}</ul><a class="hero-phone" href="${internationalPhone}">${schemaPhone}</a><div class="hero-actions"><a class="button button-primary" href="${internationalPhone}">${phoneIcon}${esc(config.nav.call)}</a><a class="button button-whatsapp" href="${whatsapp}" aria-label="${esc(config.whatsapp.label)}">${whatsappIcon}${esc(config.whatsapp.buttonText ?? "WhatsApp")}</a></div></div></div></section>${internationalPrices(config)}<section class="international-quick"><div class="container international-copy-layout"><div><h2>${esc(config.quickTitle)}</h2>${config.quickParagraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}</div>${contactCard}</div></section><section class="international-trust section-soft"><div class="container"><div class="section-intro clean-intro"><h2>${esc(config.trustTitle)}</h2><p>${esc(config.trustIntro)}</p></div><div class="grid-3 service-cards-clean">${localizedCards(config.trust)}</div></div></section><section id="situations"><div class="container"><div class="section-intro clean-intro"><h2>${esc(config.situationsTitle)}</h2><p>${esc(config.situationsIntro)}</p></div><div class="grid-3 service-cards-clean">${localizedCards(config.situations)}</div></div></section><section id="process" class="section-blue"><div class="container"><div class="section-intro"><h2>${esc(config.processTitle)}</h2></div><div class="process-grid international-process">${config.process.map(([heading, text], index) => `<div class="process-step"><span>${index + 1}</span><h3>${esc(heading)}</h3><p>${esc(text)}</p></div>`).join("")}</div></div></section><section id="services"><div class="container"><div class="section-intro clean-intro"><h2>${esc(config.servicesTitle)}</h2><p>${esc(config.servicesIntro)}</p></div><div class="grid-3 service-cards-clean">${localizedCards(config.services)}</div></div></section><section class="section-soft"><div class="container international-copy-layout"><div><h2>${esc(config.areasTitle)}</h2>${config.areas.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}</div><aside class="card international-area-card"><strong>${esc(config.areaLabel)}</strong><p>Wedding · Gesundbrunnen · Mitte · Prenzlauer Berg · Pankow · Reinickendorf · Weißensee</p></aside></div></section><section><div class="container international-copy"><h2>${esc(config.visitorsTitle)}</h2>${config.visitorsParagraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}${config.lang === "en" ? '<h3>Which door do you need us to open?</h3><p>We opened a door that had fallen shut for a customer who spoke English in <a href="/schlüsseldienst-gesundbrunnen/" lang="de" hreflang="de">Gesundbrunnen</a>. In a building with several entrances, it helps to tell us which door is shut. For example, “I can get into the building, but I’m locked out of my room.” If you’re outside the main entrance, let us know where to meet you.</p>' : ""}</div></section>${internationalGuideLinks(config)}${internationalReviewsSection(config)}<section id="faq"><div class="container"><div class="section-intro clean-intro"><h2>${esc(config.faqTitle)}</h2></div><div class="faq-list">${config.faqs.map(([question, answer]) => `<details class="faq-item"><summary><h3>${esc(question)}</h3></summary><p>${esc(answer)}</p></details>`).join("")}</div></div></section><section><div class="container"><div class="cta-panel"><div><h2>${esc(config.ctaTitle)}</h2><p>${esc(config.ctaText)}</p></div><div class="cta-actions"><a class="button button-primary" href="${internationalPhone}">${phoneIcon}${schemaPhone}</a><a class="button button-whatsapp" href="${whatsapp}" aria-label="${esc(config.whatsapp.label)}">${whatsappIcon}${esc(config.whatsapp.buttonText ?? "WhatsApp")}</a></div></div></div></section>`;
}

function renderInternational(slug, config) {
  const url = routeUrl(slug);
  return `<!doctype html><html lang="${config.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(config.title)}</title><meta name="description" content="${esc(config.description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${url}">${hreflangTags()}${openGraphTags(config, url, true)}<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/styles.css?v=${styleVersion}">${heroPreloads}${internationalSchema(slug, config)}</head><body class="international-page">${headerFor(config, slug)}<main><nav class="breadcrumb" aria-label="${esc(config.nav.home)}"><div class="container"><a href="/">${esc(config.nav.home)}</a><span aria-hidden="true">›</span><span aria-current="page">${esc(config.h1)}</span></div></nav>${internationalContent(config)}</main>${footerFor(config)}<script src="/assets/js/main.js?v=${version}" defer></script></body></html>`;
}

function transitionPage(slug, target) {
  const targetUrl = routeUrl(target);
  const label = target ? keywordFor(target) : "Schlüsseldienst Berlin";
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(label)} | Seite zusammengeführt</title><meta name="description" content="Diese frühere URL wurde mit der aktuellen Hauptseite zu ${esc(label)} zusammengeführt."><meta name="robots" content="index,follow"><link rel="canonical" href="${targetUrl}"><meta http-equiv="refresh" content="0; url=${targetUrl}"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/styles.css?v=${version}"></head><body>${header}<main><section class="page-hero compact"><div class="container"><span class="eyebrow">Aktuelle Seite</span><h1>Diese Seite wurde zusammengeführt</h1><p>Die vollständigen und aktuellen Informationen finden Sie unter der bevorzugten URL.</p><a class="button button-primary" href="${targetUrl}">Weiter zu ${esc(label)}</a></div></section></main>${footer}<script src="/assets/js/main.js?v=${version}" defer></script></body></html>`;
}

function htmlSitemapContent() {
  const canonicalPages = allIndexes.filter((route) => route !== "sitemap" && !canonicalRoutes.has(route));
  const languagePages = canonicalPages.filter((route) => internationalSlugs.includes(route) || internationalGuides[route]);
  const districtPages = canonicalPages.filter((route) => route.startsWith("schlüsseldienst-") && !["schlüsseldienst-berlin-preise", "schlüsseldienst-in-der-nähe"].includes(route));
  const guidePages = canonicalPages.filter((route) => route === "ratgeber" || route.startsWith("ratgeber/"));
  const servicePages = canonicalPages.filter((route) => route === "leistung" || route.startsWith("leistung/") || ["schlüsseldienst-berlin-preise", "schlüsseldienst-in-der-nähe", "türöffnung-berlin-24h-notdienst", "schlüssel-steckt-innen-tür-zu"].includes(route));
  const assigned = new Set([...languagePages, ...districtPages, ...guidePages, ...servicePages]);
  const otherPages = canonicalPages.filter((route) => !assigned.has(route));
  const list = (routes) => `<ul class="sitemap-list">${routes.sort((a, b) => keywordFor(a).localeCompare(keywordFor(b), "de")).map((route) => `<li><a href="/${route}/">${esc(internationalPages[route]?.h1 || internationalGuides[route]?.h1 || keywordFor(route))}</a></li>`).join("")}</ul>`;
  return `<section class="page-hero compact sitemap-hero"><div class="container"><h1>Sitemap</h1><p>Hier finden Sie alle wichtigen, indexierbaren Seiten von Trust Schlüsseldienst Berlin. Frühere oder zusammengeführte URLs werden nicht aufgeführt.</p></div></section><section><div class="container html-sitemap-grid"><article class="card"><h2>Startseite und Kontakt</h2><ul class="sitemap-list"><li><a href="/">Trust Schlüsseldienst Berlin</a></li></ul>${list(otherPages)}</article><article class="card"><h2>Leistungen und Preise</h2>${list(servicePages)}</article><article class="card"><h2>Berliner Bezirke</h2>${list(districtPages)}</article><article class="card"><h2>Ratgeber</h2>${list(guidePages)}</article><article class="card"><h2>International</h2>${list(languagePages)}</article></div></section>`;
}

function renderSitemap() {
  const slug = "sitemap";
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titleFor(slug))}</title><meta name="description" content="${esc(descriptionFor(slug))}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${routeUrl(slug)}"><link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/styles.css?v=${styleVersion}">${schema(slug, keywordFor(slug), [])}</head><body>${header}<main><div class="breadcrumb"><div class="container"><a href="/">Startseite</a><span>›</span><span>Sitemap</span></div></div>${htmlSitemapContent()}</main>${footer}<script src="/assets/js/main.js?v=${version}" defer></script></body></html>`;
}

function render(slug) {
  if (internationalGuides[slug]) return renderInternationalGuide(slug, internationalGuides[slug]);
  if (internationalPages[slug]) return renderInternational(slug, internationalPages[slug]);
  if (canonicalRoutes.has(slug)) return transitionPage(slug, canonicalRoutes.get(slug));
  if (slug === "sitemap") return renderSitemap();
  const keyword = keywordFor(slug);
  const faqs = faq(slug);
  const pageType = pageTypeFor(slug);
  const isLegal = slug === "impressum" || slug === "impressum.html";
  const district = slug.startsWith("schlüsseldienst-") ? districtNames[slug.slice(16)] : null;
  const intro = district ? `${keyword} hilft bei zugefallenen und abgeschlossenen Türen, Schlüsselverlust sowie Schloss- und Zylinderwechsel. Wir klären Situation, Legitimation, Anfahrt und Preis, bevor die Arbeit beginnt.` : slug === "schlüsseldienst-berlin-preise" ? "Hier finden Sie die veröffentlichten Preise für Türöffnung und Zylinderwechsel. Türzustand und Zeitfenster bestimmen den Arbeitsbetrag. Den konkreten Gesamtpreis einschließlich Anfahrt und gegebenenfalls Material vereinbaren wir vor dem Auftrag." : slug.includes("schlosswechsel") ? "Wir prüfen Schloss und Schließzylinder und wechseln passende Bauteile nach Defekt oder Schlüsselverlust mit Sicherheitsrisiko. Material, Montage und Anfahrt werden vor dem Einbau besprochen. Ein Schlosswechsel ist eine andere Leistung als eine Türöffnung." : `Trust ${keyword} hilft bei Türöffnungen, Schlosswechsel, Zylinderwechsel und akuten Schlüsselfällen. Vor Beginn klären wir die Situation, Ihre Berechtigung, den Preis und das passende Vorgehen.`;
  const seoIntro = `<section class="seo-welcome"><div class="container"><h2>Willkommen bei Trust Schlüsseldienst Berlin</h2><p>Sie brauchen schnell Hilfe, weil Ihre Tür zugefallen ist, der Schlüssel innen steckt oder das Schloss klemmt? Trust Schlüsseldienst Berlin ist 24/7 erreichbar. Wir klären vor Beginn der Arbeit die Türsituation, Ihre Berechtigung und den Preis – transparent und ohne versteckte Kosten.</p></div></section>`;
  const standardHero = district ? districtHero(keyword, intro, slug) : `<section class="page-hero page-hero-image"><div class="container"><div class="hero-copy"><h1>${headingHtml(keyword)}</h1><p>${esc(intro)}</p>${googleReviewBadge}<div class="hero-actions"><a class="button button-primary" href="tel:${phone}">Jetzt anrufen</a><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-secondary" href="/#preise">Preise ansehen</a></div><ul class="hero-points"><li>Festpreis am Telefon</li><li>24/7 Türöffnung</li><li>Einbruchschutz</li></ul></div></div></section>`;
  const main = !slug ? homePageContent(faqs) : priorityDistrictPages[slug] ? priorityDistrictContent(slug, priorityDistrictPages[slug], faqs) : slug === "schlüsseldienst-in-der-nähe" ? serviceAreaHubContent(faqs) : district ? standardDistrictContent(slug, keyword, district, intro, faqs) : slug === "leistung/schlüsselnotdienst" ? emergencyServiceContent(faqs) : slug === "türöffnung-berlin-24h-notdienst" ? doorOpeningContent(faqs) : pageType === "guide-index" ? guideIndexContent() + faqSection(slug, keyword, faqs) : pageType === "guide" ? guideArticleContent(slug, faqs) : pageType === "service-index" ? serviceIndexContent() + faqSection(slug, keyword, faqs) : isLegal ? `<section class="page-hero compact"><div class="container"><span class="eyebrow">Rechtliche Angaben</span><h1>Impressum</h1></div></section><section><div class="container"><div class="card legal-card"><h2>Anbieterkennzeichnung</h2><p><strong>Trust B&M Service UG (haftungsbeschränkt)</strong><br>Inhaber: Bilal Sleiman<br>${streetAddress}<br>13355 Berlin</p><p>Handelsregister: HRB 288982 B</p><p>Telefon: <a href="tel:${phone}">${phoneDisplay}</a><br>E-Mail: <a href="mailto:${email}">${email}</a></p></div></div></section>` : `${standardHero}${seoIntro}${intentBlock(slug, keyword, district)}<section><div class="container"><div class="section-intro clean-intro"><h2>Professionelle Hilfe rund um Tür, Schloss und Sicherheit</h2><p>Jeder Einsatz beginnt mit einer klaren Einschätzung. Zusatzarbeiten oder Material erfolgen nur nach Absprache.</p></div><div class="grid-3 service-cards-clean"><a class="card service-card-clean" href="/leistung/öffnung-bei-zugefallenen-türen/"><h3>Zugefallene Tür</h3><p>Wenn die Wohnungstür nur zugefallen ist, prüfen wir die Türsituation und öffnen möglichst schonend. Trust Schlüsseldienst Berlin erklärt Preis, Anfahrt und Vorgehen vor Beginn transparent.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/leistung/öffnung-bei-abgeschlossenen-türen/"><h3>Abgeschlossene Tür</h3><p>Bei abgeschlossener Tür analysieren wir Schloss, Zylinder und Beschlag sorgfältig. Sie erhalten vor der Arbeit eine klare Einschätzung, damit die Öffnung fair und nachvollziehbar bleibt.</p><span class="card-button">Mehr erfahren</span></a><a class="card service-card-clean" href="/leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln/"><h3>Schloss- & Zylinderwechsel</h3><p>Nach Schlüsselverlust, Defekt oder Sicherheitsbedenken wechseln wir Zylinder und Schlösser nur nach Absprache. Material, Aufwand und Kosten werden vorher verständlich erklärt.</p><span class="card-button">Mehr erfahren</span></a></div></div></section><section class="section-blue"><div class="container"><div class="section-intro"><span class="eyebrow">So läuft es ab</span><h2>In vier klaren Schritten wieder Zugang erhalten</h2></div><div class="process-grid"><div class="process-step"><span>1</span><h3>Situation schildern</h3><p>Bezirk, Türart und ob die Tür zugefallen oder abgeschlossen ist.</p></div><div class="process-step"><span>2</span><h3>Preis klären</h3><p>Anfahrt, Leistung, Uhrzeit und mögliche Besonderheiten werden besprochen.</p></div><div class="process-step"><span>3</span><h3>Legitimation prüfen</h3><p>Die Berechtigung zur Öffnung wird vor Ort nachvollziehbar geprüft.</p></div><div class="process-step"><span>4</span><h3>Tür öffnen</h3><p>Wir wählen die zur Situation passende, möglichst schonende Methode.</p></div></div></div></section>${prices()}${reviewsSection(slug)}<section><div class="container split"><div><span class="eyebrow">Seriöser Ablauf</span><h2>Woran Sie einen fairen Schlüsseldienst erkennen</h2><p>Ein seriöser Ablauf beginnt nicht erst an der Tür. Fragen Sie nach Anfahrt, Grundpreis, Zuschlägen und möglichen Materialkosten. Bei Trust werden diese Punkte vor Beginn geklärt. Ein Zylinder oder Beschlag wird nicht ohne Ihre Zustimmung gewechselt.</p></div><div class="card"><h3>Vor dem Einsatz hilfreich</h3><ul class="mini-list"><li>Genaue Adresse und Berliner Bezirk</li><li>Tür nur zugefallen oder abgeschlossen?</li><li>Steckt ein Schlüssel von innen?</li><li>Besonderer Sicherheitsbeschlag vorhanden?</li><li>Ausweis oder andere Legitimation verfügbar?</li></ul></div></div></section>${districts()}${faqSection(slug, keyword, faqs)}${contactCta}`;
  const languageHead = !slug ? `${hreflangTags()}${openGraphTags({title:titleFor(slug),description:descriptionFor(slug),ogLocale:"de_DE"}, routeUrl(""), true)}` : "";
  let pageFooter = priorityDistrictPages[slug] || !slug ? footer.replace('<div><div class="footer-title">Kontakt</div>', '<div id="kontakt"><div class="footer-title">Kontakt</div>') : footer;
  if (!slug) {
    pageFooter = pageFooter.replace(
      `<div class="mobile-callbar"><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-primary" href="tel:${phone}">Anrufen</a></div>`,
      `<div class="mobile-callbar home-mobile-callbar"><a class="button button-secondary" href="#preise">Preise ansehen</a><a class="button button-whatsapp" href="https://wa.me/493040563878">WhatsApp</a><a class="button button-primary" href="tel:${phone}">Anrufen</a></div>`,
    );
  }
  const stylesheetVersion = !slug ? homepageStyleVersion : styleVersion;
  const bodyClass = !slug ? "home-page" : pageType === "district" ? "district-page" : "";
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titleFor(slug))}</title><meta name="description" content="${esc(descriptionFor(slug))}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${routeUrl(canonicalSlugFor(slug))}">${languageHead}<link rel="icon" href="/favicon.ico"><link rel="stylesheet" href="/assets/css/styles.css?v=${stylesheetVersion}">${main.includes('class="page-hero page-hero-image') ? heroPreloads : ""}${schema(slug,keyword,faqs)}</head><body${bodyClass ? ` class="${bodyClass}"` : ""}>${header}<main>${slug?`<div class="breadcrumb"><div class="container"><a href="/">Startseite</a><span>›</span><span>${esc(keyword)}</span></div></div>`:""}${main}</main>${pageFooter}<script src="/assets/js/main.js?v=${version}" defer></script></body></html>`;
}

// Keep the handwritten homepage layout and use the same FAQ source for users and JSON-LD.
const homeFile = path.join(root, "index.html");
const homeFaqs = faq("");
const homeHtml = fs.readFileSync(homeFile, "utf8")
  .replace(/(<div class="faq-list">)[\s\S]*?(<\/div>)/, (_, start, end) => start + faqItems(homeFaqs) + end)
  .replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (original, start, json, end) => {
    const data = JSON.parse(json);
    const block = data["@graph"]?.find((entity) => entity["@type"] === "FAQPage");
    if (!block) return original;
    block.mainEntity = homeFaqs.map(([name, text]) => ({
      "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text }
    }));
    return start + JSON.stringify(data) + end;
  });
fs.writeFileSync(homeFile, homeHtml, "utf8");
for (const slug of allIndexes) {
  fs.mkdirSync(path.join(root, slug), { recursive: true });
  fs.writeFileSync(path.join(root, slug, "index.html"), render(slug), "utf8");
}
for (const [file, target] of legacyHtmlRoutes) fs.writeFileSync(path.join(root, file), transitionPage(file, target), "utf8");

const sitemapRoutes = ["", ...allIndexes.filter((route) => !canonicalRoutes.has(route))];
const lastmodLedger = readLedger(root);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapRoutes.map((route) => {
  const lastmod = lastmodFor(fs.readFileSync(path.join(root, pageFile(route)), "utf8"), lastmodLedger[route]);
  return `  <url><loc>${routeUrl(route)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}</url>`;
}).join("\n")}\n</urlset>\n`;
fs.writeFileSync(path.join(root,"sitemap.xml"),sitemap,"utf8");

const intentFor = (route) => {
  if (!route) return "lokal-kommerziell: Schlüsseldienst in Berlin auswählen und direkt kontaktieren";
  if (districtRoutes.includes(route)) return `lokal-transaktional: Schlüsseldienst und Türöffnung in ${districtNames[route.slice(16)]}`;
  if (route === "schlüsseldienst-in-der-nähe") return "lokal-navigational: passendes Berliner Einsatzgebiet auswählen";
  if (route === "schlüsseldienst-berlin-preise") return "kommerziell: Preise und Zuschläge vor einer Beauftragung prüfen";
  if (route === "leistung/schlüsselnotdienst") return "lokal-transaktional: akute Hilfe bei Aussperrung oder Schlüsselproblem";
  if (route === "türöffnung-berlin-24h-notdienst") return "lokal-transaktional: Türöffnung in Berlin beauftragen";
  if (route.startsWith("leistung/")) return "kommerziell: konkrete Schlüsseldienst-Leistung prüfen und beauftragen";
  if (route === "ratgeber" || route.startsWith("ratgeber/")) return "informational: Problem, Kosten oder nächste Schritte verstehen";
  if (internationalGuides[route]) return `informational: praktische Hilfe in ${internationalPages[internationalGuides[route].parent].lang}`;
  if (internationalPages[route]) return `lokal-transaktional: Schlüsseldienst Berlin in ${internationalPages[route].lang}`;
  if (route === "impressum") return "navigational: Unternehmens- und Kontaktdaten prüfen";
  return "navigational: Website-Inhalte aufrufen";
};
const seoMappings = sitemapRoutes.filter((route) => route !== "sitemap").map((route) => ({
  primaryKeyword: internationalPages[route]?.h1 || internationalGuides[route]?.h1 || keywordFor(route),
  intent: intentFor(route),
  preferredUrl: route ? `/${route}/` : "/",
  pageGroup: districtRoutes.includes(route) ? "Einsatzgebiet" : pageTypeFor(route),
  contentStatus: districtRoutes.includes(route)
    ? priorityDistrictPages[route] ? "priorisiert und individuell" : districtEnhancements[route] ? "mit belegtem Einsatzbeispiel erweitert" : pageDetails[route] ? "lokale Strukturinformationen vorhanden; weitere Originalinformationen sinnvoll" : "zusätzliche Originalinformationen erforderlich"
    : "eigenständige Suchintention"
}));
fs.mkdirSync(path.join(root, "reports"), { recursive: true });
const redirectMappings = [
  ...[...canonicalRoutes].map(([source, target]) => ({ sourceUrl: `/${source}/`, preferredUrl: target ? `/${target}/` : "/", method: "canonical plus immediate meta refresh" })),
  ...[...legacyHtmlRoutes].map(([source, target]) => ({ sourceUrl: `/${source}`, preferredUrl: `/${target}/`, method: "canonical plus immediate meta refresh" }))
];
fs.writeFileSync(path.join(root, "reports", "keyword-url-map.json"), `${JSON.stringify({ generatedAt: new Date().toISOString().slice(0, 10), mappings: seoMappings, redirects: redirectMappings }, null, 2)}\n`, "utf8");
const openDistricts = districtRoutes.filter((route) => !priorityDistrictPages[route] && !districtEnhancements[route] && !pageDetails[route]);
const localSeoReport = `# Offene lokale Originalinformationen\n\nStand: ${new Date().toISOString().slice(0, 10)}\n\nDie folgenden bestehenden Einsatzgebietsseiten bleiben indexierbar und technisch erreichbar. Für eine weitere inhaltliche Vertiefung fehlen im Repository jedoch überprüfbare eigene Einsatzfotos, dokumentierte Türsituationen oder andere originale Unternehmensinformationen. Deshalb wurden keine Einsätze, Straßen-Erfahrungen oder Niederlassungen erfunden.\n\n${openDistricts.length ? openDistricts.map((route) => `- /${route}/ — Schlüsseldienst ${districtNames[route.slice(16)]}`).join("\n") : "Keine offenen Seiten."}\n\n## Technische Weiterleitungen\n\nDie Website wird über GitHub Pages ausgeliefert. Die bestehenden Alias-URLs behalten deshalb vorerst Canonical und sofortigen Meta-Refresh. Echte HTTP-301/308-Weiterleitungen erfordern eine vorgeschaltete Plattform wie Cloudflare oder einen Hostingwechsel; sie wurden nicht simuliert.\n`;
fs.writeFileSync(path.join(root, "reports", "local-seo-open-items.md"), localSeoReport, "utf8");
console.log(`Generated ${allIndexes.length + 1} pages without changing existing directory routes.`);

