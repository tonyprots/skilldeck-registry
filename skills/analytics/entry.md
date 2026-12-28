---
name: analytics
title: "План трекинга и проверка метрик"
summary: "Составляет план событий и UTM-меток, проверяет, правильно ли посчитана метрика. Для GA4, GTM, Mixpanel, PostHog."
origin: curated
author:
  name: Corey Haines
  url: https://github.com/coreyhaines31
source:
  repo: coreyhaines31/marketingskills
  path: skills/analytics
  commit: "5b2b400eec1e"
license: MIT
agents: [claude-code, codex]
roles: [analyst, marketer]
tasks: [data, marketing]
scan:
  date: "2026-11-21"
  files: 5
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно завести аналитику с нуля, навести порядок в событиях или проверить расчёт метрики"
  how: "Составляет план событий с именами по схеме «объект_действие» и правила UTM, сверяет окна наблюдения в метриках"
  gives: "План трекинга: события, свойства, конверсии, правила UTM"
  needs: "Доступ к GA4, GTM, Mixpanel или PostHog — для внедрения плана"
---

Люди нажимают «Оплатить», но часть из них закрывает страницу банка. Чтобы различать попытки и покупки, попросите агента описать два события и указать, в какой момент записывать каждое. По этому плану можно сверить отчёт со списком заказов.
