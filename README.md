# Ufuk Daily / Ufuk Günlük

https://news.ufukozdemir.dev — a short, sourced daily paper on tech, AI, cars and the day's agenda, in English and Turkish.

| Path | What |
|---|---|
| `_posts/en`, `_posts/tr` | Stories; pairs share a `ref` |
| `_layouts/front.html` | Front page (masthead, lead, brief, other stories, earlier issues) |
| `_data/i18n.yml` | All interface text in both languages, section names and URLs |
| `assets/og/` | Share images, made by `tools/og-image.js` |
| `docs/EDITORIAL.md` | How an issue is picked, written and published |

Local preview: `bundle install && LANG=C.UTF-8 bundle exec jekyll serve`.
