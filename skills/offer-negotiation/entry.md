---
name: offer-negotiation
title: "Разбор оффера и переговоры о зарплате"
summary: "Раскладывает оффер на оклад, бонус, опционы и условия и готовит одно контрпредложение в виде письма и сценария звонка. Пробелы в оффере не додумывает."
origin: curated
author:
  name: Reactive Resume
  url: https://github.com/reactive-resume
source:
  repo: reactive-resume/reactive-resume
  path: plugins/reactive-resume/skills/offer-negotiation
  commit: "897bcf8e740a"
license: MIT
agents: [claude-code, codex]
roles: [universal]
tasks: [career]
scan:
  date: "2026-11-21"
  files: 7
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "пришёл оффер и нужно понять, что в нём на самом деле, и попросить больше без блефа"
  how: "Делит оффер на гарантированное, условное, оценочное и неизвестное, ищет настоящие рычаги и готовит одно контрпредложение"
  gives: "Разбор оффера, письмо и сценарий звонка с контрпредложением"
  needs: "Ничего обязательного; для сравнения с рынком — веб-поиск, по желанию — MCP-сервер Reactive Resume"
---

В письме от работодателя годовой доход указан вместе с премией. Какая часть суммы гарантирована и от чего зависит остальное? Агент разберёт условия и поможет подготовить одно встречное предложение. У вас будут текст письма и план телефонного разговора.
