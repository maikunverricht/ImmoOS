---
paths:
  - "index.html"
---

# Buchungslogik, die nicht kippen darf

- **Eine Soll-Buchung je Mietverhältnis und Monat**, über die Gesamtmiete. Getrennte Soll-Buchungen würden den Abgleich mit dem Kontoauszug brechen, denn dort steht eine Überweisung.
- **Aufteilung erst beim Eingang:** `eingangBestaetigen` teilt in Kaltmiete, Garage, NK-Vorauszahlung und Heizkosten-Vorauszahlung. Die Summe der Teile ist immer der eingegangene Betrag.
- **Zufluss zählt:** gebucht wird mit dem Zahldatum vom Kontoauszug, nicht mit dem Fälligkeitsdatum.
- **Bilanz und Steuer rechnen nur mit Ist-Buchungen.**
- Eine abgeschlossene Nebenkostenabrechnung wird nicht mehr geändert.
- Zuführungen zur Erhaltungsrücklage nur nachrichtlich zeigen, nicht als Werbungskosten abziehen.
- **Nebenkosten, Vorauszahlungen:** abgezogen wird nur, was gezahlt wurde, und zwar für die Monate des Zeitraums (`nkVorauszahlungen`). Änderungen der Vorauszahlung stehen mit Datum in `mieterhoehungen`, nie rückwirkend überschreiben.
- **Nebenkosten, Direktzuordnung:** Kosten trägt nur die Wohneinheit aus der Buchung. Kosten ohne Wohneinheit werden nicht umgelegt, sondern gemeldet.
- **Nebenkosten, Abschluss:** Nachzahlung und Guthaben sind Soll-Buchungen (`quelle:"Nebenkosten"`), Guthaben negativ. Erst die bestätigte Zahlung wird Ist. Nicht gezahlte Vorauszahlungen werden aus den Miet-Soll-Buchungen ausgebucht (`nkAusgebucht`), sonst stünden sie doppelt offen.
