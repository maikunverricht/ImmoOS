---
name: immo-oberflaeche
description: Knopfformen, Flächen und Seitenaufbau, die nur ImmoOS hat – Hausknopf, Klingelknopf, Schlüsselknopf, Fensterzustände, Mieteingang, Mietjahr. Vor Änderungen am Dashboard, an der Objektseite oder bei neuen Knöpfen in ImmoOS lesen.
---

# Oberfläche von ImmoOS

Zuerst den gemeinsamen Skill `werkbank-stil` im Kontor-Repo lesen. Hier steht nur, was ImmoOS zusätzlich hat. Der CSS-Block heißt „Immobilien-Bausteine“.

Leitgedanke: Eine besondere Form muss etwas bedeuten. Sie steht für genau eine Sache, alles andere bleibt ein normaler Knopf.

## Knopfformen

| Form | Klasse | Wofür | Nicht für |
|---|---|---|---|
| Haus | `button.haus` über `hausKnopf(o, fenster)` | ein Objekt öffnen | Navigation, Einstellungen |
| Klingel | `button.klingel` mit `.knopf` und `sym("glocke")` | Mieteingang bei einem Mieter bestätigen | allgemeines Bestätigen |
| Schlüsselanhänger | `button.schluessel` | Ein- und Auszug, Mietverhältnis | Anmelden, Sperren |
| Säule | in `.mietjahr` | einen Monat wählen | andere Diagramme |
| Gestrichelter Umriss | `HAUS_NEU` | noch nicht vorhanden, anlegen | gesperrt |

Hauptknopf bleibt `button.primaer`, höchstens einer je Ansicht. Im Dashboard ist es der nächste sinnvolle Schritt: ohne Soll-Buchungen „erzeugen“, bei offenen Mieten „Kontoauszug importieren“.

## Fensterzustände

Jedes Fenster ist eine Wohneinheit, von unten nach oben nach Stockwerk (`stockwerk()` liest es aus der Bezeichnung).

| Zustand | Bedeutung | Aussehen |
|---|---|---|
| `bezahlt` | Monat vollständig eingegangen | blau gefüllt |
| `offen` | Soll vorhanden, Geld fehlt ganz oder teilweise | rot umrandet |
| `ohne` | vermietet, noch kein Soll erzeugt | hellblau |
| `leer` | kein Mietverhältnis im Monat | gestrichelt |
| `fremd` | gehört anderen Eigentümern (nur Eigentumswohnung) | grau |

Der Zustand steht immer auch als Text unter dem Haus. Farbe allein genügt nie. Kein Gelb für Fenster: Gold gehört Zeit und Lizenz.

## Fassade je Objektart

Einfamilienhaus mit Giebel, Mehrfamilienhaus mit einem Fenster je Einheit (höchstens 15 gezeichnet), Eigentumswohnung als eigenes Fenster in einem größeren Haus. Neue Objektart: in `OBJEKT_TYPEN` und `hausSvg()` ergänzen.

## Aufbau des Dashboards

Rechner: links Objekte und Klingelschilder, rechts Mieteingang, Anstehendes, Mietjahr. Handy: Mieteingang, Anstehendes, Objekte, Klingelschilder, Mietjahr (Klassen `o1` bis `o5`).

„Anstehend“ kommt nur aus vorhandenen Daten (`anstehendes()`): Rückstände, Auszüge in 90 Tagen, leere Einheiten, Frist der Nebenkostenabrechnung, Inbox. Neue Hinweise dort ergänzen, keine eigene Karte bauen.

## Navigation

Rechner: Seitenleiste. Handy (bis 720 px): Kopf mit Seitenname und Menüknopf (`#km`) wie im Kontor, keine untere Leiste, denn dort liegt eingebettet schon die Reiterleiste des Kontors. Neue Seiten erscheinen über `SEITEN` von selbst im Menü. Der Speicherstand steht dort unter „Daten & Einstellungen“; nur Warnungen mit ⚠ (`statusText()`) stehen am Handy weiter unten im Bild.

## Symbole

Strichsymbole aus `SYMBOLE` mit `sym("name")`: Raster 24, Strich 1,7, runde Enden, `currentColor`. Keine Emojis in Navigation und Knöpfen.

## Bewegung

Das Haus hebt sich leicht, die Glocke läutet einmal, der Ring läuft nur bei neuem Wert. Halten zum Löschen, gleitende Auswahl und Fortschritt kommen aus `bewegung.js`. Keine Bewegung ohne Rückmeldung, „Bewegung reduzieren“ beachten.
