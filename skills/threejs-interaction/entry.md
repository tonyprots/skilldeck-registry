---
name: threejs-interaction
title: "Выбор и перетаскивание объектов в Three.js"
summary: "Определяет, на какой предмет игрок нажал мышью или пальцем. Пока игрок перетаскивает предмет, отключает вращение камеры."
origin: curated
author:
  name: CloudAI-X
  url: https://github.com/CloudAI-X
source:
  repo: CloudAI-X/threejs-skills
  path: skills/threejs-interaction
  commit: "9dd1234d3a3b"
license: MIT
agents: [claude-code, codex]
roles: [developer, designer]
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
  note: "Примеры кода обрабатывают нажатия и движения указателя в браузере. Координаты на сторонние сайты не отправляют."
compare:
  pick: "игроку нужно выбирать и перемещать предметы в трёхмерной сцене"
  how: "Учитывает положение игрового поля на странице и проводит луч от камеры через точку нажатия"
  gives: "Код для выбора и перемещения предмета мышью или пальцем"
  needs: "Сцена в Three.js, положение камеры и список предметов, которые можно двигать"
---

Вы тянете фишку на соседнюю клетку, и вместе с ней поворачивается вся доска. Попросите агента закрепить камеру, пока вы держите фишку. Когда вы отпустите её, доску снова можно будет повернуть.
