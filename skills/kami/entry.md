---
name: kami
title: "Вёрстка документов по шаблонам"
summary: "Верстает резюме, одностраничники, письма, портфолио и слайды по готовым шаблонам и отдаёт PDF."
origin: curated
author:
  name: Tw93
  url: https://github.com/tw93
source:
  repo: tw93/Kami
  path: skills/kami
  commit: "27177605ad00"
license: MIT
agents: [claude-code, codex]
roles: [designer, universal]
tasks: [documents, career]
scan:
  date: "2026-11-21"
  files: 124
  scripts: 29
  runs_commands: true
  network:
    - "cdn.jsdelivr.net"
    - "cdn.jsdmirror.com"
    - "github.com"
    - "tsanger.cn"
  outside_folder: true
  hidden_unicode:
    - "scripts/hangul.py"
  note: "Скрытый символ — WORD JOINER в scripts/hangul.py: им скилл сцепляет слоги корейских слов, чтобы при вёрстке PDF строка не рвалась посередине слова."
compare:
  pick: "нужен свёрстанный PDF — резюме, одностраничник, письмо, портфолио — на английском, китайском или корейском"
  how: "Заполняет один из десяти шаблонов по типу документа и сам проверяет PDF: страницы, шрифты, плотность"
  gives: "PDF по шаблону, для слайдов по запросу PPTX, для лендинга HTML"
  needs: "Python 3 с WeasyPrint. Шрифты загружаются с tsanger.cn, jsDelivr или его зеркала"
---

После последней правки в английском резюме на вторую страницу уехала одна строка. Агент сверстает резюме по шаблону и проверит в готовом PDF, как распределился текст и какие шрифты попали в файл.

Часть подсказок написана по-китайски. Недостающие китайские шрифты скилл скачивает с tsanger.cn, а если это не удаётся — с jsDelivr или его зеркала. Корейские сразу берёт с jsDelivr или зеркала. Файлы попадают в папку шрифтов пользователя. Раз в день или реже он проверяет обновления на GitHub.
