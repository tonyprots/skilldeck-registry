---
name: godot-gdscript-patterns
title: "Состояния персонажа и события в Godot"
summary: "Показывает на примерах GDScript, как переключать персонажа между движением и атакой, учитывать урон и обновлять индикатор здоровья."
origin: curated
author:
  name: Seth Hobson
  url: https://github.com/wshobson
source:
  repo: wshobson/agents
  path: plugins/game-development/skills/godot-gdscript-patterns
  commit: "6bd882757248"
license: MIT
agents: [claude-code, codex]
roles: [developer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 3
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "В папке только текст с примерами кода. В игре эти примеры могут перезаписать user://high_score.save и user://savegame.save, а второй файл ещё и удалить. В коде стоит заглушка для пароля."
compare:
  pick: "хотите отделить расчёт урона от кода, который рисует полоску здоровья"
  how: "Выносит здоровье героя в отдельный узел, который посылает сигнал интерфейсу, когда герой получает урон"
  gives: "Примеры кода на GDScript и схема связи игровых объектов через сигналы"
  needs: "Для запуска примеров нужен проект Godot 4 — сверьте имена узлов и действий с теми, что в вашей сцене"
---

У героя три сердца. Попросите сделать так, чтобы шипы отнимали одно сердце, а на экране сразу оставалось два. Пусть за здоровье отвечает герой, а индикатор получает новое значение по сигналу. Проверьте, что при последнем ударе индикатор показывает ноль.
