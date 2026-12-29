---
name: unity-navmesh
title: "Поиск пути для персонажей в Unity"
summary: "Помогает выяснить, почему охранник застревает в дверях или идёт сквозь ящики. Показывает, где персонаж может пройти и как ему обойти препятствие."
origin: curated
author:
  name: gamedev-skills
  url: https://github.com/gamedev-skills
source:
  repo: gamedev-skills/awesome-gamedev-agent-skills
  path: skills/unity/unity-navmesh
  commit: "07bce98d05ba"
license: Apache-2.0
agents: [claude-code, codex]
roles: [developer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 1
  scripts: 0
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Для проверки пути агент может запустить код в Unity. Перед тем как добавить пакет AI Navigation, агент должен спросить разрешение. Когда редактор пересчитывает навигационную сетку, он сохраняет её в проекте."
compare:
  pick: "противник видит игрока и застревает по пути к нему"
  how: "Сверяет размер персонажа с шириной прохода, проверяет карту доступных поверхностей и ищет разрывы на пути к цели"
  gives: "Настройки навигации и пример кода на C# для погони с проверкой, можно ли добраться до цели"
  needs: "Проект Unity 6 с пакетом AI Navigation и сцена с персонажем и целью"
---

Из караульной во двор ведут две двери. Попросите проложить для охранника короткий путь к игроку через первую дверь. Перекройте проход ящиком. Выберет ли охранник вторую дверь? Закройте обе и убедитесь, что он останавливается.
