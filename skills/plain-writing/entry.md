---
name: plain-writing
title: "Письма и статьи с ясной главной мыслью"
summary: "Уточняет, что читателю нужно узнать или сделать. Оставляет в каждом абзаце одну мысль, убирает повторы и следит, чтобы одно и то же везде называлось одинаково."
origin: curated
author:
  name: Shreya Shankar
  url: https://github.com/docwriter-org/plain-writing-skill
source:
  repo: docwriter-org/plain-writing-skill
  path: skills/plain-writing
  commit: "01838ac82eec"
license: MIT
agents: [claude-code, codex]
roles: [universal, writer, manager]
tasks: [writing]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "Текстовая инструкция может сработать при работе с любой прозой. Часть правил рассчитана на английский язык. Агент может брать образцы вашего стиля из предыдущих сообщений."
compare:
  pick: "хотите, чтобы адресат сразу понял, какого ответа вы от него ждёте"
  how: "Сначала пишет черновик, затем сокращает каждый абзац до главной мысли и по возможности сохраняет ваши выражения"
  gives: "Письмо или статья с учётом задачи читателя"
  needs: "Опишите читателя и цель текста или дайте черновик"
---

В письме о встрече две даты. Ответ нужен до 10 мая, а сама встреча состоится 15 мая. Попросите начать письмо с вопроса об участии и поставить срок ответа рядом с ним.
