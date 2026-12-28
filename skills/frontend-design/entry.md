---
name: frontend-design
title: "Как выбрать оформление сайта"
summary: "Помогает выбрать палитру, шрифты и композицию под задачу сайта. До начала вёрстки агент сверяет эскиз с заданием."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/skills
  path: skills/frontend-design
  commit: "719bc4d77075"
license: Apache-2.0
agents: [claude-code, codex]
roles: [designer, developer]
tasks: [ui-design]
scan:
  date: "2026-12-28"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "В папке скилла только инструкция и лицензия. Код страницы пишет сам агент."
compare:
  pick: "вы уже знаете, для кого сайт и что на нём будут делать посетители, но ещё не выбрали оформление"
  how: "Сначала намечает расположение блоков и подбирает шрифты и цвета. Затем пишет код и оценивает результат"
  gives: "План оформления, схема страницы и код интерфейса"
  needs: "Для проверки по снимкам экрана нужен браузер"
---

Что показать на первом экране сайта мастерской — фотографию готовой вещи или кадр, на котором мастер её делает? Скилл помогает выбрать главное и подчинить этому решению композицию страницы.
