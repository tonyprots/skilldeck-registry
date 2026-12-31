---
name: ui-ux-pro-max
title: База стилей, палитр и шрифтов для интерфейсов
summary: Помогает выбрать стиль, палитру и шрифты для интерфейса. В базе больше ста правил UX.
origin: curated
author:
  name: Next Level Builder
  url: https://github.com/nextlevelbuilder
source:
  repo: nextlevelbuilder/ui-ux-pro-max-skill
  path: .claude/skills/ui-ux-pro-max
  commit: "56ea9cf174ed"
license: MIT
agents: [claude-code, codex, cursor]
roles: [designer, developer]
tasks: [ui-design]
scan:
  date: "2026-12-28"
  files: 73
  scripts: 18
  runs_commands: true
  network: [fonts.google.com, github.com]
  outside_folder: true
  hidden_unicode: []
install:
  note: "При ручной установке CLAUDE_PLUGIN_ROOT не нужен. Откройте папку установленного скилла и выполните python3 scripts/search.py \"dashboard\" --design-system"
  plugin:
    marketplace: ui-ux-pro-max-skill
    plugin: ui-ux-pro-max
compare:
  pick: "направление ещё не выбрано и нужны варианты стиля, палитры и шрифтов для сравнения"
  how: "Ищет скриптом по локальной базе: 79 стилей, 192 палитры, 74 шрифтовые пары, 119 UX-правил"
  gives: "Дизайн-система проекта, по желанию в файле MASTER.md"
  needs: "Python 3, сторонние библиотеки не нужны"
---

Хорош, когда направление ещё не выбрано: быстро показывает варианты. Плох,
когда ему доверяют решение — готовая дизайн-система по умолчанию тёмная,
фиолетовая и со свечением, то есть ровно то, от чего потом чистишь.

### Как запустить поиск без плагина

В примерах автора путь начинается с `CLAUDE_PLUGIN_ROOT`. Если вы скопировали
папку вручную, укажите путь к `scripts/search.py` внутри неё. Выберите
команду для своего агента.

```sh
# Claude Code
python3 "$HOME/.claude/skills/ui-ux-pro-max/scripts/search.py" "dashboard" --design-system

# Codex
python3 "$HOME/.codex/skills/ui-ux-pro-max/scripts/search.py" "dashboard" --design-system

# Cursor
python3 "$HOME/.cursor/skills/ui-ux-pro-max/scripts/search.py" "dashboard" --design-system
```

Вместо `dashboard` подставьте описание своего интерфейса.
