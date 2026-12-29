---
name: html-report-design
title: "Отчёт в HTML для печати на А4"
summary: "Начинает отчёт с главного вывода, подкрепляет его таблицами и диаграммами, а в конце перечисляет дальнейшие шаги, сроки и ответственных."
origin: curated
author:
  name: Ted0321
  url: https://github.com/Ted0321
source:
  repo: Ted0321/kotetsu-work-ai-skills
  path: skills/html-report-design
  commit: "bed0ba4f5720"
license: MIT
agents: [claude-code, codex, cursor]
roles: [analyst, manager, product]
tasks: [documents]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 5
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "В шаблоне нет скриптов и внешних загрузок. Инструкция на японском может сработать на любой запрос об HTML. Числа в примере не сходятся. Сверьте расчёты со своими данными."
compare:
  pick: "нужен отчёт с таблицами и диаграммами, который удобно читать в браузере и распечатать"
  how: "Начинает с вывода, подбирает к нему данные и рисует диаграммы в SVG прямо на странице"
  gives: "Светлая страница HTML с разметкой для печати на А4"
  needs: "Исходные данные и браузер для просмотра и печати"
---

За три дня магазин продал 12, 16 и 9 рюкзаков. Попросите составить отчёт по-русски, взять только эти числа и показать продажи по дням на диаграмме. Сверьте итог перед печатью — 37 рюкзаков.
