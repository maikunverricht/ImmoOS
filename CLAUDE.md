# ImmoOS

Verwaltung privater Immobilien. In der App heißt das Werkzeug „ImmoTool“.

Live: <https://maikunverricht.github.io/ImmoOS/>, eingebettet im [Kontor](https://github.com/maikunverricht/Kontor).

## Aufbau

- Eine einzige `index.html` mit CSS und JavaScript darin. Kein Build, kein Paketmanager, kein Server.
- Daten bleiben im Browser des Geräts oder in einer Datei, die der Nutzer selbst verknüpft.

## Daten

- Bestand in der IndexedDB `immotool`, Lager `daten`, oder in einer verknüpften Datei `immotool-daten.json`.
- Neuer Speicherschlüssel oder neue Datenbank: in der Sicherung des Kontors eintragen (siehe `CLAUDE.md` im Kontor-Repo), sonst fehlen die Daten in „Alles sichern“.

## Aussehen

- Vor jeder Arbeit an der Oberfläche den Skill `werkbank-stil` lesen: im Kontor-Repo unter `.claude/skills/werkbank-stil/SKILL.md` ([online](https://github.com/maikunverricht/Kontor/blob/main/.claude/skills/werkbank-stil/SKILL.md)). Er ist die einzige Quelle für den gemeinsamen Stil, hier nichts davon wiederholen.
- Danach den Skill `immo-oberflaeche` lesen: Knopfformen und Flächen, die nur ImmoOS hat.
- ImmoOS hat einen eigenen Block „Werkbank-Leitstand · ImmoOS“ mit eigenen Variablen (`--bg`, `--panel`, `--akzent`). Den gemeinsamen Block der anderen Werkzeuge hier nicht einsetzen.

## Arbeitsweise

- Antworten, Oberflächentexte, Kommentare und Commits auf Deutsch.
- Vor jedem Merge Darstellung **und** Funktion im Browser testen: Rechner und iPhone-Breite, hell und dunkel. Das iPhone ist das wichtigste Handy. Wurde nur in Chromium getestet, das dazusagen, denn Safari verhält sich anders.
- `main` ist live: GitHub Pages liefert den Stand nach dem Merge aus, es dauert einige Minuten. Deshalb über Branch und Pull Request arbeiten.
- Das Repo ist öffentlich. Keine echten Kunden-, Personal- oder Lohndaten, Stundensätze, Schlüssel oder Zugänge einchecken, auch nicht als Beispiel.
- Bei größeren Wünschen zuerst die offenen Punkte klären, dann bauen.

## Ordner `.claude/`

- `rules/`: Code, Buchungslogik, Prüfen. Gelten von selbst.
- `commands/`: `/pruefen`, `/ausliefern`
- `agents/`: `pruefer-oberflaeche`, `pruefer-zahlen`
- `hooks/`: prüft `index.html` nach jeder Änderung und hält Datendateien aus Commits heraus. Braucht Node.
- `skills/` fürs Fach: `immo-oberflaeche`, `jahreswerte`
- `skills/` für den Weg von der Idee zum Auftrag, einzeln nutzbar: `/brainstorming` → `/grill-me` → `/research` → `/prompt-master` → `/writing-plans` → `/writing-for-agents` → `/humanizer` → `/skill-creator` → `/handoff`
