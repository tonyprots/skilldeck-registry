---
name: to-questionnaire
title: "Вопросы для одного собеседника"
summary: "Уточняет, у кого и что вы хотите узнать. Составляет анкету в Markdown с местом для ответов и ставит самые важные вопросы в начало."
origin: curated
author:
  name: Matt Pocock
  url: https://github.com/mattpocock
source:
  repo: mattpocock/skills
  path: skills/productivity/to-questionnaire
  commit: "558baad362af"
license: MIT
agents: [claude-code, codex]
roles: [universal, researcher, manager]
tasks: [research]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "По вашей команде записывает анкету в текущую папку. В файле будут сведения об адресате и вашей задаче. Перед отправкой просмотрите их. Сам скилл анкету не рассылает."
compare:
  pick: "решение зависит от ответов одного человека и вы хотите задать все вопросы за один раз"
  how: "Уточняет, что уже известно, в чём разбирается собеседник и как его ответы повлияют на решение"
  gives: "Файл Markdown с вопросами и местом для ответа под каждым из них"
  needs: "Назовите адресата, тему и решение, которое вам предстоит принять"
---

Подрядчик прислал смету на ремонт кухни. Попросите составить для него анкету. Первыми поставьте вопросы о том, входит ли в цену вывоз мусора и как согласовать доплату за работы, которых пока нет в смете.
