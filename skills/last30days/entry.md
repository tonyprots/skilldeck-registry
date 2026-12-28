---
name: last30days
title: "Что пишут о теме за 30 дней"
summary: "Собирает свежие посты и обсуждения с Reddit, X, YouTube, Hacker News и других площадок и сводит их в обзор."
origin: curated
author:
  name: Matt Van Horn
  url: https://github.com/mvanhorn
source:
  repo: mvanhorn/last30days-skill
  path: skills/last30days
  commit: "8ede659374b2"
license: MIT
agents: [claude-code, codex]
roles: [researcher, marketer]
tasks: [research, marketing]
scan:
  date: "2026-11-21"
  files: 197
  scripts: 167
  runs_commands: true
  network:
    - "api.ashbyhq.com"
    - "api.bsky.app"
    - "api.exa.ai"
    - "api.github.com"
    - "api.groq.com"
    - "api.ht-ml.app"
    - "api.lever.co"
    - "api.openai.com"
    - "api.parallel.ai"
    - "api.perplexity.ai"
    - "api.scrapecreators.com"
    - "api.search.brave.com"
    - "api.smartrecruiters.com"
    - "api.stocktwits.com"
    - "api.x.ai"
    - "apply.workable.com"
    - "boards-api.greenhouse.io"
    - "bsky.app"
    - "bsky.social"
    - "careers.kula.ai"
    - "dev.to"
    - "di.gg"
    - "dripstack.xyz"
    - "exa.ai"
    - "gamma-api.polymarket.com"
    - "generativelanguage.googleapis.com"
    - "github.com"
    - "google.serper.dev"
    - "hacker-news.firebaseio.com"
    - "hn.algolia.com"
    - "host.docker.internal"
    - "html.duckduckgo.com"
    - "jobs.apple.com"
    - "jobs.smartrecruiters.com"
    - "join.disneycareers.com"
    - "news.ycombinator.com"
    - "openrouter.ai"
    - "polymarket.com"
    - "r.jina.ai"
    - "reddit.com"
    - "scrapecreators.com"
    - "search.brave.com"
    - "search.parallel.ai"
    - "stocktwits.com"
    - "truthsocial.com"
    - "www.amazon.com"
    - "www.amazon.jobs"
    - "www.instagram.com"
    - "www.linkedin.com"
    - "www.reddit.com"
    - "www.startpage.com"
    - "www.wikidata.org"
    - "www.youtube.com"
    - "x.com"
    - "xquik.com"
  outside_folder: true
  hidden_unicode:
    - "scripts/lib/render.py"
  note: "Скрытый юникод в scripts/lib/render.py — склейка ZWJ внутри эмодзи в таблице источников, не спрятанный текст."
compare:
  pick: "нужно знать, что люди говорят о теме прямо сейчас, а не что написано в статьях"
  how: "Запускает свой движок на Python по Reddit, X, YouTube, Hacker News и другим площадкам за 30 дней"
  gives: "Обзор обсуждений с цитатами и ссылками, копия в файле"
  needs: "Python 3.12+, Node.js, yt-dlp для YouTube. Для TikTok и Instagram нужен ключ ScrapeCreators"
---

После обновления редактора хочется узнать, как у других открываются старые проекты. Агент соберёт обсуждения за последний месяц. По цитатам и ссылкам можно проверить, у кого возникла та же проблема и какой способ помог.

Для поиска нужен Python 3.12 или новее. Для TikTok и Instagram понадобится ключ API ScrapeCreators. На Hacker News и Polymarket можно искать без ключа, а на YouTube — с помощью yt-dlp.
