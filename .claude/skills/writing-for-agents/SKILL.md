---
name: writing-for-agents
description: Schreibt oder kürzt CLAUDE.md, Regeln und Skills für dieses Repo. Verwenden, wenn eine Arbeitsregel dauerhaft gelten soll oder diese Dateien unübersichtlich werden.
---

# Regeln für Claude schreiben

Wohin gehört es?

| Inhalt | Ort |
|---|---|
| gilt immer, wenige Zeilen | `CLAUDE.md` |
| gilt für bestimmte Dateien | `.claude/rules/` mit `paths` |
| Ablauf oder Nachschlagewerk für einen Anlass | `.claude/skills/` |
| muss ausnahmslos passieren | Hook in `.claude/settings.json` |
| nur für diesen Rechner | `CLAUDE.local.md` |

- Nur aufschreiben, was Claude ohne den Satz falsch machen würde.
- Zur Regel den Grund nennen, wenn er nicht offensichtlich ist.
- Jede Regel an genau einem Ort. Vor dem Ergänzen suchen, ob es sie schon gibt.
- Veraltetes löschen, nicht danebenschreiben.
