# news.ufukozdemir.dev

Bilingual daily news site (Jekyll on GitHub Pages). Before writing or editing any story, read and follow `docs/EDITORIAL.md`.

- Build: `LANG=C.UTF-8 bundle exec jekyll build --strict_front_matter`
- Share images: `NODE_PATH=$(npm root -g) node tools/og-image.js`
- New issues go on a branch `issue/YYYY-MM-DD` and a pull request. Never merge an issue yourself; Ufuk merges.
- Design tokens match ufukozdemir.dev (`assets/css/site.css`); keep the look consistent with it.
