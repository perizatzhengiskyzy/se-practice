# Perizat Zhengiskyzy — Personal Portfolio Website (`site/`)

Static trilingual (`kk`, `ru`, `en`) personal portfolio website for **Perizat Zhengiskyzy**, 3rd-year Computer Systems and Software Engineering student at KBTU.

## Structure

- `index.html` — semantic HTML5 single-page layout (`About`, `Skills`, `Projects`, `Contact`).
- `styles.css` — responsive pastel stationery theme, gingham background, light/dark toggle, and mobile drawer (`<= 768px`).
- `app.js` — in-place `kk` / `ru` / `en` switcher (with `file://` fallback), project category filtering, and client-side contact form validation.
- `lang/kk.json`, `lang/ru.json`, `lang/en.json` — external UTF-8 localization dictionaries.
- `AGENTS.md` — scope, local commands, coding conventions, and acceptance criteria.

## Local Preview

```bash
cd tsis-01/site
python -m http.server 8000