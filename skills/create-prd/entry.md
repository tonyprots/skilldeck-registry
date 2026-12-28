---
name: create-prd
title: "Документ требований (PRD) на одну-две страницы"
summary: "Пишет короткий документ требований по шаблону из восьми разделов, в том числе сегментов, ценности, решения и релиза. Чего не знает, выносит в открытые вопросы."
origin: curated
author:
  name: Pawel Huryn
  url: https://github.com/phuryn
source:
  repo: phuryn/pm-skills
  path: pm-execution/skills/create-prd
  commit: "9af7bfd0bc47"
license: MIT
agents: [claude-code, codex]
roles: [product]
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
  pick: "нужен короткий документ требований к первой версии продукта или ревью готового PRD"
  how: "Задаёт до трёх вопросов, ищет в вебе, пишет PRD из восьми разделов, ценность — по шаблону из шести частей"
  gives: "Файл PRD-[название].md на одну-две страницы"
  needs: "Ничего, кроме агента"
---

Команда договорилась добавить самовывоз. Где можно забрать заказ? Кому предложат самовывоз и что войдёт в первый выпуск? Агент соберёт ответы в короткий документ с требованиями и вынесет нерешённые вопросы в отдельный список.
