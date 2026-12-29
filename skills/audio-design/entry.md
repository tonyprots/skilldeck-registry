---
name: audio-design
title: "Звук и громкость в игре"
summary: "Помогает приглушить музыку на время диалога, разнообразить звук шагов и менять музыку при переходе от прогулки к бою."
origin: curated
author:
  name: gamedev-skills
  url: https://github.com/gamedev-skills
source:
  repo: gamedev-skills/awesome-gamedev-agent-skills
  path: skills/disciplines/audio-design
  commit: "07bce98d05ba"
license: Apache-2.0
agents: [claude-code, codex]
roles: [designer, developer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 2
  scripts: 0
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Агент может запустить проект в Godot, записать игру в capture.avi и измерить громкость записи через FFmpeg. Выберите свободное имя файла и проверьте, хватит ли места на диске."
compare:
  pick: "музыка заглушает реплики или все шаги звучат одинаково"
  how: "Распределяет речь, музыку и эффекты по отдельным каналам, настраивает их громкость и чередует записи одного звука"
  gives: "Схема звуковых каналов и примеры настроек для Godot или Unity"
  needs: "Свои звуки и проект игры. Чтобы измерить громкость записи, пригодится FFmpeg"
---

Игрок убавил громкость музыки наполовину. После разговора с торговцем она снова гремит на полной громкости. Попросите приглушать музыку на отдельном канале. Убедитесь, что после последней реплики громкость возвращается к той, которую выбрал игрок.
