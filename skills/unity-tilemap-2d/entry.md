---
name: unity-tilemap-2d
title: "Пол и стены из плиток в Unity 2D"
summary: "Помогает собрать карту из плиток и выяснить, почему персонаж цепляется за стыки или проваливается сквозь пол."
origin: curated
author:
  name: gamedev-skills
  url: https://github.com/gamedev-skills
source:
  repo: gamedev-skills/awesome-gamedev-agent-skills
  path: skills/unity/unity-tilemap-2d
  commit: "07bce98d05ba"
license: Apache-2.0
agents: [claude-code, codex]
roles: [developer, designer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 1
  scripts: 0
  runs_commands: true
  network: []
  outside_folder: true
  hidden_unicode: []
  note: "Агент может запустить код в редакторе Unity. Выберите пустую папку, чтобы не затереть готовые плитки. Код из примера создаёт для каждого спрайта файл .asset с тем же именем."
compare:
  pick: "персонаж спотыкается на ровном полу из соседних плиток"
  how: "Отделяет фон от твёрдых поверхностей и показывает, как объединить границы соседних плиток в один контур столкновений"
  gives: "Настройки слоя Tilemap и пример кода на C# для изменения карты во время игры"
  needs: "Проект Unity 6 с Tilemap, а для автоматического подбора соседних плиток — пакет 2D Tilemap Extras"
---

Поставьте три квадратные плитки в ряд и проведите героя по ним. Если он подпрыгивает на стыках, попросите объединить границы плиток через Composite Collider 2D. Включите отображение контуров и проверьте, остались ли внутренние швы.
