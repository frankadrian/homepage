+++
author = "Frank Adrian"
comments = true
cover = "/uploads/die-guten-worte.png"
date = 2026-12-28T20:00:00+01:00
draft = true
tags = ["ki", "claude code", "ralphex", "impeccable", "web development"]
title = "Vom Spec zur Webapp: mein Workflow mit Claude Code und ralphex"
+++
[Die guten Worte](https://diegutenworte.de/) hilft Angehörigen, eine persönliche Trauerrede zu schreiben. Am 25. Dezember lag im Repository noch keine Zeile Anwendungscode, am Abend des 26. war die Website online. Dazwischen lagen ein Spec, ein Plan mit zehn Aufgaben und ein Tool, das ihn abgearbeitet hat: ralphex.

<!--more-->

## 1. Zuerst das Spec

Das Spec habe ich mit Claude angelegt, indem ich einfach mit ihm gesprochen habe. Dabei habe ich ihm so viele Details und so viel Kontext wie möglich über das Produkt gegeben.

Der erste Commit im Projekt enthält deshalb noch keine Anwendung, sondern das Ergebnis dieser Gespräche:

- **Wissen zum Projekt:** Produkt, Markt, Technik und Entscheidungen, jeweils in einer eigenen kurzen Datei.
- **Prototyp:** eine einzelne HTML-Datei, die Ablauf und Texte des Fragebogens zeigt.
- **`CLAUDE.md`:** die Regeln, die immer gelten. Zum Beispiel: Die Rede enthält nur eingegebene Fakten, und in den Logs stehen keine Angaben der Nutzer.
- **Der Plan:** die Aufgaben in der Reihenfolge, in der sie umgesetzt werden.

In der Datei mit den Entscheidungen steht, was ich festgelegt habe, was ein Vorschlag von Claude ist und was noch offen ist. So lässt sich später nachlesen, warum etwas so gebaut wurde.

## 2. Das Design mit Impeccable

Für das Design habe ich [Impeccable](https://impeccable.style/) verwendet, einen Open-Source-Skill für Claude Code. Er gibt Claude Gestaltungswissen mit und hilft, den typischen KI-Look zu vermeiden.

Impeccable hat mir drei Vorschläge für die Startseite gemacht: „Dia-Abend“, „Kaffeetafel“ und „Mixtape“. Ich habe mich für die „Kaffeetafel“ entschieden. Sie wurde in einer `DESIGN.md` beschrieben, mit einem Bild als Vorlage.

Im Plan steht dazu ausdrücklich, dass ralphex diese Richtung umsetzt und nicht ändert. Offene Gestaltungsfragen soll es für mich notieren, statt sie selbst zu entscheiden. Auch während der Umsetzung kam Impeccable zum Einsatz: für neue Seiten, den Feinschliff und eine Prüfung am Ende.

## 3. Der Plan

Der Plan ist eine Markdown-Datei. Oben stehen die Befehle, mit denen jede Aufgabe geprüft wird, darunter die Aufgaben mit Checkboxen. Gekürzt sieht das so aus:

```markdown
# Plan: Trauerrede-Generator MVP

## Validation Commands
- `npm run lint`
- `npm run typecheck`
- `npm test`
- `npm run build`

### Task 4: Fragen und Validierung
- [ ] Fragen und Optionen aus dem Prototyp übernehmen
- [ ] Schema-Validierung mit Längenlimits (Pflicht: Name)
- [ ] Tests für gültige und ungültige Eingaben
```

Insgesamt waren es zehn Aufgaben, vom Projektgerüst über Fragebogen, Bezahlung und Spracheingabe bis zur Abnahme mit einem End-to-End-Test. Was nur ein Mensch erledigen kann, steht in einem eigenen Abschnitt am Ende: Verträge, Zugangsschlüssel, ein echter Testkauf und das Gegenlesen der Texte.

## 4. Ausführen mit ralphex

[ralphex](https://ralphex.com/) ist ein Open-Source-Tool für die Kommandozeile, das Claude Code durch einen solchen Plan führt:

```bash
ralphex docs/plans/20261225-trauerrede-mvp.md
```

Für jede Aufgabe startet es eine frische Sitzung. Claude setzt die Aufgabe um, führt die Prüfbefehle aus, hakt die Checkboxen ab und macht einen Commit. Dann folgt die nächste Aufgabe. Weil jede Sitzung neu beginnt, schleppt sie keinen langen Verlauf mit sich herum. Alles Nötige muss deshalb im Repository stehen, und genau dafür ist das Spec da.

Um 11:58 Uhr ging es los, um 13:22 Uhr waren alle zehn Aufgaben erledigt. Zu diesem Zeitpunkt gab es 285 Tests, und alle liefen durch.

## 5. Der Review gehört dazu

Nach der letzten Aufgabe startet ralphex den Code-Review. Fünf Agenten prüfen parallel Qualität, Umsetzung des Plans, Tests, unnötige Komplexität und Dokumentation. Bestätigte Befunde werden gleich behoben.

Das hat sich gelohnt. Zwei Beispiele aus dem ersten Durchgang:

- Brach die Verbindung ab, während die Rede geschrieben wurde, hätte ein neuer Versuch eine zweite Rede erzeugt und noch einmal Geld gekostet. Jetzt kommt dieselbe Rede zurück.
- „Alles löschen“ ließ Antworten im Browser-Tab zurück. Jetzt sind sie wirklich weg.

Am Ende des zweiten Durchgangs waren es 356 Tests.

## Was nicht glattlief

- **Nutzungslimit:** Mitten im Review war das 5-Stunden-Limit von Claude erreicht, und der Lauf brach ab. Am Nachmittag habe ich ihn neu gestartet. Weil der Fortschritt im Plan und in Git steckt, ging es mit dem Review weiter und nicht wieder von vorn los.
- **Zweite Meinung:** ralphex kann den Code zusätzlich von Codex prüfen lassen. Bei mir brach dieser Schritt wegen einer Einstellung ab, die Codex nicht kannte.
- **Nur nachgebaute Dienste:** Die Tests liefen ohne echtes Stripe, ohne echte KI und ohne echten Mailversand. Grüne Tests hießen also noch nicht, dass ein Kauf wirklich funktioniert.

Wer ralphex ausprobiert, sollte außerdem wissen: In der Standardeinstellung arbeitet Claude Code dabei ohne Rückfragen und kann Befehle frei ausführen. Es gibt eine Docker-Variante, die das Ganze vom restlichen Rechner abschottet.

## 6. Danach in kleinen Schritten

Nach dem großen Lauf ging es mit Claude in einzelnen, überschaubaren Änderungen weiter: Hosting, Rechnungen, E-Mail-Versand, neue Fragen und weitere Ratgeber. Der erste komplette Testkauf auf dem Server lief am 26. Dezember durch.

Hier kamen auch die Entscheidungen, die kein Plan vorwegnehmen konnte. Geplant war zum Beispiel, dass Mistral die Reden schreibt. Nach den ersten Probereden habe ich mich für Claude entschieden, weil die Ergebnisse besser waren. Auch das steht jetzt in der Datei mit den Entscheidungen, damit die nächste Sitzung davon weiß.

## Kurz zusammengefasst

1. Mit Claude über das Produkt sprechen, viel Kontext geben und daraus das Spec erstellen.
2. Mit Impeccable Designvorschläge machen lassen und selbst einen auswählen.
3. Plan mit kleinen Aufgaben und klaren Prüfbefehlen erstellen.
4. ralphex ausführen und reviewen lassen.
5. Mit echten Diensten testen, selbst entscheiden und in kleinen Schritten weitermachen.

Das Ergebnis ist auf [diegutenworte.de](https://diegutenworte.de/) zu sehen.
