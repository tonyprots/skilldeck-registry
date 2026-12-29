---
name: input-keyboard-mouse-touch
title: "Клавиатура, мышь и касания экрана в Phaser"
summary: "Связывает действия игрока с клавишами, кнопками мыши и касаниями экрана. Помогает перетаскивать предметы и вводить имя игрока, не двигая героя."
origin: curated
author:
  name: Phaser Studio
  url: https://github.com/phaserjs
source:
  repo: phaserjs/phaser
  path: skills/input-keyboard-mouse-touch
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
  note: "В примерах игра может перехватывать нажатия клавиш и удерживать указатель мыши. Пока игрок печатает, возвращайте управление клавиатурой полю ввода. Оставьте игроку возможность освободить указатель по Esc."
compare:
  pick: "нужно настроить управление игрой на компьютере и телефоне или устранить конфликт с полем ввода"
  how: "Назначает действия клавишам и касаниям, отключает управление с клавиатуры на время ввода текста"
  gives: "Код для обработки нажатий, касаний и перетаскивания"
  needs: "Сцена в Phaser и список действий игрока для каждого устройства"
---

Игрок вводит псевдоним ada, а герой шагает влево и вправо при нажатии клавиш A и D. Попросите агента отключить управление героем, пока курсор в поле имени. После щелчка по игровому полю клавиши должны снова двигать героя.
