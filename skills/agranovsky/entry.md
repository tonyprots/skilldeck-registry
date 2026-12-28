---
name: agranovsky
title: "Фактчекинг текстов после нейросети"
summary: "Проверяет каждое фактическое утверждение по источникам: выдуманные числа, цитаты, законы и ссылки. Стиль и грамматику не трогает."
origin: curated
author:
  name: beaverbeard
  url: https://github.com/beaverbeard
source:
  repo: beaverbeard/agranovsky
  path: .claude/skills/agranovsky
  commit: "f92d79f8305c"
license: MIT
agents: [claude-code]
roles: [writer, researcher, marketer]
tasks: [russian-text]
scan:
  date: "2026-12-28"
  files: 4
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "Для поиска источников агент может отправлять запросы в интернет. Конфиденциальный текст сверяйте только с приложенными материалами."
---

В режиме «Источники приложены» сверяет утверждения только с теми материалами, которые вы ему дали.
