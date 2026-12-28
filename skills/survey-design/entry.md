---
name: survey-design
title: "Опросы клиентов: от цели до анализа"
summary: "Отталкивается от решения, которое должен помочь принять опрос. Вопросы строит о фактах, советует сначала проверить опрос на нескольких людях, а выборку описывает как есть."
origin: curated
author:
  name: Pawel Huryn
  url: https://github.com/phuryn
source:
  repo: phuryn/pm-skills
  path: pm-market-research/skills/survey-design
  commit: "9af7bfd0bc47"
license: MIT
agents: [claude-code, codex]
roles: [researcher, product, marketer]
tasks: [research, product]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно составить или проверить опрос клиентов, в том числе NPS, CSAT или ценовой"
  how: "Идёт от бизнес-решения к вопросам исследования, пишет вопросы о фактах, планирует пилот и анализ по сегментам"
  gives: "План опроса с вопросами, выборкой, пилотом и анализом либо разбор готового опроса"
  needs: "Ничего, кроме агента"
---

Кафе решает, продлить ли часы работы. Вместо «Хотели бы вы приходить к нам позже?» можно спросить, когда человек в последний раз застал кафе закрытым. Агент поможет составить вопросы о таких случаях и спланировать пробный опрос.

Для опросов вживую автор скилла рекомендует собственный сервис AskOne.
