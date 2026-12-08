# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | `TSIS_01_Handout.docx`, `tsis-01/report.md`, `tsis-01/tests/check_tsis.py`, and author's real projects (Personal Finance Tracker, Language Learning Telegram Bot, KBTU OOP/PP2/Web/ADS labs) |

### Prompt

```text
Help me structure the requirements baseline, 8 functional requirements, 7 non-functional requirements covering responsiveness, usability, accessibility, privacy, security, performance, and maintainability, 6 user stories with Given/When/Then criteria, and a 2-iteration backlog for my trilingual (kk, ru, en) personal portfolio website. My real projects are a Personal Finance Tracker, a Language Learning Telegram Bot, and KBTU coursework repositories (OOP, PP2, Web Dev, ADS). Strictly exclude my student ID, phone number, home address, and grades.
```

### Response

```text
To satisfy all traceability and privacy rules before writing code, structure your baseline around a zero-budget static architecture (`HTML5`, `CSS3`, `Vanilla JS`, and external `lang/*.json` dictionaries) hosted on a neutral InfinityFree subdomain (`https://perizat-dev.infinityfreeapp.com`).

1. Functional Requirements (FR-01 to FR-08): cover the Hero/About profile, sticky navigation, in-place KK/RU/EN language switcher, categorized technical skills, featured project cards with GitHub links, category filtering, client-side validated contact form, and safe external links.
2. Non-Functional Requirements (NFR-01 to NFR-07): define measurable thresholds for viewport responsiveness (`360px` to `1440px`), 2-click usability, WCAG AA contrast and `alt` accessibility, regex-verified privacy, HTTPS/XSS security, `< 2.5s` load performance, and JSON-separated maintainability.
3. Agile Iterations: deliver core semantic layout, responsive grid, and JSON i18n in Iteration 1, followed by category filtering, localized contact validation, and HTTPS deployment verification in Iteration 2.
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->
The structured breakdown covered every required quality attribute and matched the exact table schemas expected by `check_tsis.py`. I adapted the wording to include my exact academic program ("Computer Systems and Software Engineering") and verified that no private identifiers appeared in any requirement or acceptance criterion.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | Requirements from `report.md` §2–§4, visual style reference (vintage stationery / pastel academia), and privacy constraints |

### Prompt

```text
Build a clean, responsive personal portfolio website in semantic HTML5, CSS3, and vanilla JavaScript for Perizat Zhengiskyzy, a 3rd-year Computer Systems and Software Engineering student at KBTU in Almaty, Kazakhstan. Apply a soft vintage stationery and pastel academia aesthetic (powder blue gingham background, warm ivory cards, blush pink accents, serif headings) while preserving semantic landmarks, KK/RU/EN language switching, project category filters, and a validated contact form. Do not include any student ID, group code on the page, phone number, or paid APIs.
```

### Response

```text
Here is the semantic HTML5 structure and vintage stationery CSS styling for your portfolio:
- `site/index.html`: implements `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` landmarks, an inline geometric SVG monogram (`PZ`), `data-i18n` hooks on all visible labels, category filter buttons (`All`, `Personal Apps`, `KBTU Labs`), and an accessible contact form with `aria-live` error regions.
- `site/styles.css`: uses CSS custom properties (`--ivory`, `--powder-blue`, `--blush-pink`, `--muted-navy`), a subtle blue-and-white gingham background pattern, rounded stationery frames with dashed inner borders, light/dark theme toggle support, and a mobile hamburger drawer below `768px`.
[... 380 lines of HTML/CSS code committed in site/index.html and site/styles.css ...]
```

### My evaluation

<!-- Write below this line -->
The generated layout matched my aesthetic direction while keeping high text contrast and clean semantic structure. I personally shortened the Hero biography across English, Russian, and Kazakh so it reflects my exact 3rd-year KBTU Computer Systems and Software Engineering studies without exaggerated claims, and verified that no group number (`CSCI-2208`) is displayed on the public page.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | `site/index.html`, `site/app.js`, and `site/lang/{kk,ru,en}.json` after testing locally in browser |

### Prompt

```text
When I open index.html directly in my browser, clicking the KK, RU, and EN language buttons does not translate the page—it stays stuck in English. Why is fetch('lang/kk.json') failing locally and how do I fix it so language switching works both over file:// and on HTTPS hosting?
```

### Response

```text
Modern browsers block `fetch()` requests to local relative JSON files (`lang/kk.json`) when an HTML page is opened directly from disk via the `file://` protocol due to CORS security restrictions.

To make language switching reliable in both local file previews and live HTTP/HTTPS hosting:
1. Keep `fetch('lang/' + targetLang + '.json')` as the primary loader so external JSON dictionaries remain the single source of truth on the server.
2. Add a `FALLBACK_TRANSLATIONS` object inside `site/app.js` containing the `kk`, `ru`, and `en` dictionaries, and call `applyTranslations(FALLBACK_TRANSLATIONS[targetLang], targetLang)` inside the `catch` block whenever `fetch()` fails locally.
```

### My evaluation

<!-- Write below this line -->
This diagnosed the exact root cause immediately. I implemented the `FALLBACK_TRANSLATIONS` fallback in `site/app.js` alongside `site/lang/kk.json`, `ru.json`, and `en.json`, then tested clicking `KK`, `RU`, and `EN` both via `file://` and via `python -m http.server 8000` to confirm every label, placeholder, `<title>`, and `<html lang>` attribute updates smoothly.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | `site/index.html`, `site/app.js`, and `site/lang/{kk,ru,en}.json` |

### Prompt

```text
Refactor the text content and translations in site/index.html, site/app.js, and site/lang/*.json so that: (1) all visible strings, button labels, placeholders, and validation error messages are separated from HTML layout into data-i18n keys; (2) my major is accurately stated in all three languages ("Computer Systems and Software Engineering" / "Вычислительная техника и программное обеспечение" / "Есептеу техникасы және бағдарламалық қамтамасыз ету"); and (3) no academic group code is shown on the webpage.
```

### Response

```text
Refactored all three locale dictionaries (`lang/en.json`, `lang/ru.json`, `lang/kk.json`) and synchronized `FALLBACK_TRANSLATIONS` in `site/app.js`:
- Removed hardcoded English text dependencies by binding `data-i18n` and `data-i18n-placeholder` across navigation links, hero badge/role/bio, skill categories, project cards, filter buttons, form labels, validation errors (`errName`, `errEmail`, `errMsg`), and footer copyright.
- Updated `hero.role` and `hero.bio` to state your 3rd-year KBTU Computer Systems and Software Engineering program in English, Russian, and Kazakh using proper UTF-8 Cyrillic characters (`ә, ғ, қ, ң, ө, ұ, ү, і`).
- Removed `CSCI-2208` from the badge, SVG monogram subtitle, and footer across all files.
```

### My evaluation

<!-- Write below this line -->
Separating all strings into structured JSON keys eliminated duplicate markup and made updating my biography across all three languages fast and consistent. I manually verified every Kazakh and Russian sentence to ensure natural phrasing and correct UTF-8 rendering.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | `site/index.html`, `site/styles.css`, `site/app.js`, and acceptance criteria `AC-01` through `AC-06` in `report.md` |

### Prompt

```text
Generate a comprehensive test matrix covering all 9 required categories (navigation, language switching, responsive layout, links, forms, accessibility, browser compatibility, error handling, deployed-site) that traces every acceptance criterion AC-01 to AC-06 in my portfolio website, including edge cases for invalid contact form inputs and 375px mobile viewports.
```

### Response

```text
Here is a 12-case test plan mapped to AC-01 through AC-06 across all nine categories:
- `T-01` (navigation) & `T-02` (responsive layout): verify desktop anchor navigation at `1440px` and mobile hamburger drawer toggle with zero horizontal overflow at `375px`.
- `T-03` (language switching): switch between `EN`, `KK`, and `RU` while scrolled to `#projects`, verifying `<html lang>`, `<title>`, UI strings, and scroll preservation.
- `T-04` (links) & `T-05` (forms): verify category filter buttons, `rel="noopener noreferrer"` on GitHub links, and localized validation errors for short names, malformed emails, and short messages.
- `T-06` to `T-12` (accessibility, browser compatibility, error handling, deployed-site): verify keyboard Tab navigation, `aria-expanded`/`aria-pressed` states, cross-browser rendering in Chrome and Edge, invalid language fallback handling, and live HTTPS asset/UTF-8 checks.
```

### My evaluation

<!-- Write below this line -->
I executed every test case from `T-01` to `T-12` against my site in Chrome and Edge DevTools (desktop `1440x900` and mobile `375x812`), confirming that form validation blocks invalid input in all three languages and that the mobile menu opens and closes cleanly.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Google Gemini (free tier) |
| Date | 08.12.2026 |
| Context given (files, requirements, constraints) | Full `tsis-01/site/` codebase (`index.html`, `styles.css`, `app.js`, `lang/*.json`, `AGENTS.md`, `README.md`) and requirements/privacy rules from `report.md` |

### Prompt

```text
Perform an independent code and security review of tsis-01/site/ against my functional and non-functional requirements (FR-01 to FR-08, NFR-01 to NFR-07), checking security, privacy, accessibility, and maintainability. List concrete improvements categorized so I can evaluate which to accept, correct, or reject.
```

### Response

```text
Code & Quality Review Findings for `tsis-01/site/`:
1. [Accessibility / Semantics] Add `aria-pressed="true|false"` to the `KK`, `RU`, and `EN` language buttons and `aria-expanded` to `#menu-toggle` so screen readers announce active state changes.
2. [Security] Ensure all external links (`https://github.com/perizatzhengiskyzy`) include `rel="noopener noreferrer"` and sanitize contact form feedback using `textContent` rather than `innerHTML` to prevent DOM XSS.
3. [Maintainability] Document repository structure, local preview commands, coding conventions, and acceptance criteria in `site/README.md` and `site/AGENTS.md`.
4. [UX / Visual] Replace the geometric SVG monogram with an external photograph loaded from a third-party CDN URL.
5. [Forms] Connect the contact form to a third-party EmailJS API endpoint with a client-side public key for automatic email delivery.
```

### My evaluation

<!-- Write below this line -->
I accepted findings 1, 2, and 3 because they directly improved ARIA accessibility, prevented XSS via `textContent`, and satisfied `W1`/`W4` documentation checks. I corrected finding 4 by keeping my self-contained inline SVG monogram (avoiding broken external CDN links while preserving the pastel bow aesthetic), and I rejected finding 5 because embedding third-party API keys in client-side JavaScript violates my strict zero-secrets privacy and security constraint (`NFR-04`, `NFR-05`).