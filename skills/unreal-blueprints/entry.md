---
name: unreal-blueprints
title: "Логика игры в Unreal Engine на Blueprints"
summary: "Показывает, какие узлы соединить в визуальном редакторе, чтобы дверь открывалась, когда герой подходит, а полоска здоровья менялась, когда он получает урон."
origin: curated
author:
  name: gamedev-skills
  url: https://github.com/gamedev-skills
source:
  repo: gamedev-skills/awesome-gamedev-agent-skills
  path: skills/unreal/unreal-blueprints
  commit: "07bce98d05ba"
license: Apache-2.0
agents: [claude-code, codex]
roles: [developer, designer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Без подключения к редактору агент описывает схему по узлам. При доступе к проекту может изменить Blueprint, запустить компиляцию и тесты, записать отчёт."
compare:
  pick: "собираете игровую логику в Unreal Engine и хотите обойтись без C++"
  how: "Выбирает событие, которое запустит действие, и показывает, как один объект сообщает об этом событии другому"
  gives: "Пошаговая схема соединений или правка в редакторе, если он подключён к агенту"
  needs: "Для схемы достаточно описания сцены, для сборки и проверки нужен Unreal Engine 5"
---

К двери подошёл герой, и она открылась. Дверь закрылась, к ней подкатился мяч, и она снова открылась. Попросите показать, где в схеме проверить, умеет ли объект у двери её открывать. Испытайте оба случая в редакторе.
