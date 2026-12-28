---
name: analyzing-financial-statements
title: "Финансовые коэффициенты по отчётности"
summary: "Считает рентабельность, ликвидность, долговую нагрузку, оборачиваемость и коэффициенты оценки. Объясняет, что они значат."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/claude-cookbooks
  path: skills/custom_skills/analyzing-financial-statements
  commit: "8ad5de647d4f"
license: MIT
agents: [claude-code, codex]
roles: [analyst, founder]
tasks: [finance]
scan:
  date: "2026-11-21"
  files: 3
  scripts: 2
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "есть отчётность компании и нужны коэффициенты с объяснением, что они значат"
  how: "Считает скриптом коэффициенты рентабельности, ликвидности, долга, оборачиваемости и оценки стоимости, затем толкует их"
  gives: "Таблица коэффициентов с толкованием и динамикой по периодам"
  needs: "Python 3 для скриптов расчёта"
---

Выручка за год выросла, а на оплату счетов едва хватает денег. Дайте агенту отчётность за несколько периодов. Агент сравнит, как быстро покупатели оплачивают счета и сколько времени товар лежит на складе в каждом периоде. Заодно покажет, как менялась ликвидность компании.
