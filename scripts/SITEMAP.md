# Änderungsdaten in der XML-Sitemap

Der normale Build erzeugt kein neues `lastmod`. Er übernimmt ein Datum aus
`sitemap-lastmod.json` nur dann, wenn der Fingerabdruck der Seite noch passt.
Ohne passenden Nachweis bleibt die URL in der Sitemap, aber ohne Datum.

Um ein bekanntes Änderungsdatum zu dokumentieren, nach dem Build und vor dem
Commit ausführen:

```sh
node scripts/record-sitemap-lastmod.mjs YYYY-MM-DD HEAD
node scripts/build-site.mjs
node --test scripts/test-sitemap-lastmod.mjs
node scripts/validate-site.mjs
```

Das Datum muss dem tatsächlichen Inhaltseingriff entsprechen; nicht automatisch
das Build-Datum eintragen. Der optionale Vergleichscommit (Standard: `HEAD`)
sollte den unmittelbar vorherigen Stand enthalten. Bei Änderungen an verschiedenen
Tagen nur ein gemeinsames Datum eintragen, wenn es für alle neu erfassten Seiten
zutrifft. Der Vergleich erfasst Seitentitel, Beschreibung, Haupttext, Links und
Bildziele im Hauptinhalt sowie JSON-LD. Reine Layout- und Cacheversion-Änderungen
setzen kein neues Datum. Zusammen mit den Quellen und dem Änderungsnachweis
werden die fertigen HTML-Dateien und die Sitemap eingecheckt.
