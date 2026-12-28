---
name: creator-studio-doc-format
title: "Презентации Keynote в формате .keyx"
summary: "Создаёт и редактирует файлы .keyx без запуска Keynote. Можно извлечь текст слайдов или изменить оформление и сохранить копию."
origin: curated
author:
  name: Apple
  url: https://github.com/apple
source:
  repo: apple/creator-studio-doc-format
  path: skills/creator-studio-doc-format
  commit: "995911cae658"
license: Apache-2.0
agents: [claude-code, codex]
roles: [universal, designer, manager]
tasks: [presentations]
scan:
  date: "2026-12-28"
  files: 1
  scripts: 0
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Скилл содержит только инструкцию. Агент запускает код в рабочей папке. Библиотеку нужно установить отдельно."
compare:
  pick: "у вас есть файл обмена .keyx или вы хотите создать презентацию в этом формате"
  how: "Агент пишет и запускает скрипт на Python. Перед сохранением библиотека Apple проверяет структуру документа"
  gives: "Новая презентация или копия с правками в формате .keyx либо текст слайдов"
  needs: "Python 3.13–3.15 и библиотека creator-studio-doc-format. Просмотр .keyx в Keynote"
---

Для конференции выбрали другой зал. Попросите найти старое название во всей презентации, заменить его и сохранить копию. Скилл работает с форматом обмена .keyx. Если у вас обычный файл .key, сначала экспортируйте его в .keyx.
