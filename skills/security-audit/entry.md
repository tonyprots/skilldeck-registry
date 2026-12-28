---
name: security-audit
title: "Аудит безопасности кода"
summary: "Ищет уязвимости на реальных границах доверия и для каждой даёт доказательство из кода, безопасное воспроизведение и минимальную правку."
origin: curated
author:
  name: Cloudflare
  url: https://github.com/cloudflare
source:
  repo: cloudflare/security-audit-skill
  path: skills/security-audit
  commit: "c1c8a8c14710"
license: MIT
agents: [claude-code, codex]
roles: [developer]
tasks: [security, coding]
scan:
  date: "2026-11-21"
  files: 20
  scripts: 4
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
compare:
  pick: "нужен аудит безопасности кодовой базы с доказательствами из кода, а не список общих советов"
  how: "Ищет уязвимости на границах доверия; проверяемый код запускает только в песочнице, полный аудит идёт в шесть фаз"
  gives: "Ответ по вопросу или отчёт: findings.json, REPORT.md, список на перепроверку"
  needs: "Node для валидаторов отчёта; для запуска проверяемого кода — песочница ОС без сети"
---

Команда добавила в приложение личные документы. Попросите агента найти в коде проверку прав на чтение файла. В ответе можно будет сверить вывод с конкретным участком кода и обсудить предложенную правку.

По умолчанию агент даёт советы. Чтобы агент провёл полную проверку и сохранил отчёт в файлах, попросите его об этом отдельно.
