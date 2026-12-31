---
name: understand
title: "Граф знаний по кодовой базе"
summary: "Разбирает проект, строит граф архитектуры, компонентов и связей и показывает его на интерактивной панели."
origin: curated
author:
  name: EgonexAI
  url: https://github.com/Egonex-AI
source:
  repo: KnowifyLab/Understand-Anything
  path: understand-anything-plugin/skills/understand
  commit: "bb70fdb0489f"
license: MIT
agents: [claude-code]
roles: [developer, manager]
tasks: [coding]
scan:
  date: "2026-11-21"
  files: 57
  scripts: 15
  runs_commands: true
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "в незнакомом проекте нужно увидеть слои, компоненты и связи на одной карте"
  how: "Делит проект на пачки файлов, разбирает их субагентами и собирает граф; после коммитов может обновлять его"
  gives: "Файл knowledge-graph.json и интерактивная панель с графом и экскурсией по коду"
  needs: "Плагин Understand-Anything для Claude Code, Node 22+, pnpm 10+, Python"
---

В первый день на проекте нужно разобраться, как заказ попадает с сайта на склад. Команда `/understand` в плагине Claude Code построит карту проекта. На ней можно пройти по связям между модулями и выбрать, с каких файлов начать чтение.
