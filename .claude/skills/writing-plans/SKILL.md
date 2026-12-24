---
name: writing-plans
description: Zerlegt ein größeres Vorhaben an ImmoOS in kleine, einzeln prüfbare Schritte. Verwenden, bevor mehrere Seiten oder die Datenstruktur geändert werden.
---

# In Schritte zerlegen

- Jeder Schritt lässt die App lauffähig zurück und passt in einen Commit.
- Reihenfolge: Datenfeld und `zustandMigrieren()`, dann Rechenlogik, dann Anzeige, dann Feinschliff.
- Riskantes zuerst.

Je Schritt: was sich ändert, betroffene Funktionen, wie man es prüft.

Am Ende nennen: wie alte Datenbestände damit umgehen, ob die Sicherung im Kontor angepasst werden muss und wie man zurückkommt. Den Plan zeigen, bevor gebaut wird.
