---
name: obsidian-bases
title: "Таблицы и карточки из заметок Obsidian"
summary: "Собирает заметки в таблицу, список или набор карточек. По свойствам заметок можно отобрать нужные записи, рассортировать их и разбить на группы."
origin: curated
author:
  name: Obsidian
  url: https://github.com/obsidianmd
source:
  repo: obsidianmd/obsidian-skills
  path: plugins/obsidian/skills/obsidian-bases
  commit: "43d0e1faa2c6"
license: MIT
agents: [claude-code, codex]
roles: [universal, researcher, writer]
tasks: [learning]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Создаёт или меняет файл .base либо вставляет блок в заметку. На канбан-доске в Obsidian 1.14 и новее можно сгруппировать карточки по папкам. Если перетащить карточку в другой столбец, файл заметки переместится в соответствующую папку."
compare:
  pick: "хотите видеть в одной таблице все заметки с нужной меткой или статусом"
  how: "Подбирает свойства для столбцов, настраивает фильтры и порядок строк, разбивает записи на группы"
  gives: "Файл .base или блок в заметке Obsidian"
  needs: "Хранилище заметок Obsidian с включённым плагином Bases"
---

Для каждой книги вы завели заметку с автором и статусом чтения. Попросите собрать таблицу непрочитанных книг и отсортировать их по автору. Когда отметите книгу как прочитанную, она исчезнет из списка.
