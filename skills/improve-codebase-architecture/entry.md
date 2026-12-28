---
name: improve-codebase-architecture
title: "Где углубить модули в кодовой базе"
summary: "Ищет места, где мелкие модули стоит объединить в глубокие (простой интерфейс, много логики внутри), показывает отчёт в HTML и разбирает выбранный вариант."
origin: curated
author:
  name: Matt Pocock
  url: https://github.com/mattpocock
source:
  repo: mattpocock/skills
  path: skills/engineering/improve-codebase-architecture
  commit: "abeeaf95660b"
license: MIT
agents: [claude-code, codex]
roles: [developer]
tasks: [coding]
scan:
  date: "2026-11-21"
  files: 3
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "модули мелкие, код трудно тестировать и нужен список рефакторингов с обоснованием и разбор одного из них"
  how: "Запускается вручную: по горячим местам из истории git ищет мелкие модули под слияние и разбирает выбранный"
  gives: "HTML-отчёт с кандидатами и схемами «до и после», записи в GLOSSARY.md и ADR"
  needs: "Скиллы codebase-design, grilling и domain-modeling того же автора; git"
---

Стоит поменять правило округления скидки, и приходится править сразу несколько модулей. Попросите агента посмотреть, какие файлы часто меняются вместе. По схемам в отчёте можно выбрать, в каком модуле собрать весь расчёт скидки. Этот вариант агент разберёт подробнее.
