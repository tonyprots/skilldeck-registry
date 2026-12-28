---
name: ab-testing
title: "A/B-тесты: план и чтение итогов"
summary: "Готовит гипотезу, считает выборку и срок, проверяет значимость и отвечает, можно ли останавливать тест."
origin: curated
author:
  name: Corey Haines
  url: https://github.com/coreyhaines31
source:
  repo: coreyhaines31/marketingskills
  path: skills/ab-testing
  commit: "5b2b400eec1e"
license: MIT
agents: [claude-code, codex]
roles: [analyst, product, marketer]
tasks: [data, product]
scan:
  date: "2026-11-21"
  files: 4
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно спланировать A/B-тест или решить, можно ли верить итогу и останавливать тест"
  how: "Пишет гипотезу по шаблону, берёт размер выборки из таблицы, ведёт по чек-листам запуска и разбора итогов"
  gives: "План теста с гипотезой, метриками и размером выборки или разбор итогов"
  needs: "Ничего, кроме агента"
---

В первый день на новую кнопку нажимают чаще. Стоит ли уже показывать её всем? Укажите посещаемость, обычную долю кликов и минимальный прирост, который хотите заметить. Агент оценит, сколько посетителей нужно для сравнения и когда подводить итоги.
