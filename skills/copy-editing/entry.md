---
name: copy-editing
title: "Правка готового текста без переписывания"
summary: "Проходит по тексту семь раз, и у каждого прохода своя цель: ясность, тон, доказательства, конкретика и другие. Отдельно ищет штампы нейросети."
origin: curated
author:
  name: Corey Haines
  url: https://github.com/coreyhaines31
source:
  repo: coreyhaines31/marketingskills
  path: skills/copy-editing
  commit: "5b2b400eec1e"
license: MIT
agents: [claude-code, codex]
roles: [writer, marketer]
tasks: [writing, marketing]
scan:
  date: "2026-11-21"
  files: 5
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "готовый текст лендинга, рассылки или страницы надо подтянуть, не переписывая с нуля"
  how: "Семь проходов по готовому маркетинговому тексту с разными целями, для важных страниц — панель оценщиков"
  gives: "Правки с причиной каждой, при точечной правке — только изменённые строки"
  needs: "Ничего, кроме агента"
---

«Доставляем быстро» для покупателя может означать и час, и три дня. Дайте агенту готовую страницу доставки и попросите отметить такие обещания. Возле каждой правки он объяснит, что осталось неясным и где нужны доказательства.
