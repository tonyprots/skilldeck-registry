---
name: market-sizing
title: "Объём рынка: TAM, SAM, SOM"
summary: "Оценивает рынок сверху вниз и снизу вверх по данным из веба. Допущения, на которых держится оценка, выписывает отдельно."
origin: curated
author:
  name: Pawel Huryn
  url: https://github.com/phuryn
source:
  repo: phuryn/pm-skills
  path: pm-market-research/skills/market-sizing
  commit: "9af7bfd0bc47"
license: MIT
agents: [claude-code, codex]
roles: [founder, analyst, product]
tasks: [product, research]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно оценить объём рынка, чтобы подготовить питч инвесторам, взвесить выход на рынок или выбрать направление"
  how: "Оценивает TAM, SAM и SOM сверху вниз и снизу вверх по данным из веба и сводит обе оценки"
  gives: "Отчёт с таблицей TAM, SAM, SOM, прогнозом на 2–3 года и допущениями"
  needs: "Ничего, кроме агента"
---

Сколько можно выручить за год на подписке для пекарен вашего региона? Для оценки рынка агент сопоставит два расчёта. Первый опирается на данные по отрасли, второй — на число подходящих пекарен и цену подписки. Если цифры разойдутся, можно сверить допущения обоих расчётов.
