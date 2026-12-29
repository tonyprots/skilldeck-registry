---
name: threejs-animation
title: "Анимация персонажей и предметов в Three.js"
summary: "Задаёт скорость движения предметов независимо от частоты кадров. Помогает плавно перевести героя с шага на бег и совместить движения рук и ног."
origin: curated
author:
  name: CloudAI-X
  url: https://github.com/CloudAI-X
source:
  repo: CloudAI-X/threejs-skills
  path: skills/threejs-animation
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
  note: "В файле только инструкция и примеры кода для Three.js r188. В примере для измерения времени между кадрами используется THREE.Timer. Сверьте его с версией Three.js в проекте."
compare:
  pick: "предметы движутся с разной скоростью на разных экранах или герой резко меняет позу"
  how: "Вычисляет время между кадрами и при смене анимаций постепенно уменьшает долю одного движения и увеличивает долю другого"
  gives: "Код для движения объектов и плавной смены анимаций"
  needs: "Сцена в Three.js. Чтобы герой мог менять движения, нужна модель с готовыми анимациями"
---

На ноутбуке монета над сундуком вращается вдвое быстрее, чем на телефоне. Попросите агента задать один оборот за две секунды. За шесть секунд монета должна сделать три оборота и при 30, и при 60 кадрах в секунду.
