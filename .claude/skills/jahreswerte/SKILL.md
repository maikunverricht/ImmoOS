---
name: jahreswerte
description: Jährliche Pflege der festen Tabellen in ImmoOS – Baupreisindex, Bewirtschaftungskosten, Grunderwerbsteuer, AfA-Regeln. Zum Jahreswechsel verwenden oder wenn sich ein Steuersatz geändert hat.
---

# Jahreswerte pflegen

Jeder Wert braucht eine amtliche Quelle, die gerade eben geöffnet wurde. Nie aus dem Gedächtnis ergänzen. Ist der Wert noch nicht veröffentlicht: Tabelle unverändert lassen und das sagen.

| Tabelle | Inhalt | Quelle |
|---|---|---|
| `KPA_INDEX` | Baupreisindex Wohngebäude, Jahresdurchschnitt, 2010 = 100 | Statistisches Bundesamt |
| `KPA_BEWK` | Bewirtschaftungskosten nach Anlage 3 ImmoWertV | Bundesfinanzministerium, Arbeitshilfe Kaufpreisaufteilung |
| `KPA_NHK` | Normalherstellungskosten, Anlage 4 ImmoWertV | gesetze-im-internet.de |
| `BUNDESLAENDER` | Grunderwerbsteuer je Land | Finanzministerium des Landes |
| `afaTabelle` | lineare und degressive Sätze | § 7 EStG, gesetze-im-internet.de |

## Ablauf

1. Aktuellen Stand im Code lesen und mit der Quelle vergleichen, auch das Basisjahr des Index.
2. Nur abweichende Werte ändern, Stand im Kommentar nachziehen.
3. Die Beispiele der BMF-Arbeitshilfe nachrechnen, bestehende Ergebnisse alter Jahre dürfen sich nicht ändern.
4. Tabelle ausgeben: alter Wert, neuer Wert, Quelle mit Link, Datum des Abrufs.

ImmoOS rechnet vor, ersetzt aber keine Steuerberatung. Unklare Rechtsfragen benennen statt entscheiden.
