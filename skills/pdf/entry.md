---
name: pdf
title: "Работа с PDF"
summary: "Извлекает текст и таблицы, склеивает и разрезает файлы, заполняет формы, ставит водяные знаки, распознаёт сканы."
origin: curated
author:
  name: Anthropic
  url: https://github.com/anthropics
source:
  repo: anthropics/skills
  path: skills/pdf
  commit: "e4bb5d960d87"
license: Apache-2.0
agents: [claude-code, codex]
roles: [universal, analyst]
tasks: [documents]
scan:
  date: "2026-11-21"
  files: 12
  scripts: 8
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "надо достать данные из PDF, склеить или разрезать файлы, заполнить форму или распознать скан"
  how: "Справочник рецептов на Python-библиотеках и qpdf: слияние, разрезка, таблицы, формы, распознавание"
  gives: "Новый или изменённый PDF, извлечённый текст и таблицы"
  needs: "Python: pypdf, pdfplumber, reportlab; утилиты qpdf и poppler; для распознавания — pytesseract и pdf2image"
---

В анкете несколько страниц с полями для ввода, а приложение к ней прислали сканом. Агент поможет заполнить поля, распознать текст приложения и собрать всё в один PDF. Перед отправкой сверьте имена и номера в распознанном тексте с оригиналом.
