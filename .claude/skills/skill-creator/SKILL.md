---
name: skill-creator
description: Macht aus einem wiederkehrenden Ablauf in diesem Repo einen Skill und testet ihn. Verwenden, wenn derselbe Ablauf zum zweiten oder dritten Mal erklärt wird.
---

# Skill anlegen

1. Prüfen, ob ein vorhandener Skill erweitert werden kann.
2. Drei echte Anfragen sammeln, bei denen er greifen soll, und eine ähnliche, bei der nicht.
3. `.claude/skills/<name>/SKILL.md` anlegen. Name klein mit Bindestrichen. Die Beschreibung sagt, **was** er tut und **wann** er gilt, mit Wörtern, die der Nutzer benutzt.
4. Nur aufnehmen, was Claude nicht schon weiß: Namen, Reihenfolge, Fallstricke, Grenzen. Lange Tabellen in eine Datei daneben.
5. Testen: die Anfragen aus Schritt 2 in einer frischen Sitzung stellen. Greift er? Ist das Ergebnis besser als ohne? Sonst Beschreibung oder Inhalt nachbessern.
6. In der Liste in `CLAUDE.md` eintragen.
