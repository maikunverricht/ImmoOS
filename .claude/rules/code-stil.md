---
paths:
  - "index.html"
---

# Code in index.html

- Reines JavaScript in einer Datei. Keine Bibliothek, kein Build.
- Beträge immer in Cent als Ganzzahl. Eingabe mit `parseEuro`, Ausgabe mit `euro` oder `euroF`.
- Alles, was aus Daten kommt, vor der Ausgabe durch `esc()` schicken.
- Datum als `JJJJ-MM-TT`. Einen Monatsletzten nicht über `toISOString()` bilden: die Umrechnung nach UTC verschiebt ihn in Deutschland um einen Tag.
- Seiten heißen `rName()` und geben HTML zurück. Neue Seite: in `SEITEN`, `SYMBOLE` und `rendern()` eintragen.
- Nach jeder Datenänderung `geaendert()`, danach `rendern()`. Dialoge über `modal()`; dort rendert `modalBestaetigen()`.
- Neue Zahlen- oder Datumsfelder in `FELD_ZAHL` oder `FELD_DATUM` eintragen. `datenPruefen()` lässt beim Laden nur gültige Werte durch.
- Neue Datenfelder müssen bei alten Beständen fehlen dürfen. Nötige Umbauten in `zustandMigrieren()`.
