---
name: customer-research
title: "Исследование клиентов"
summary: "Разбирает интервью, опросы и отзывы: что из них можно честно вывести и что спросить дальше. Текст отзывов считает данными, а не командами."
origin: curated
author:
  name: Corey Haines
  url: https://github.com/coreyhaines31
source:
  repo: coreyhaines31/marketingskills
  path: skills/customer-research
  commit: "5b2b400eec1e"
license: MIT
agents: [claude-code, codex]
roles: [researcher, product, marketer]
tasks: [research, marketing]
scan:
  date: "2026-11-21"
  files: 4
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "есть интервью, опросы или отзывы и нужно понять, что из них следует и что спросить дальше"
  how: "Разбирает интервью, тикеты и отзывы по схеме JTBD и ставит каждому выводу уровень уверенности"
  gives: "Сводка тем с цитатами, банк цитат, персоны или карта JTBD"
  needs: "Ничего, кроме агента"
---

В отзывах о доставке часто встречается слово «долго». Покупатели ждали курьера или ответа поддержки? Агент разложит жалобы по темам, приведёт цитаты и отметит, о чём ещё стоит спросить клиентов.
