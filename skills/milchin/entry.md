---
name: milchin
title: "Типограф русского текста без модели"
summary: "Ёлочки, тире, неразрывные пробелы, многоточие и чистка невидимых символов по однозначным правилам. Скрипт на Python, ноль токенов."
origin: curated
author:
  name: beaverbeard
  url: https://github.com/beaverbeard
source:
  repo: beaverbeard/milchin
  path: .claude/skills/milchin
  commit: "89bb7b8f4aed"
license: MIT
agents: [claude-code]
roles: [writer]
tasks: [russian-text]
scan:
  date: "2026-12-28"
  files: 5
  scripts: 1
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: [milchin.py]
  note: "Невидимые символы встречаются в списке знаков для очистки текста и в тестовом примере."
---

Скрипт на Python правит типографику. Отдельным списком можно передать цитаты, которые нужно сохранить дословно.
