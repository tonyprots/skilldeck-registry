---
name: mcp-builder
title: "Как написать MCP-сервер"
summary: "Ведёт разработку MCP-сервера на Python или TypeScript, начиная с изучения API и проектирования инструментов. Пишет код и проверяет его на тестовых вопросах."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/skills
  path: skills/mcp-builder
  commit: "e4bb5d960d87"
license: Apache-2.0
agents: [claude-code, codex]
roles: [developer]
tasks: [agents, coding]
scan:
  date: "2026-11-21"
  files: 11
  scripts: 2
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно подключить к агенту внешний сервис или API через собственный MCP-сервер"
  how: "Ведёт по четырём фазам: изучение API и спецификации MCP, код на TypeScript или Python, ревью и тесты, проверочные вопросы"
  gives: "Код MCP-сервера и XML-файл с 10 проверочными вопросами"
  needs: "Node или Python с SDK MCP; для прогона проверочных вопросов — ключ API Anthropic"
---

У библиотеки есть электронный каталог с API. Хочется спрашивать агента, в каком филиале остался свободный экземпляр книги. По документации каталога скилл поможет написать MCP-сервер и составить вопросы для проверки поиска.
