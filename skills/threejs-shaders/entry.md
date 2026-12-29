---
name: threejs-shaders
title: "Визуальные эффекты в Three.js"
summary: "Помогает написать шейдер, который меняет цвет или форму объекта. Подбирает код под WebGL или WebGPU и объясняет, как управлять эффектом из игры."
origin: curated
author:
  name: CloudAI-X
  url: https://github.com/CloudAI-X
source:
  repo: CloudAI-X/threejs-skills
  path: skills/threejs-shaders
  commit: "9dd1234d3a3b"
license: MIT
agents: [claude-code, codex]
roles: [developer, designer]
tasks: [gamedev]
installed: {date: "2026-12-29", agent: claude-code}
scan:
  date: "2026-12-29"
  files: 1
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
  note: "В примере с исчезающим предметом текстура загружается из файла textures/noise.png в проекте. В комплекте этого файла нет. Подготовьте своё изображение с шумом."
compare:
  pick: "нужно, чтобы поверхность мерцала, шла волнами или исчезала по частям"
  how: "Задаёт правила для цвета и формы поверхности и связывает их с переменной, значение которой меняется в игре"
  gives: "Код материала и параметры для настройки эффекта"
  needs: "Сцена в Three.js и название технологии, которую использует игра (WebGL или WebGPU)"
---

Когда игрок подбирает ключ, тот мгновенно пропадает. Попросите агента сделать так, чтобы ключ растворялся за секунду, а по краям исчезающих участков проступала оранжевая кайма. В конце скройте ключ целиком, иначе могут остаться оранжевые точки. Остальные предметы должны сохранить свой цвет.
