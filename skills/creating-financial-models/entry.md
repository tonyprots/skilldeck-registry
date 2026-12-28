---
name: creating-financial-models
title: "Финансовая модель: DCF и сценарии"
summary: "Строит модель дисконтированных денежных потоков и сценарии, проводит анализ чувствительности и симуляцию Монте-Карло."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/claude-cookbooks
  path: skills/custom_skills/creating-financial-models
  commit: "8ad5de647d4f"
license: MIT
agents: [claude-code, codex]
roles: [analyst, founder]
tasks: [finance, data]
scan:
  date: "2026-11-21"
  files: 3
  scripts: 2
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно оценить компанию, проект или сделку по денежным потокам и проверить допущения"
  how: "Скриптами на Python строит DCF со сценариями и проверяет чувствительность; Монте-Карло — без готового скрипта"
  gives: "Модель DCF, таблицы чувствительности, сценарии и распределение оценки"
  needs: "Python с numpy и pandas"
---

Сколько будет стоить проект, если открытие второй точки отложится на полгода? Дайте агенту прогноз поступлений и расходов по периодам. Он сравнит сценарии и покажет, какие допущения сильнее всего влияют на оценку.
