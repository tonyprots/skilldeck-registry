---
name: interview-prep
title: "Подготовка к собеседованию"
summary: "Готовит справку о компании со ссылками, вероятные вопросы по раундам и истории из вашего опыта под компетенции, которые проверяют для этой роли."
origin: curated
author:
  name: Reactive Resume
  url: https://github.com/reactive-resume
source:
  repo: reactive-resume/reactive-resume
  path: plugins/reactive-resume/skills/interview-prep
  commit: "897bcf8e740a"
license: MIT
agents: [claude-code, codex]
roles: [universal]
tasks: [career]
scan:
  date: "2026-11-21"
  files: 8
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "назначено конкретное собеседование и к нему нужны истории, вероятные вопросы и справка о компании"
  how: "Собирает истории из опыта кандидата под компетенции роли, справку о компании со ссылками и вопросы по раундам"
  gives: "Пакет к собеседованию из девяти частей и разбор после встречи"
  needs: "Ничего обязательного; для справки — веб-поиск, по желанию MCP Reactive Resume"
---

Завтра разговор с будущим руководителем. Какой случай лучше вспомнить, если спросят о конфликте в команде? Агент подберёт истории из вашего опыта под требования вакансии. Чтобы вы могли подготовить вопросы работодателю, он соберёт справку о компании со ссылками.
