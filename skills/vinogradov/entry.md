---
name: vinogradov
title: "Профиль авторского стиля по образцам текста"
summary: "Виноградов изучает лексику, ритм и композицию текстов автора. По ним собирает профиль стиля для Бахтина."
origin: curated
author:
  name: beaverbeard
  url: https://github.com/beaverbeard
source:
  repo: beaverbeard/vinogradov
  include: [SKILL.md, LICENSE, references, scripts]
  commit: "1fed88eae21a"
license: MIT
agents: [claude-code]
roles: [writer]
tasks: [russian-text]
scan:
  date: "2026-12-28"
  files: 10
  scripts: 2
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: [scripts/analyze_corpus.py]
  note: "Анализатор пропускает невидимый знак, который соединяет части эмодзи. Если вы попросите составить профиль стиля, агент сохранит его вместе с цитатами из образцов в ~/.claude/skills/."
---

Для профиля можно выбрать отдельные тексты. Передавать агенту весь архив переписки не требуется.
