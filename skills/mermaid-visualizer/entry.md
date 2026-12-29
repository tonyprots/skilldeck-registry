---
name: mermaid-visualizer
title: "Из описания процесса в схему Mermaid"
summary: "Выбирает тип схемы, выделяет шаги и развилки, подписывает стрелки. Чтобы изменить схему, достаточно поправить текст в блоке Mermaid."
origin: curated
author:
  name: Axton Liu
  url: https://github.com/axtonliu
source:
  repo: axtonliu/axton-obsidian-visual-skills
  path: mermaid-visualizer
  commit: "f765f24f16cc"
license: MIT
agents: [claude-code, codex]
roles: [universal, analyst, developer]
tasks: [diagrams]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "В комплекте две текстовые инструкции. Скилл выдаёт код схемы, сам его не запускает и не отправляет на сторонний сайт."
compare:
  pick: "хотите хранить схему рядом с инструкцией в Markdown и править их в одном редакторе"
  how: "Выбирает тип схемы по содержанию текста, группирует шаги и показывает, при каких условиях переходить к следующему шагу"
  gives: "Блок кода Mermaid для вставки в Markdown"
  needs: "Для просмотра подойдёт Obsidian, GitHub или другой редактор с поддержкой Mermaid"
---

В правилах магазина описано, как принять возврат с чеком и без него. Попросите нарисовать схему для нового сотрудника. От вопроса «Есть чек?» должны отходить две стрелки с подписями «Да» и «Нет».
