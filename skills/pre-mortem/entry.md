---
name: pre-mortem
title: "Премортем перед запуском"
summary: "Представляет, что запуск провалился, и разбирает риски: какие реальны, какие раздуты, о каких молчат. Реальные делит по срочности: закрыть до запуска, сразу после или наблюдать."
origin: curated
author:
  name: Pawel Huryn
  url: https://github.com/phuryn
source:
  repo: phuryn/pm-skills
  path: pm-execution/skills/pre-mortem
  commit: "9af7bfd0bc47"
license: MIT
agents: [claude-code, codex]
roles: [product, manager]
tasks: [product, planning]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "перед запуском нужно разобрать по PRD или плану, что может пойти не так"
  how: "Представляет, что запуск через 14 дней провалился, делит риски на тигров, бумажных тигров и слонов, тигров — по срочности"
  gives: "Файл PreMortem-[продукт]-[дата].md с планами по блокерам запуска"
  needs: "Ничего, кроме агента"
---

Прошло две недели после открытия записи на курсы, а группы пустуют. Что могло помешать людям записаться? Разберите с агентом такой исход ещё до запуска. В плане будет видно, что стоит проверить до открытия записи и за чем следить в первые дни.
