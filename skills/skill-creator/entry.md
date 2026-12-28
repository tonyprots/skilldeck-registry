---
name: skill-creator
title: "Создание и замер скиллов"
summary: "Помогает написать новый скилл или улучшить старый, гоняет на нём эвалы и подбирает описание, чтобы агент находил скилл."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/skills
  path: skills/skill-creator
  commit: "e4bb5d960d87"
license: Apache-2.0
agents: [claude-code]
roles: [developer, universal]
tasks: [agents]
scan:
  date: "2026-11-21"
  files: 18
  scripts: 10
  runs_commands: true
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "свой скилл нужно проверить на тестах, что он работает и агент его находит"
  how: "Интервью, черновик SKILL.md, прогоны со скиллом и без, разбор в просмотрщике, цикл подбора описания"
  gives: "Готовый скилл, отчёт benchmark с долей пройденных проверок и новое описание"
  needs: "Python; для подбора описания — Claude Code с claude -p"
---

По команде ваш скилл хорошо разбирает протоколы встреч, но на просьбу «Кто что обещал к пятнице?» агент его пропускает. Подберите несколько таких запросов, уточните описание и проверьте, стал ли агент чаще выбирать нужный скилл.

Для автоматического подбора описания нужен Claude Code. На этом этапе тестовые запросы идут через `claude -p`.
