---
name: animate
title: "Анимация интерфейса с нуля"
summary: "Проводит через решения по порядку: нужна ли анимация, зачем, чем делать, кривая и длительность, как прерывается и уходит."
origin: curated
author:
  name: Emil Kowalski
  url: https://github.com/emilkowalski
source:
  repo: emilkowalski/skills
  path: skills/animate
  commit: "64eb3deb9a5f"
license: MIT
agents: [claude-code, codex]
roles: [designer, developer]
tasks: [ui-design]
scan:
  date: "2026-11-21"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно добавить движение в компонент и сначала решить, стоит ли его анимировать"
  how: "Идёт по шагам: нужна ли анимация вообще, зачем, чем делать, кривая и длительность, прерывание, исчезновение"
  gives: "Код анимации и пара строк о выбранных параметрах"
  needs: "Ничего, кроме агента"
---

Пользователь закрывает меню и тут же нажимает кнопку снова. Как открыть меню, если оно ещё не успело исчезнуть? Агент предложит, как прервать переход, подберёт длительность движения и покажет, где это задать в коде.
