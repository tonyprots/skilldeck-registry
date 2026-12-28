---
name: obsidian-markdown
title: "Связанные заметки в Obsidian"
summary: "Оформляет конспект в Markdown, связывает заметки, вставляет фрагменты других записей и добавляет свойства для поиска."
origin: curated
author:
  name: Obsidian
  url: https://github.com/obsidianmd
source:
  repo: obsidianmd/obsidian-skills
  path: plugins/obsidian/skills/obsidian-markdown
  commit: "43d0e1faa2c6"
license: MIT
agents: [claude-code, codex]
roles: [universal, researcher, writer]
tasks: [learning]
scan:
  date: "2026-12-28"
  files: 4
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "В комплекте инструкция и три справочных файла. Агент читает настройки хранилища и работает с выбранными заметками."
compare:
  pick: "хотите собрать в одной заметке ссылки на первоисточники, цитаты и свои вопросы"
  how: "Сверяется с настройками хранилища и оформляет ссылки, вложения, сноски и выделенные блоки по правилам Obsidian"
  gives: "Файл Markdown со свойствами и ссылками на другие заметки"
  needs: "Для просмотра связей и вложений нужен Obsidian"
---

Вы ведёте конспект курса и отдельно записываете определения. Попросите встроить в конспект фрагмент заметки с определением. Когда вы уточните формулировку в исходной заметке, она обновится и в конспекте.
