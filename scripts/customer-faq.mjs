const proof = ["Mein Ausweis liegt drinnen. Können Sie trotzdem kommen?", "Ja. Sagen Sie das am Telefon. Wir klären, wie Sie Ihre Berechtigung vor Ort belegen können. Wenn sich der Zugang anderweitig bestätigen lässt, können Sie den Ausweis direkt nach der Öffnung zeigen."];
const inside = ["Die Tür ist zugefallen und der Schlüssel steckt innen. Kostet das extra?", "Ein innen steckender Schlüssel allein kostet bei Trust keinen Aufpreis. Sagen Sie, ob die Tür nur zugefallen oder abgeschlossen ist. Danach richtet sich zusammen mit der Uhrzeit der Tarif."];
const message = ["Was soll ich Ihnen schicken, wenn ich ausgesperrt bin?", "Schicken Sie Straße, Hausnummer und Postleitzahl. Bei einem Hinterhaus oder mehreren Eingängen hilft der Aufgang. Schreiben Sie dazu, ob die Tür zugefallen oder abgeschlossen ist und wo der Schlüssel ist. Bei einem dringenden Einsatz rufen Sie am besten an."];
const shop = ["Kann ich bei Ihnen einfach einen Schlüssel nachmachen lassen?", "Trust ist als mobiler Schlüsseldienst unterwegs und hat keine Ladenfiliale. Für eine gewöhnliche Schlüsselkopie zum Mitnehmen wenden Sie sich an einen Schlüsselshop. Bei Aussperrung, einem defekten Schloss oder einem nötigen Zylinderwechsel können wir zu Ihnen kommen."];
const arrival = ["Wie lange muss ich draußen warten?", "In Berlin sind es häufig 10 bis 30 Minuten. Beim Anruf nennen wir eine Schätzung für Ihre Adresse. Verkehr und laufende Einsätze können die Zeit verändern."];
const travel = ["Kommen Sie auch in meinen Teil von Berlin?", "Wir fahren zu Einsätzen im Berliner Stadtgebiet. Nennen Sie beim Anruf die komplette Adresse. Dann können wir sagen, wann jemand frei ist und was die Anfahrt für Ihren Auftrag kostet."];

export function districtCustomerFaq(name) {
  return [
    [`Ist der Schlüsselnotdienst in ${name} gerade erreichbar?`, "Ja, telefonisch rund um die Uhr, auch sonntags und an Feiertagen. Nennen Sie Straße und Hausnummer. Wir sagen Ihnen, wann wir zu dieser Adresse kommen können."],
    [`Was kostet es in ${name}, wenn die Wohnungstür nur zugefallen ist?`, "Tagsüber von 7 bis 20 Uhr beginnt die Öffnung bei 59 € inklusive Mehrwertsteuer. Abends und nachts gelten andere Tarife. Den Gesamtpreis für Ihre Tür inklusive Anfahrt vereinbaren wir vor der Fahrt."],
    ["Die Tür ist abgeschlossen. Gilt dafür auch der Preis ab 59 €?", "Für eine mit dem Schlüssel verriegelte Tür gelten die separaten Tarife der Preistabelle. Wenn Sie nicht wissen, ob abgeschlossen wurde, sagen Sie uns, was vor dem Zufallen passiert ist."],
    inside, message, proof
  ];
}

