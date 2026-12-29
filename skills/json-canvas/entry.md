---
name: json-canvas
title: "Доска со связанными заметками в Obsidian"
summary: "Раскладывает тексты, файлы и ссылки по карточкам на доске. Объединяет карточки в группы, соединяет их стрелками и подписывает связи."
origin: curated
author:
  name: Obsidian
  url: https://github.com/obsidianmd
source:
  repo: obsidianmd/obsidian-skills
  path: plugins/obsidian/skills/json-canvas
  commit: "43d0e1faa2c6"
license: MIT
agents: [claude-code, codex]
roles: [universal, researcher, designer]
tasks: [learning, diagrams]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Читает и может перезаписать выбранный файл .canvas. Скилл сам не обращается к сети. При открытии доски редактор может загрузить содержимое внешних ссылок."
compare:
  pick: "хотите разложить заметки по группам и передвигать их на общей доске"
  how: "Задаёт положение и размер каждой карточки, объединяет карточки в группы и проводит между ними стрелки"
  gives: "Доска в файле .canvas, на которой можно двигать карточки"
  needs: "Для просмотра нужен Obsidian или другой редактор с поддержкой JSON Canvas"
---

Билеты, брони гостиниц и списки интересных мест лежат в разных заметках. Попросите собрать их на новой доске, сгруппировать по городам и показать стрелками маршрут поездки.
