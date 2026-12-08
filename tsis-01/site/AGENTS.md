# AGENTS.md — Portfolio Website Guidelines

## Scope

This directory (`tsis-01/site/`) contains the deployable static portfolio website of Perizat Zhengiskyzy (`HTML5`, `CSS3`, `Vanilla JS`, `lang/{kk,ru,en}.json`). It runs on zero-budget static hosting (`https://perizat-dev.rf.gd`) with no backend server, database, or paid APIs.

## Commands

- Start local preview server: `python -m http.server 8000` (inside `tsis-01/site/`)
- Run full TSIS automated suite: `python tests/check_tsis.py` (inside `tsis-01/`)
- Validate submission metadata: `python tests/validate_submission.py` (inside `tsis-01/`)

## Conventions

- Declare `<meta charset="UTF-8">` first in `<head>` and save all files in UTF-8 without BOM so Kazakh Cyrillic glyphs (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`) render cleanly.
- Keep all visible text, placeholders, metadata, and error strings in `lang/kk.json`, `lang/ru.json`, `lang/en.json`, and synchronized in `FALLBACK_TRANSLATIONS` inside `app.js`.
- Use semantic HTML5 landmarks, `aria-pressed` / `aria-expanded` attributes, `alt` text on every image, and `textContent` (never `innerHTML`) for user input.
- Never include student IDs, group codes, phone numbers, home addresses, `.env` files, or API keys anywhere in `site/`.

## Acceptance Criteria

- **AC-01:** Hero, skills, and project cards load cleanly without console errors.
- **AC-02:** Switching between `KK`, `RU`, and `EN` updates all text, `<title>`, and `<html lang>` in place without page reload.
- **AC-03:** Project category filters and external GitHub links (`rel="noopener noreferrer"`) work accurately.
- **AC-04:** Layout adapts from `360px` mobile to `1440px` desktop with zero horizontal overflow.
- **AC-05:** Contact form blocks invalid inputs and displays localized validation messages safely.
- **AC-06:** Zero private identifiers or credentials exist in the DOM, assets, or repository.