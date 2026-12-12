# news.ufukozdemir.dev

Bilingual daily news site (Jekyll on GitHub Pages). Before writing or editing any story, read and follow `docs/EDITORIAL.md`.

- Build: `LANG=C.UTF-8 bundle exec jekyll build --strict_front_matter`
- Share images: `NODE_PATH=$(npm root -g) node tools/og-image.js`
- Morning issues go on a branch `issue/YYYY-MM-DD` and a pull request; never merge those, Ufuk merges.
- New-development stories during the day follow the "New developments during the day" section of `docs/EDITORIAL.md` and are merged by the run itself once the build check passes.
- Design tokens match ufukozdemir.dev (`assets/css/site.css`); keep the look consistent with it.
