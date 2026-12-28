---
name: apple-design
title: "Движение и жесты в духе Apple"
summary: "Переносит в веб подход Apple: отклик без задержки, жесты один к одному, пружинные анимации, которые можно прервать, инерция."
origin: curated
author:
  name: Emil Kowalski
  url: https://github.com/emilkowalski
source:
  repo: emilkowalski/skills
  path: skills/apple-design
  commit: "64eb3deb9a5f"
license: MIT
agents: [claude-code, codex]
roles: [designer]
tasks: [ui-design]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "в интерфейсе есть перетаскивание, свайпы, шторки или переходы, которые нужно прерывать"
  how: "Переносит в веб принципы докладов WWDC: отклик на нажатие, движение точно за пальцем, пружины, инерция"
  gives: "Код и значения для жестов, пружин, полупрозрачных слоёв и шрифтов"
  needs: "Ничего, кроме агента"
---

Человек тянет вверх панель с картой, отпускает её и тут же перехватывает на полпути. Скилл поможет настроить жест так, чтобы панель следовала за пальцем и при повторном касании продолжала движение с того же места.
