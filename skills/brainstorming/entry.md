---
name: brainstorming
title: "Разговор об идее до начала работы"
summary: "Прежде чем строить, выясняет, чего на самом деле хочет человек и зачем, и записывает согласованный замысел."
origin: curated
author:
  name: Jesse Vincent
  url: https://github.com/obra
source:
  repo: obra/superpowers
  path: skills/brainstorming
  commit: "22f0b463e7a5"
license: MIT
agents: [claude-code, codex]
roles: [product, developer, universal]
tasks: [planning]
scan:
  date: "2026-11-21"
  files: 8
  scripts: 4
  runs_commands: true
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "задача ещё не продумана и до начала работы нужно выяснить, чего человек хочет и зачем"
  how: "Расспрашивает по одному вопросу, предлагает два-три подхода, пишет дизайн-документ и не берётся за работу до одобрения"
  gives: "Согласованный дизайн-документ, в репозитории — в docs/superpowers/specs/"
  needs: "Node.js — для визуального помощника с макетами в браузере, по желанию"
---

В заявке написано «Нужен календарь». Одному человеку надо забронировать переговорную, другому — увидеть, кто сегодня дежурит. Прежде чем браться за код, агент уточнит задачу, покажет несколько вариантов и запишет, на каком вы сошлись.
