---
name: defuddle
title: "Чистый Markdown из веб-страницы"
summary: "Достаёт со страницы основной текст без меню и рекламы и отдаёт его в Markdown."
origin: curated
author:
  name: Obsidian
  url: https://github.com/obsidianmd
source:
  repo: obsidianmd/obsidian-skills
  path: plugins/obsidian/skills/defuddle
  commit: "b110b2f8e9eb"
license: MIT
agents: [claude-code, codex]
roles: [researcher, writer]
tasks: [research]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно забрать текст статьи со страницы в чистом Markdown без ручной чистки"
  how: "Вызывает Defuddle CLI: срезает со страницы меню и рекламу и отдаёт основной текст"
  gives: "Markdown-файл с текстом страницы или её метаданные"
  needs: "Node.js и Defuddle CLI (npm install -g defuddle)"
---

Вместе со статьёй в заметки часто попадают ссылки на соседние рубрики и предложение подписаться. Передайте агенту адрес страницы. Утилита Defuddle CLI сохранит основной текст в Markdown. Её устанавливают отдельно через npm.
