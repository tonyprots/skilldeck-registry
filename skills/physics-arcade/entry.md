---
name: physics-arcade
title: "Прыжки и столкновения в Phaser"
summary: "Настраивает прыжки, сбор монет и движение платформ в двумерной игре. Различает твёрдые препятствия и предметы, сквозь которые герой может пройти."
origin: curated
author:
  name: Phaser Studio
  url: https://github.com/phaserjs
source:
  repo: phaserjs/phaser
  path: skills/physics-arcade
  commit: "f23171b8caf4"
license: MIT
agents: [claude-code, codex, cursor]
roles: [developer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "В файле только инструкция и примеры кода для Phaser 4.3. Физика Arcade рассчитывает столкновения кругов и прямоугольников. При повороте картинки прямоугольная область столкновения остаётся на месте."
compare:
  pick: "в двумерной игре герой должен бегать по платформам и собирать предметы"
  how: "Для прыжка проверяет, есть ли под ногами опора, а для сбора предмета — пересекается ли он с героем"
  gives: "Код для прыжков, столкновений с препятствиями и сбора предметов"
  needs: "Сцена в Phaser с включённой физикой Arcade"
---

Герой может второй раз прыгнуть в воздухе, если на лету задел монету. Попросите агента разрешить прыжок только с опоры. Монета должна исчезнуть и принести одно очко, а следующий прыжок станет доступен после приземления.
