---
name: seo-audit
title: "SEO-аудит сайта"
summary: "Выясняет, почему сайт не растёт в поиске: проверяет индексацию, каноникалы, редиректы, hreflang, Core Web Vitals и заголовки."
origin: curated
author:
  name: Corey Haines
  url: https://github.com/coreyhaines31
source:
  repo: coreyhaines31/marketingskills
  path: skills/seo-audit
  commit: "5b2b400eec1e"
license: MIT
agents: [claude-code, codex]
roles: [marketer]
tasks: [marketing]
scan:
  date: "2026-11-21"
  files: 9
  scripts: 0
  runs_commands: false
  network: []
  outside_folder: false
  hidden_unicode: []
compare:
  pick: "сайт теряет поисковый трафик или страница не ранжируется и непонятно почему"
  how: "Идёт по приоритетам: индексация, техническая база и Core Web Vitals, страницы, контент, ссылки"
  gives: "Отчёт: проблемы с влиянием и приоритетом, план исправлений"
  needs: "Желателен доступ к Google Search Console; для проверки разметки — браузер"
---

После переезда сайта из поиска исчезли страницы отдельных товаров. Дайте агенту старые и новые адреса. Он проверит, куда ведут перенаправления, какие страницы открыты для индексации и какой адрес сайт указывает как основной для каждого товара.
