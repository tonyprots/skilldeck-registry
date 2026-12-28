---
name: cover-letter-writer
title: "Сопроводительное письмо к отклику"
summary: "Пишет письмо к вакансии по вашему реальному опыту, в том числе когда вы меняете профессию или возвращаетесь после перерыва."
origin: curated
author:
  name: Reactive Resume
  url: https://github.com/reactive-resume
source:
  repo: reactive-resume/reactive-resume
  path: plugins/reactive-resume/skills/cover-letter-writer
  commit: "897bcf8e740a"
license: MIT
agents: [claude-code, codex]
roles: [universal]
tasks: [career, writing]
scan:
  date: "2026-11-21"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "нужно отдельное сопроводительное письмо, в том числе при смене профессии или после перерыва в работе"
  how: "Пишет письмо по резюме и вакансии, не выдумывает цифры и связи, не берётся там, где работодатель запретил ИИ"
  gives: "Готовое письмо, список неподтверждённых фактов и пояснение, на чём оно построено"
  needs: "Ничего, кроме агента"
---

Учитель откликается на вакансию методиста. В резюме он описал, как готовил уроки и проверял задания. Агент свяжет эти примеры с требованиями вакансии и отдельно отметит, какие сведения для письма ещё нужно подтвердить.