export const localCustomerFaq = {
  "schlüsseldienst-wedding": [
    ["Ist in Wedding jetzt ein Schlüsseldienst erreichbar?", "Ja. Rufen Sie uns rund um die Uhr an. Sagen Sie, ob Sie vor der Haustür oder vor Ihrer Wohnungstür stehen. Für Ihre Adresse in Wedding nennen wir die voraussichtliche Ankunft und den Gesamtpreis vor der Fahrt."],
    ["Ich bin an der Müllerstraße ausgesperrt. Was brauchen Sie von mir?", "Hausnummer, Aufgang und Etage helfen uns am meisten. Bei einem Hinterhaus sagen Sie auch, wie wir in den Hof kommen. Wenn schon die Haustür zu ist, erwähnen Sie das gleich."],
    ["Was kostet eine zugefallene Tür in Wedding am Samstagabend?", "Von 20 bis 24 Uhr liegt der veröffentlichte Öffnungspreis bei 79 €, von 0 bis 7 Uhr bei 99 €, jeweils inklusive Mehrwertsteuer. Das gilt für eine nur zugefallene Tür. Den Gesamtpreis inklusive Anfahrt klären wir vor der Beauftragung."],
    ["Muss das Schloss raus, wenn die Tür nur ins Schloss gefallen ist?", "Bei einer intakten, nur zugefallenen Tür ist ein Schlosswechsel normalerweise unnötig. Sagen Sie uns vorab, ob der Schlüssel von innen steckt oder ob noch ein Zusatzschloss verriegelt ist."],
    inside, proof, shop,
    ["Die Tür ist zu, aber meine Mitbewohnerin hat einen Schlüssel. Soll ich erst warten?", "Wenn Sie Ihre Mitbewohnerin erreichen und zeitnah ein Ersatzschlüssel kommt, ist das meist die einfachste Lösung. Ist der Schlüssel von innen eingesteckt, kann es je nach Zylinder sein, dass der Ersatzschlüssel außen nicht funktioniert."]
  ],
  "schlüsseldienst-mitte": [
    ["Meine Ferienwohnung in Mitte ist zu. Soll ich zuerst den Gastgeber anrufen?", "Ja, wenn Sie ihn erreichen. Fragen Sie nach einem Ersatzschlüssel. Falls wir öffnen sollen, lassen Sie den Gastgeber bei Bedarf bestätigen, dass Sie in die Unterkunft dürfen."],
    ["Ich komme nachts nicht mehr ins Büro. Können Sie die Tür öffnen?", "Wir nehmen auch nachts Anfragen an. Halten Sie die Firma, den Eingang und eine zuständige Person bereit, die Ihren Zugang bestätigen kann. Bei einer Schließanlage besprechen wir zuerst, welche Tür betroffen ist."]
  ],
  "schlüsseldienst-pankow": [
    ["Der Schlüssel dreht im Pankower Altbau plötzlich schwer. Muss das Schloss gewechselt werden?", "Drehen Sie den Schlüssel nicht mit Gewalt. Sagen Sie uns, ob das Schloss auch bei geöffneter Tür schwergängig ist. Das hilft bei der Unterscheidung zwischen einem Problem am Zylinder und einer Tür, die im Rahmen klemmt."],
    ["Ich spreche kein Deutsch. Kann ich bei einer Aussperrung in Pankow auf Englisch schreiben?", "Ja, Sie können uns auf Englisch per WhatsApp kontaktieren. Schicken Sie die Adresse und beschreiben Sie, was mit der Tür passiert ist. Bei einem Einsatz an der Schwedter Straße haben wir einer ausgesperrten Kundin auf Englisch geholfen."]
  ],
  "schlüsseldienst-prenzlauerberg": [
    ["Ich stehe vor dem Studentenwohnheim in Prenzlauer Berg. Was tun?", "Fragen Sie zuerst den Wohnheimdienst, ob ein Ersatzschlüssel verfügbar ist. Wenn wir kommen sollen, teilen Sie uns die Hausnummer, den Eingang und die Zimmernummer mit. Halten Sie jemanden erreichbar, der Ihren Zugang bestätigen kann."],
    shop
  ],
  "schlüsseldienst-gesundbrunnen": [
    ["Habt ihr eine Filiale beim Gesundbrunnen-Center?", "Trust arbeitet mobil. Die Unternehmensanschrift liegt in der Ramlerstraße 2a. Wenn Sie ausgesperrt sind, rufen Sie uns an. Wir kommen zur Tür und stimmen Preis und Anfahrt für diese Adresse ab."],
    ["Ich bin im Brunnenviertel schon vor der Haustür ausgesperrt. Was sage ich am Telefon?", "Sagen Sie, dass Sie vor dem Gebäude stehen. Wenn Sie auch für die Wohnungstür keinen Schlüssel haben, erwähnen Sie beide Türen, damit wir den Auftrag vorher richtig einschätzen können."]
  ],
  "schlüsseldienst-reinickendorf": [
    ["Gilt die Anfahrt auch für Wittenau oder Tegel?", "Ja. Nennen Sie Straße, Hausnummer und Postleitzahl, damit wir Reinickendorf, Wittenau oder Tegel richtig zuordnen und für die tatsächliche Strecke planen."],
    ["Meine Haustür ist zu und das Gartentor ist abgeschlossen. Was braucht ihr?", "Sagen Sie uns vorab, ob Sie durch das Tor kommen und ob dort oder an der Haustür Hilfe nötig ist. Wenn wir über einen anderen Zugang aufs Grundstück kommen, nennen Sie den Treffpunkt."]
  ],
  "schlüsseldienst-heiligensee": [
    ["Meine Tür gehört zu einer Schließanlage. Kann trotzdem geöffnet werden?", "Ja, eine Öffnung kann in vielen Fällen möglich sein. Nennen Sie die Schließanlage beim Anruf. Falls ein Zylinder ersetzt werden muss, stimmen Sie das bei einer Mietwohnung mit der Hausverwaltung ab."]
  ],
  "schlüsseldienst-karlshorst": [
    ["Die Tür ist zugefallen, aber ich habe noch ein Zusatzschloss. Was muss ich sagen?", "Teilen Sie mit, ob das Zusatzschloss verriegelt ist und ob Sie seinen Schlüssel besitzen. Das entscheidet mit darüber, ob wir eine einfache Öffnung oder eine verriegelte Tür einplanen."]
  ],
  "schlüsseldienst-hohenschoenhausen": [
    ["Kommen Sie sowohl nach Alt- als auch nach Neu-Hohenschönhausen?", "Ja. Bei ähnlichen Straßennamen oder großen Häuserzeilen brauchen wir die Postleitzahl und den genauen Aufgang. Sagen Sie auch, vor welcher Tür Sie warten."]
  ],
  "schlüsseldienst-koepenick": [
    ["Ich bin zu Besuch in Köpenick und vor meiner Unterkunft ausgesperrt. Was soll ich tun?", "Rufen Sie zuerst die Unterkunft oder den Gastgeber an. Falls kein Ersatzschlüssel erreichbar ist, nennen Sie uns die Unterkunftsadresse und halten Sie eine Person erreichbar, die Ihren Zugang bestätigen kann."]
  ],
  "schlüsseldienst-kreuzberg": [
    ["Ich komme in den Hinterhof, aber nicht in meine Wohnung. Welche Adresse braucht ihr?", "Nennen Sie die Hausnummer und sagen Sie, ob die Wohnung im Seitenflügel, Hinterhaus oder Vorderhaus liegt. Aufgang und Etage vermeiden Rückfragen, wenn mehrere Klingeln denselben Namen haben."]
  ],
  "schlüsseldienst-lichtenberg": [
    ["Ich habe den Schlüssel in Lichtenberg verloren. Muss ich direkt das Schloss wechseln lassen?", "Fragen Sie zuerst nach einem Ersatzschlüssel. Ein Zylinderwechsel ist besonders dann zu prüfen, wenn der verlorene Schlüssel Ihrer Adresse zugeordnet werden kann. Bei einer Schließanlage informieren Sie auch die Hausverwaltung."]
  ],
  "schlüsseldienst-adlershof": [
    ["Öffnen Sie auch eine Bürotür in Adlershof?", "Schildern Sie, ob es um ein Büro, den Gebäudeeingang oder einen anderen Raum geht. Wir stimmen vorab ab, wer den Zugang bestätigen kann und ob es sich um eine Schließanlage handelt."]
  ]
};

