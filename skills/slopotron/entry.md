---
name: slopotron
title: "Чистка русского текста от ИИ-маркеров"
summary: "Находит канцелярит и мёртвые паттерны, по которым видно нейросеть, и правит их или только перечисляет. Логику и структуру текста не трогает."
origin: curated
author:
  name: beaverbeard
  url: https://github.com/beaverbeard
source:
  repo: beaverbeard/slopotron
  path: .claude/skills/slopotron
  commit: "1c41a05d526d"
license: MIT
agents: [claude-code]
roles: [writer, marketer]
tasks: [russian-text]
scan:
  date: "2026-12-28"
  files: 28
  scripts: 2
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
---

В комплект входят два скрипта на Python для поиска признаков машинного текста и сравнения версий.
