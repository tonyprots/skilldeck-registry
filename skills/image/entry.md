---
name: image
title: "Промпты для генераторов картинок"
summary: "Пишет готовый промпт для Nano Banana или GPT Image и подсказывает, какую модель, качество и размер выбрать. Картинку по этому промпту рисует генератор."
origin: curated
author:
  name: Serge Shima
  url: https://github.com/smixs
source:
  repo: smixs/visual-skills
  path: image
  commit: "61a60d317f0f"
license: CC-BY-4.0
agents: [claude-code, codex]
roles: [designer, marketer]
tasks: [graphics]
scan:
  date: "2026-11-21"
  files: 24
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "картинку будет рисовать Nano Banana или GPT Image и нужен промпт под конкретную модель"
  how: "Сам не рисует: выбирает модель и пишет промпт под её синтаксис по справочнику для каждой модели"
  gives: "Промпт с моделью, качеством и размером, готовый к копированию"
  needs: "Доступ к Nano Banana или GPT Image 2.5, чтобы получить саму картинку"
---

Для обложки нужна фотография чашки, причём слева должно остаться место для названия. Опишите, где будет стоять заголовок и какой формы обложка. Агент подберёт размер и подготовит запрос, который можно вставить в Nano Banana или GPT Image.