export const pageCustomerFaq = {
  "": [
    ["Welcher Schlüsseldienst in meiner Nähe hat jetzt geöffnet?", "Trust ist rund um die Uhr für Türöffnungen in Berlin erreichbar. Nennen Sie Ihre Adresse, damit wir Verfügbarkeit und Anfahrt für Ihren Standort einschätzen können."],
    ["Was kostet der Schlüsseldienst in Berlin mit Anfahrt?", "Eine nur zugefallene Tür öffnen wir von 7 bis 20 Uhr ab 59 €, von 20 bis 24 Uhr ab 79 € und von 0 bis 7 Uhr ab 99 €, jeweils inklusive Mehrwertsteuer. Für abgeschlossene Türen gilt ein anderer Tarif. Den konkreten Gesamtpreis inklusive Anfahrt vereinbaren wir am Telefon."],
    ["Ich habe mich ausgesperrt. Was mache ich als Erstes?", "Rufen Sie jemanden an, der einen Ersatzschlüssel hat. Falls niemand erreichbar ist, beschreiben Sie uns am Telefon, ob die Tür zugefallen oder verriegelt ist. Bei Hebelversuchen können Rahmen oder Beschlag beschädigt werden."],
    arrival, message, proof, inside,
    ["Kann ich den Schlüsseldienst auf Englisch kontaktieren?", "Ja. Auf der englischen Seite finden Sie die Preise und eine Kopiervorlage für WhatsApp. Schicken Sie uns Ihre Hausnummer, Postleitzahl und eine kurze Beschreibung. Fragen Sie bei einem Anruf nach englischsprachiger Hilfe."],
    ["Wie erkenne ich vor der Beauftragung einen seriösen Schlüsseldienst?", "Fragen Sie vor der Anfahrt nach dem Gesamtpreis und was darin enthalten ist. Lassen Sie sich geplante Zusatzarbeiten erklären und bitten Sie nach der Öffnung um eine Rechnung."],
    ["Der Schlüssel geht rein, aber das Schloss dreht nicht. Muss das Schloss raus?", "Oft muss erst geklärt werden, ob die Tür im Rahmen klemmt oder tatsächlich der Zylinder defekt ist. Erzwingen Sie keine Drehung. Sagen Sie beim Anruf, ob die Tür offen ist und ob der Ersatzschlüssel funktioniert."],
    ["Kann ich auch sonntags nachts anrufen?", "Ja. Der Schlüsselnotdienst ist auch sonntags und feiertags erreichbar. Je nach Uhrzeit gilt der veröffentlichte Abend- oder Nachttarif."],
    shop
  ],
  "leistung": [
    ["Ich brauche nur eine Türöffnung. Ist ein Schlosswechsel nötig?", "Bei zugefallenen, intakten Türen bleibt das Schloss in der Regel drin. Wenn ein Defekt vorliegt, erklären wir zuerst, welche Teile betroffen sind und welche Kosten ein Wechsel verursachen würde."],
    ["Was ist der Unterschied zwischen Schloss und Schließzylinder?", "Der Zylinder ist das Teil, in das Sie den Schlüssel stecken. Das Schloss sitzt im Türblatt und bewegt Falle und Riegel. Bei einem Defekt prüfen wir, welches Teil betroffen ist."],
    ["Welche Leistungen gibt es nachts?", "Nachts steht der Schlüsselnotdienst für akute Aussperrungen und Defekte zur Verfügung. Geplante Montagen und Einbruchschutz lassen sich als separater Auftrag vereinbaren."]
  ],
  "ratgeber": [
    arrival,
    ["Wo finde ich Hilfe, wenn der Schlüssel innen steckt?", "Im Ratgeber zur zugefallenen Tür finden Sie die ersten Schritte. Wenn der Schlüssel innen im Zylinder steckt, sagen Sie das beim Anruf. Je nach Bauart kann ein Ersatzschlüssel außen funktionieren oder blockieren."],
    ["Wo stehen die Preise für eine zugefallene Tür?", "Auf der Preisübersicht finden Sie die Tarife für zugefallene Türen, abgeschlossene Türen und Zylinderwechsel. Der Ratgeber zu den Schlüsseldienst-Kosten erklärt, wie Sie Anfahrt und Material vor der Beauftragung klären."]
  ],
  "ratgeber/schluessel-verloren-berlin": [
    ["Ich weiß nicht, ob ich den Schlüssel verloren habe oder er drinnen liegt. Was soll ich sagen?", "Sagen Sie, wann Sie den Schlüssel zuletzt hatten und ob jemand die Tür abgeschlossen hat. Suchen Sie nach einem Ersatzschlüssel und informieren Sie bei einer Schließanlage gegebenenfalls die Verwaltung."],
    ["Was ist anders, wenn Schlüssel und Adresse zusammen verloren gingen?", "Dann lässt sich der Schlüssel möglicherweise Ihrer Wohnung zuordnen. Informieren Sie die zuständige Person für das Gebäude und besprechen Sie zeitnah, ob ein Zylinderwechsel nötig ist."]
  ],
  "ratgeber/schluesseldienst-kosten-berlin": [
    ["Warum nennt mir ein Schlüsseldienst erst einen Ab-Preis?", "Der Ab-Preis gilt für einen bestimmten Türzustand und ein bestimmtes Zeitfenster. Fragen Sie anhand Ihrer Adresse und Türsituation nach der Summe inklusive Anfahrt, Steuern und absehbaren Zuschlägen."],
    ["Was frage ich, bevor ich einer Reparatur zustimme?", "Lassen Sie sich sagen, welches Teil defekt ist, ob eine Reparatur möglich ist und was Material und Montage kosten. Entscheiden Sie erst dann über den Zusatzauftrag."]
  ],
  "ratgeber/tuer-zugefallen-berlin": [
    inside, proof,
    ["Helfen Sie auch, wenn ich schon vor der Haustür stehe?", "Ja. Sagen Sie, ob Sie vor dem Gebäude oder vor Ihrer Wohnung stehen. Bei einer gemeinschaftlichen Tür kann die Bestätigung durch Verwaltung oder Bewohner für die Zugangsprüfung nötig sein."]
  ],
  "schlüsseldienst-in-der-nähe": [travel, arrival, message, shop],
  "schlüsseldienst-berlin-preise": [
    ["Was kostet eine zugefallene Tür nachts?", "Von 20 bis 24 Uhr liegt die Öffnung bei 79 €, von 0 bis 7 Uhr bei 99 €, jeweils inklusive Mehrwertsteuer. Diese Tarife gelten für eine nur zugefallene Tür. Den Gesamtpreis mit Anfahrt vereinbaren wir für Ihre Adresse."],
    ["Welchen Preis zahle ich, wenn die Tür abgeschlossen ist?", "Für eine abgeschlossene Tür nennt die Tabelle je nach Uhrzeit 89 €, 109 € oder 129 € inklusive Mehrwertsteuer. Wir berechnen den Gesamtpreis für Ihren Auftrag anhand von Einsatzadresse, Türzustand und vereinbarten Arbeiten."],
    inside
  ],
  "leistung/schlüsselnotdienst": [message, inside, proof],
  "türöffnung-berlin-24h-notdienst": [message, inside, proof],
  "leistung/öffnung-bei-zugefallenen-türen": [
    inside, proof,
    ["Der Schlüssel liegt drinnen. Muss das Schloss ersetzt werden?", "Bei einer nur zugefallenen und intakten Tür bleibt das Schloss normalerweise eingebaut. Ein Austausch kommt erst bei einem Defekt oder nach gesonderter Absprache in Betracht."]
  ],
  "leistung/öffnung-bei-abgeschlossenen-türen": [
    ["Woran merke ich, ob die Tür abgeschlossen ist?", "Wenn Sie die Tür mit dem Schlüssel verriegelt haben, ist sie abgeschlossen. Wenn sie nur hinter Ihnen ins Schloss gefallen ist, ist sie in der Regel zugefallen. Im Zweifel schildern Sie den Ablauf beim Anruf."],
    ["Was kostet es, eine abgeschlossene Tür zu öffnen?", "Die veröffentlichten Öffnungspreise liegen je nach Uhrzeit zwischen 89 und 129 € inklusive Mehrwertsteuer. Anfahrt und eventuell nötige Zusatzarbeiten klären wir für den konkreten Auftrag."],
    ["Bleibt das Schloss bei einer abgeschlossenen Tür heil?", "Das hängt von Verriegelung, Beschlag und Zylinder ab. Wir prüfen die Tür und besprechen vor Beginn, wie sie sich öffnen lässt und ob anschließend ein Ersatzteil nötig wäre."]
  ],
  "schlüssel-steckt-innen-tür-zu": [
    ["Macht es einen Unterschied, ob der Schlüssel drinnen liegt oder im Schloss steckt?", "Ja. Ein Schlüssel auf dem Tisch blockiert den Zylinder nicht. Sitzt er innen im Schloss, kann das Drehen von außen je nach Zylinder blockiert sein. Beschreiben Sie beides beim Anruf möglichst genau."],
    ["Wozu dient ein Zylinder mit Not- und Gefahrenfunktion?", "Bei passenden Modellen lässt sich der Zylinder von außen auch dann mit einem passenden Schlüssel bedienen, wenn innen einer steckt. Ob das bei Ihrer Tür möglich ist, hängt vom eingebauten Modell ab."]
  ],
  "leistung/schlosswechsel-berlin-schlösser-schnell-sicher-wechseln": [
    ["Der Schlüssel hakt. Brauche ich ein neues Türschloss oder nur einen Zylinder?", "Probieren Sie ohne Kraft, ob der Schlüssel bei geöffneter Tür normal dreht. Hakt er nur bei geschlossener Tür, kann auch die Tür oder Verriegelung klemmen. Wir prüfen zuerst, welches Bauteil betroffen ist."],
    ["Kann mein alter Wohnungsschlüssel nach dem Wechsel noch passen?", "Bei einem normalen neuen Zylinder gehören neue Schlüssel dazu. Wenn die Tür Teil einer Schließanlage ist, muss der passende Ersatz mit der Hausverwaltung geklärt werden."]
  ],
  "leistung/montage-von-sicherheitsschlössern": [
    ["Kann ich in meiner Mietwohnung ein Zusatzschloss einbauen lassen?", "Klären Sie vor bleibenden Veränderungen an der Tür, was Vermieter oder Hausverwaltung erlauben. Wir prüfen, was zu Türblatt, Rahmen und vorhandener Verriegelung passt."],
    ["Was ist der Unterschied zwischen Zusatzschloss und Querriegel?", "Ein Zusatzschloss sichert eine Stelle der Tür zusätzlich. Ein Querriegel verläuft über die Türbreite und wird beidseitig verankert. Ob eines davon infrage kommt, hängt von Tür und Rahmen ab."]
  ],
  "leistung/sicherheitstechnik-berlin-einbruchschutz-vom-profi": [
    ["Reicht ein besserer Zylinder für eine alte Wohnungstür?", "Das hängt auch vom Beschlag, Schließblech und Rahmen ab. Wir prüfen die Tür als Ganzes. Ein neuer Zylinder ist nur dann die passende Maßnahme, wenn sich damit eine tatsächliche Schwachstelle beheben lässt."],
    ["Ich will meine Mietwohnung besser sichern. Was prüft ihr zuerst?", "Wir prüfen Türblatt, Rahmen, Schloss und Beschlag. Vor Änderungen, die Spuren hinterlassen oder die Tür dauerhaft verändern, klären Sie die Zustimmung Ihrer Hausverwaltung."]
  ]
};
