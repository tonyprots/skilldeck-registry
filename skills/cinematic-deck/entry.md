---
name: cinematic-deck
title: "Презентации с трёхмерными сценами"
summary: "Собирает презентацию в одном HTML-файле. Докладчик управляет показом, а камера перемещается между объектами в трёхмерном пространстве."
origin: own
author:
  name: Антон Проценко
  url: https://tonyprots.ru
source:
  repo: tonyprots/cinematic-deck-skill
  path: skills/cinematic-deck
  commit: "c8bfbaceb909"
license: MIT
agents: [claude-code, codex]
roles: [designer, manager, marketer, product]
tasks: [presentations]
scan:
  date: "2026-12-28"
  files: 109
  scripts: 76
  runs_commands: true
  network: ["registry.npmjs.org"]
  outside_folder: true
  hidden_unicode: []
  note: "Скрипт создаёт папку проекта и по умолчанию устанавливает three.js и esbuild через npm. Для проверки запускает браузер."
compare:
  pick: "зрителям важно увидеть, как меняется масштаб или как части объекта связаны друг с другом"
  how: "Начинает с раскадровки, собирает одну сцену для согласования, затем остальные. Проверяет текст и переходы"
  gives: "HTML-презентация для показа без интернета, при необходимости — ролик в MP4"
  needs: "Node.js 18+, Python 3.9+, Playwright, Chromium с WebGL 2 и Pillow. Для видео нужен FFmpeg"
---

Например, в лекции о Солнечной системе можно начать с общего плана, приблизиться к планете и показать поверхность. Для обычного доклада с таблицами и выводами есть html-deck.
