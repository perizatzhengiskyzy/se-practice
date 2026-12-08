# TSIS #01 — Report: Vibe-Coded Personal Website

**Name: Perizat Zhengiskyzy**
**Group: CSCI-2208**
**Date: 08.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Google AI Studio / Gemini (free tier) and Bolt.new (free tier) |
| Assistant (tool) | Google Gemini / Bolt.new AI Assistant |
| Exact model (with its version, or `not displayed`) | Gemini 3 Flash / Gemini 2.5 Pro (not displayed in Bolt.new UI) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Semantic HTML5, CSS3 (Custom Properties & Flexbox/Grid), Vanilla JavaScript (ES6+), JSON i18n |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree (`https://perizat-dev.rf.gd`) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | IT recruiters, tech internship coordinators, KBTU faculty, and fellow Computer Science students |
| User goals | Quickly evaluate Perizat's software engineering background, inspect public GitHub repositories (Finance Tracker, Language Bot, OOP/PP2/Web/ADS labs), and send a safe inquiry in Kazakh, Russian, or English |
| Scope | Responsive single-page personal portfolio website with About, Education (KBTU Computer Systems and Software Engineering), Technical Skills, Featured Projects, and Contact sections in 3 languages (`kk`, `ru`, `en`), hosted over HTTPS on InfinityFree |
| Constraints | Zero budget (free vibe-coding tokens, free InfinityFree hosting and subdomain, free SSL); static front-end architecture compatible with InfinityFree; strict privacy rules (no student ID, phone, home address, or group code displayed on the webpage); deadline Friday 11 Dec 2026 |
| Risks | Oversharing personal identifiers in domain/code; broken UTF-8 encoding for Kazakh Cyrillic letters (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`) on shared hosting; local `file://` CORS blocking `fetch()` for JSON dictionaries; hardcoded API keys or credentials |
| Exclusions | Server-side database or paid backend hosting; user registration/login accounts; downloadable PDF transcripts or personal ID documents; phone number or street address |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall display a Hero and About section introducing Perizat Zhengiskyzy, her 3rd-year Computer Systems and Software Engineering studies at KBTU, and her interest in software development and cybersecurity. |
| FR-02 | The website shall provide a sticky navigation bar with smooth anchor links to About, Skills, Projects, and Contact sections on both desktop and mobile viewports. |
| FR-03 | The website shall provide an interactive language switcher (`KK`, `RU`, `EN`) accessible from the header on every screen size that updates all visible UI strings, buttons, placeholders, validation messages, and page metadata without reloading or resetting scroll position. |
| FR-04 | The website shall showcase a categorized Technical Skills matrix covering programming languages (Python, C++, Java, JavaScript), web tools (HTML5/CSS3, Git/GitHub, Telegram Bot API, REST/JSON), and core CS foundations (OOP, Algorithms & Data Structures). |
| FR-05 | The website shall display a Featured Projects section with descriptions, tech stacks, and direct GitHub repository links (`https://github.com/perizatzhengiskyzy`) for the Personal Finance Tracker, Language Learning Telegram Bot, and KBTU CS coursework (OOP, PP2, Web Dev, ADS). |
| FR-06 | The website shall allow visitors to filter project cards by category (`All Projects`, `Personal Apps`, `KBTU Labs`). |
| FR-07 | The website shall include an interactive Contact form with client-side validation for Name, Email, and Message fields, displaying localized error and confirmation messages in the active language (`kk`, `ru`, `en`). |
| FR-08 | The website shall provide external links to the author's public GitHub profile (`https://github.com/perizatzhengiskyzy`) and a light/dark theme toggle without exposing raw credentials or private phone numbers. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall render without horizontal overflow (`scrollWidth <= clientWidth`) across viewport widths from `360px` (mobile) to `1440px` (desktop), collapsing navigation into a mobile menu below `768px`. |
| NFR-02 | Usability | A first-time visitor shall be able to switch languages and locate any project repository link within 2 clicks (under 10 seconds) with clear active-language visual feedback. |
| NFR-03 | Accessibility | All pages shall use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), provide `alt` or `aria-label` attributes on 100% of visual elements, support keyboard navigation, and maintain WCAG AA color contrast (`>= 4.5:1`). |
| NFR-04 | Privacy | Zero private identifiers (KBTU student ID pattern `\d{2}[A-Za-z]\d{6}`, Kazakhstan phone numbers, home address, or grades) shall appear anywhere in the public URL, DOM, source code, or repository commits. |
| NFR-05 | Security | The deployed site shall enforce HTTPS (`https://`), sanitize all contact form text inputs via `textContent` before DOM rendering to prevent XSS, include `rel="noopener noreferrer"` on external links, and contain zero hardcoded secrets or API keys. |
| NFR-06 | Performance | The site shall load in under `2.5 seconds` on a simulated 4G connection, keep total `site/` asset weight under `5 MB` (well below the 25 MB limit), and use zero heavy external frameworks. |
| NFR-07 | Maintainability | All localized text strings shall be separated from HTML layout into structured `lang/kk.json`, `lang/ru.json`, and `lang/en.json` dictionaries with UTF-8 encoding and documented in `site/README.md` and `site/AGENTS.md`. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an IT recruiter, I want to read Perizat's academic background, technical skills, and software engineering projects in a clear layout so that I can assess her suitability for a software engineering internship. |
| US-02 | As a Kazakh- or Russian-speaking visitor, I want to switch the site language between Kazakh (`kk`), Russian (`ru`), and English (`en`) without losing my current scroll position so that I can read all content comfortably in my preferred language. |
| US-03 | As a technical interviewer, I want to filter and inspect Perizat's featured projects (Personal Finance Tracker, Language Learning Telegram Bot, and OOP/PP2/Web/ADS labs) and open their GitHub repositories so that I can verify her coding experience. |
| US-04 | As a mobile smartphone user, I want the navigation menu, project cards, and contact form to adapt cleanly to a `375px` screen so that I can browse the portfolio without zooming or horizontal scrolling. |
| US-05 | As a prospective collaborator, I want to submit a message through a validated contact form with clear feedback in my chosen language so that I know whether my input is valid and how to reach Perizat safely. |
| US-06 | As the website owner, I want all private data (student ID, phone number, address) excluded and all translations stored in external JSON files so that my privacy is protected and future updates require editing only JSON dictionaries. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor opens the public homepage (`https://perizat-dev.rf.gd`) | The page finishes loading | The Hero, About (3rd-year KBTU Computer Systems and Software Engineering), and Technical Skills sections are visible with accurate, truthful information and no placeholder text. |
| AC-02 | US-02 | The visitor is viewing the Projects section in English (`lang="en"`) | The visitor clicks the `KK` or `RU` language button | All navigation items, headings, project descriptions, buttons, and `<title>` update immediately to Kazakh or Russian, `<html lang>` changes to `kk` or `ru`, and the viewport remains at the Projects section. |
| AC-03 | US-03 | The visitor is viewing the Featured Projects section | The visitor clicks a project filter or clicks a GitHub repository button | Only matching projects (`Personal Apps` or `KBTU Labs`) are shown, and external links open `github.com/perizatzhengiskyzy` safely in a new tab (`rel="noopener noreferrer"`). |
| AC-04 | US-04 | The website is opened on a mobile viewport (`375x812px`) | The visitor opens the mobile navigation menu and scrolls through every section | All sections stack vertically with `0px` horizontal overflow, readable font sizes, and accessible touch targets (`>= 44x44px`). |
| AC-05 | US-05 | The visitor is on the Contact form in any active language (`kk`, `ru`, or `en`) | The visitor submits an empty form or an invalid email address | Form submission is blocked, localized validation errors appear below the invalid fields, and submitting valid input displays a localized confirmation state without exposing private credentials. |
| AC-06 | US-06 | The source files in `site/` and the deployed HTTPS URL are inspected | Automated regex scans and manual audits check the URL, HTML, JS, and JSON files | Zero student IDs, phone numbers, or API secrets exist, and all UI text is loaded from `lang/kk.json`, `lang/ru.json`, and `lang/en.json` with valid UTF-8 encoding. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Core semantic HTML5 structure, Hero, About, Skills, and Projects sections | US-01, US-03, FR-01, FR-04, FR-05 | must | 1 | done |
| Responsive CSS Grid/Flexbox layout, pastel stationery theme, and mobile navigation toggle | US-04, FR-02, NFR-01, NFR-03 | must | 1 | done |
| JSON-based i18n engine (`kk.json`, `ru.json`, `en.json`) with offline fallback and state-preserving switcher | US-02, US-06, FR-03, NFR-07 | must | 1 | done |
| Interactive project category filter (`All Projects`, `Personal Apps`, `KBTU Labs`) | US-03, FR-06, NFR-02 | should | 2 | done |
| Safe Contact form with localized client-side validation and XSS sanitization | US-05, FR-07, FR-08, NFR-04, NFR-05 | must | 2 | done |
| Automated testing, agentic review, and InfinityFree HTTPS deployment | US-04, US-06, NFR-03, NFR-05, NFR-06 | must | 2 | done |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 08.12.2026 | `6ab7366` | Verified PR title and branch setup (`tsis-01` -> `main`). | Opened PR `TSIS 01 - Personal Website` and added report sections 1-3: setup baseline, 8 FR, 7 NFR, 6 user stories with Given/When/Then criteria, 2-iteration backlog, content inventory, privacy matrix, and safe contact method. |
| CP2 Design | 08.12.2026 | `6ab7366` | Confirmed PNG wireframe replacement for SVG preview compatibility. | Added `design/sequence-diagram.mmd`, `design/component-diagram.mmd`, `design/wireframe-desktop.png`, `design/wireframe-mobile.png`, and completed report section 4. |
| CP3 Prototype | 08.12.2026 | `a883b43` | Asked how to preview locally and refine styling in CP4. | Committed initial unmodified vibe-coded prototype in `site/` and recorded initial prompt (`17cac9a`) and clean-up audit in report section 5. |
| CP4 Quality | 08.12.2026 | `19711ff` | Debugged `file://` JSON `fetch()` CORS fallback and refined Kazakh/Russian/English bio. | Implemented trilingual `lang/{kk,ru,en}.json` with offline fallback, vintage stationery CSS theme, mobile menu, project filters, `site/README.md`, `site/AGENTS.md`, `ai-evidence.md`, `AI_USAGE.md`, and report sections 6-8. |
| CP5 Launch | 08.12.2026 | `19711ff` | Resolved InfinityFree DNS subdomain error by selecting `.rf.gd`. | Deployed site over HTTPS to `https://perizat-dev.rf.gd`, captured 5 launch and language screenshots in `evidence/`, completed sections 9-10 reflection, and validated with `check_tsis.py`. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Hero & About biography text (3rd-year KBTU Computer Systems and Software Engineering student) | yes | yes | yes | Written by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Inline SVG pastel stationery monogram (`PZ`) & bow brand mark | n/a | n/a | n/a | Created by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Technical Skills list (Python, C++, Java, JS, HTML/CSS, Git, OOP, ADS) | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original factual summary (MIT Licence) |
| Project Card 1: Personal Finance Tracker description & tech tags | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Project Card 2: Language Learning Telegram Bot description & tech tags | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Project Card 3: KBTU Coursework Repositories (OOP, PP2, Web Dev, ADS labs) | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Navigation hamburger icon (`<svg>`) | n/a | n/a | n/a | Inline SVG icon | ISC / MIT Licence |
| Contact section copy & form validation messages | yes | yes | yes | Written by Perizat Zhengiskyzy | Original work (MIT Licence) |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (`Perizat Zhengiskyzy`) | public | Needed for professional identification by recruiters and faculty on a personal portfolio. |
| University and academic program (`KBTU, Computer Systems and Software Engineering, 3rd year`) | public | Demonstrates academic background accurately without exposing sensitive student IDs or group codes on the page. |
| City and country (`Almaty, Kazakhstan`) | public | Useful context for local internship opportunities without exposing an exact home address. |
| GitHub username and public profile (`perizatzhengiskyzy`) | public | Allows visitors and interviewers to inspect source code repositories directly. |
| KBTU Student ID | omitted | Explicitly prohibited by course privacy policy; can be misused for university account impersonation. |
| Personal phone number | omitted | High risk of spam, social engineering, and unwanted calls when published on the open web. |
| Home street address | omitted | Physical safety and privacy risk; unnecessary for a developer portfolio. |
| University grades / GPA transcript | omitted | Private academic records prohibited by course policy and irrelevant to public portfolio browsing. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Accidentally including my KBTU student ID in the subdomain name, resume text, or sample screenshots, or exposing my personal phone number/home address. | Chose a neutral subdomain (`perizat-dev.rf.gd`), audited all text and metadata against student ID and phone regex patterns, and omitted phone, address, and grades entirely. |
| Copyright | Copying proprietary images, commercial icons, or third-party templates without attribution or licence compliance. | Used only self-written text, self-authored project descriptions, original inline SVG graphics, and open-source ISC/MIT UI icons documented in §3.1 and §4.5. |
| False claims | AI vibe-coding tools might hallucinate fake work experience, non-existent awards, or inflated metrics. | Manually audited every generated text file (`kk.json`, `ru.json`, `en.json`) and shortened my biography so only truthful 3rd-year KBTU studies and real projects (Finance Tracker, Language Bot, OOP/PP2/Web/ADS labs) are listed. |
| Bias in generated text | AI-generated bios or translations could use awkward Kazakh phrasing or inaccurate translation of my academic major. | Reviewed and refined all Kazakh, Russian, and English strings manually with the exact official program title (*Есептеу техникасы және бағдарламалық қамтамасыз ету* / *Вычислительная техника и программное обеспечение*). |
| Account security | Exposing API keys, form-service tokens, or InfinityFree FTP credentials in public GitHub commits or client-side JavaScript. | Used a purely client-side safe contact workflow with zero backend tokens, excluded `.env` files, and verified repository cleanliness with automated secret scans. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
Visitors contact me through an interactive client-side Contact form combined with a direct link to my public GitHub profile (`https://github.com/perizatzhengiskyzy`). The form validates input locally in JavaScript (`Name`, `Email`, `Message`) and renders feedback safely via `textContent` without requiring third-party API keys, backend databases, phone numbers, or home address disclosure, ensuring zero sensitive personal data or credentials are exposed in the HTML source or network requests.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html — Single-Page Portfolio with Dynamic i18n: kk | ru | en)
├── #about      — Hero & Academic Profile (Perizat Zhengiskyzy, KBTU 3rd Year)
├── #skills     — Categorized Technical Skills (Languages, Web & Tools, CS Foundations)
├── #projects   — Filterable Portfolio (Personal Finance Tracker, Language Telegram Bot, KBTU Labs)
├── #contact    — Safe Validated Contact Form & Direct GitHub Link
└── footer      — Privacy Notice & Copyright
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | `design/wireframe-desktop.png` |
| Mobile | `design/wireframe-mobile.png` |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | `design/sequence-diagram.mmd` |
| Structure | component | `design/component-diagram.mmd` |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single-page semantic HTML5 document (`index.html`) divided into modular `<section>` blocks (`#about`, `#skills`, `#projects`, `#contact`) styled via `styles.css` and controlled by `app.js`. |
| Navigation | Sticky top `<header>` with smooth-scroll anchor links on desktop (`>= 768px`) that collapses into an accessible ARIA hamburger drawer on mobile (`< 768px`). |
| Language switching | Client-side JSON dictionary engine (`lang/kk.json`, `lang/ru.json`, `lang/en.json`) with an offline `FALLBACK_TRANSLATIONS` map bound via `data-i18n` attributes; switching updates DOM text, placeholders, `<title>`, `<meta name="description">`, and `<html lang>` in place without reloading or losing scroll position. |
| Storage | Static UTF-8 JSON files for translations plus browser `localStorage` (`preferred_lang`) to remember the visitor's chosen language across visits, requiring zero server-side database. |

### 4.4 Design decisions

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Vanilla HTML5/CSS3/ES6+ with JSON i18n dictionaries and JS fallback | Separate static HTML pages per language (`index-kk.html`, `index-ru.html`, `index-en.html`) | Requires maintaining a lightweight JS DOM-binding script, but eliminates 3x HTML markup duplication, works both over `file://` and HTTPS, and keeps the visitor at their exact scroll position when switching languages. |
| 2 | Client-side validated contact form with XSS-safe `textContent` rendering | Third-party form backend API (Formspree / EmailJS with API keys) or PHP mail script | Does not send background server emails automatically, but guarantees zero exposed API keys in GitHub and avoids InfinityFree PHP `mail()` spam blocks. |
| 3 | Inline SVG graphics and CSS gingham/stationery patterns | Heavy raster PNG backgrounds and external icon/font CDN bundles | Simpler visual assets than photography, but keeps total `site/` size around `0.1 MB`, prevents broken external CDN dependencies, and guarantees crisp scaling on all displays. |

### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| Inline SVG hamburger icon (`24x24` stroke lines) | Mobile navigation toggle button in `site/index.html` | ISC / MIT Licence |
| System UI & Serif font stacks (`Georgia`, `system-ui`) | Global editorial headings and body typography in `site/styles.css` with full Kazakh Cyrillic glyph support | Built-in OS fonts (No external licence required) |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `a883b43`

The exact initial prompt:

```text
Build a clean, responsive personal portfolio website in semantic HTML5, CSS3, and vanilla JavaScript for Perizat Zhengiskyzy, a Computer Science student in group CSCI-2208 at KBTU in Almaty, Kazakhstan. Include a sticky navigation bar with KK, RU, and EN language buttons, an About section highlighting software engineering and cybersecurity interests, a Technical Skills section (Python, C++, Java, JavaScript, HTML5/CSS3, Git/GitHub, OOP, ADS), a Featured Projects section showcasing a Personal Finance Tracker, a Language Learning Telegram Bot, and KBTU CS coursework repositories (OOP, PP2, Web Development, ADS) linking to https://github.com/perizatzhengiskyzy, and a validated Contact form. Do not include any student ID, phone number, home address, or external paid APIs.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Inspected `site/index.html`, `site/styles.css`, and `site/app.js` manually; found non-functional language switcher buttons without i18n bindings and a basic mobile media query that hid `.nav-links` without a toggle button. Replaced with a complete JSON + fallback i18n loader and accessible mobile hamburger menu in CP4. |
| Placeholder text | Searched all markup and script files for `Lorem`, `placeholder`, `TODO`, and dummy URLs; replaced generic form placeholder strings with localized dictionary keys in `lang/kk.json`, `lang/ru.json`, and `lang/en.json`. |
| Fabricated claims | Audited all biography and project descriptions line by line against real coursework and GitHub repositories; refined the biography to state my exact 3rd-year Computer Systems and Software Engineering program at KBTU and removed the group code from visible page text. |
| Exposed secrets | Scanned all files in `site/` for API key patterns (`sk-`, `AIza`, `ghp_`), student ID regex `\d{2}[A-Za-z]\d{6}`, and phone numbers; `none found`. |
| Unnecessary packages | Checked `site/` directory tree for `node_modules`, `package-lock.json`, or unused CSS/JS libraries; `none found` (zero-dependency vanilla HTML/CSS/JS architecture). |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Page `<title>` | metadata | Перизат Жеңісқызы — Жеке портфолио веб-сайты | Перизат Жеңісқызы — Портфолио разработчика | Perizat Zhengiskyzy — Software Engineering & Cybersecurity Portfolio |
| Navigation link: About | navigation | Мен туралы | Обо мне | About |
| Navigation link: Projects | navigation | Жобалар | Проекты | Projects |
| Navigation link: Contact | navigation | Байланыс | Контакты | Contact |
| Hero CTA button | button | Жобаларды көру | Смотреть проекты | View Projects |
| Project filter button | button | Жеке жобалар | Личные проекты | Personal Apps |
| Contact submit button | button | Хабарлама жіберу | Отправить сообщение | Send Message |
| Invalid email error | validation | Дұрыс электрондық пошта мекенжайын енгізіңіз. | Пожалуйста, введите корректный адрес электронной почты. | Please enter a valid email address. |
| Empty name error | validation | Аты-жөніңізді енгізіңіз (кемінде 2 таңба). | Пожалуйста, введите имя (минимум 2 символа). | Please enter your name (at least 2 characters). |
| Academic role subtitle | content | Есептеу техникасы және бағдарламалық қамтамасыз ету · ҚБТУ | Вычислительная техника и программное обеспечение · КБТУ | Computer Systems and Software Engineering · KBTU |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | Initial JSON dictionaries were drafted with Google Gemini, then I manually reviewed and edited every Kazakh, Russian, and English string myself—verifying my exact academic major name, natural Kazakh grammar, and consistent terminology across buttons and validation alerts. |
| How the switch keeps the visitor on the same page | Clicking `KK`, `RU`, or `EN` invokes `setLanguage(lang)` in `site/app.js`, which updates `[data-i18n]` and `[data-i18n-placeholder]` DOM nodes in place without page navigation or `window.scrollTo`, keeping the visitor at their exact scroll position. |
| `lang` attribute per language | `setLanguage(lang)` dynamically sets `document.documentElement.lang` to `"kk"`, `"ru"`, or `"en"` and updates `aria-pressed` on the active language button. |
| UTF-8 and Kazakh letters checked on the deployed site | Declared `<meta charset="UTF-8">` as the first tag inside `<head>` and saved all HTML/JS/JSON files in UTF-8 without BOM; verified Kazakh specific letters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`) render cleanly without mojibake on `https://perizat-dev.rf.gd`. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01, FR-04, NFR-06 | T-01, T-11 | PASS |
| AC-02 | FR-03, NFR-02, NFR-07 | T-03, T-09 | PASS |
| AC-03 | FR-05, FR-06, FR-08, NFR-05 | T-04, T-05 | PASS |
| AC-04 | FR-02, NFR-01, NFR-03 | T-02, T-07, T-08 | PASS |
| AC-05 | FR-07, NFR-04, NFR-05 | T-06, T-10 | PASS |
| AC-06 | NFR-04, NFR-05, NFR-07 | T-11, T-12 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Open homepage at `1440x900` and click `About`, `Skills`, `Projects`, `Contact` in the sticky header | Smooth scroll to each target section with header remaining visible | All 4 anchor links scrolled smoothly to their matching sections | PASS | Chrome 131, Windows 11 (`1440x900`) |
| T-02 | responsive layout | Resize viewport to `375x812` (iPhone mobile preset) and toggle `#menu-toggle` | Hamburger button opens mobile nav drawer; `document.documentElement.scrollWidth <= clientWidth` | Menu drawer opened cleanly; `scrollWidth` equaled `375px` (`0px` overflow) | PASS | Chrome DevTools Mobile (`375x812`) |
| T-03 | language switching | Scroll to `#projects`, click `KK`, then `RU`, then `EN` | All UI labels, cards, buttons, `<title>`, and `<html lang>` update while staying at `#projects` | Instant translation in all 3 languages; `<html lang>` switched `kk` -> `ru` -> `en` without scroll jump | PASS | Chrome 131, Local HTTP Server |
| T-04 | links | Click `Personal Apps` and `KBTU Labs` filters, then inspect GitHub links | Matching project cards filter immediately; external links point to `https://github.com/perizatzhengiskyzy` with `rel="noopener noreferrer"` | Filtering hid non-matching cards; all external links opened safely in new tabs | PASS | Chrome 131, Windows 11 |
| T-05 | forms | Submit `#contact-form` with empty name, invalid email (`abc@`), and 4-char message in `EN` and `KK` | Submission blocked with localized validation errors under each invalid field | Localized errors displayed for all 3 fields; valid input cleared fields and showed confirmation | PASS | Chrome 131, Windows 11 |
| T-06 | accessibility | Navigate entire page using only `Tab` and `Enter`; inspect `aria-expanded`, `aria-pressed`, and contrast | Visible focus outline on interactive elements; valid ARIA attributes and WCAG AA contrast | All buttons/links reachable by keyboard; `aria-pressed` and `aria-expanded` updated accurately | PASS | Edge 131, Windows 11 |
| T-07 | browser compatibility | Open site in Microsoft Edge and Chrome and test theme toggle (`light` / `dark`) and i18n | Consistent gingham background, stationery borders, serif fonts, and working JS across browsers | Identical layout and interactive behavior observed across tested browsers | PASS | Edge 131 & Chrome 131, Windows 11 |
| T-08 | error handling | Open `site/index.html` directly via `file://` where `fetch()` is blocked, and call `setLanguage('invalid')` | Script catches `fetch` error gracefully using `FALLBACK_TRANSLATIONS` and defaults invalid codes to `'en'` | Language switching worked seamlessly offline and invalid code safely defaulted to English | PASS | Chrome 131 (`file://` protocol) |
| T-09 | language switching | Reload page after selecting Kazakh (`kk`) | `localStorage.getItem('preferred_lang')` restores Kazakh automatically on load | Page initialized directly in Kazakh with `lang="kk"` and active `KK` pill | PASS | Chrome 131, Local HTTP Server |
| T-10 | forms | Enter `<script>alert(1)</script>` into the Name field with valid email and message and submit | Input is rendered safely as plain text via `textContent` with no script execution | Script tags treated as plain text; zero alert popup or HTML injection | PASS | Chrome 131, Windows 11 |
| T-11 | deployed-site | Load `https://perizat-dev.rf.gd` on desktop and verify SSL padlock, UTF-8 Kazakh glyphs, and zero console errors | Valid `https://` certificate, `0` console/network errors, all assets loaded | Public HTTPS URL loaded with valid TLS padlock, crisp Kazakh letters, and clean console | PASS | Chrome 131, InfinityFree HTTPS |
| T-12 | deployed-site | Open `https://perizat-dev.rf.gd` on mobile screen (`375px`) and test language switch and form validation | Responsive mobile layout, working `KK/RU/EN` switch, and working contact validation over HTTPS | Mobile layout, translations, and contact form passed all checks on live subdomain | PASS | Mobile Chrome (`375x812`), InfinityFree HTTPS |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| `tests/check_tsis.py` | Repository structure, `site/` cleanliness, privacy regexes (`W1-W6`), UML/wireframes (`D1-D2`), screenshots (`E1-E2`), AI evidence (`A1`), and report completeness (`L1-L15`) | `pass=26 fail=0 error=0 (26 checks)` |
| W3C Markup & CSS Inspection / DevTools Audit | Semantic HTML5 landmarks, UTF-8 encoding, ARIA labels, contrast ratios, and mobile overflow (`375px`) | `0 HTML syntax errors; 0px horizontal overflow; WCAG AA compliant` |

```text
TSIS #01 - vibe-coded personal website

W1     site/: an entry page and a README                                                    PASS  site/index.html, site/README.md
W2     site/ is clean: no .env, node_modules, nested .git or keys; under 25 MB               PASS  clean, 0.1 MB
W3     no student ID or phone number in site/ or in the public URL                          PASS  no student ID or phone number found
W4     site/: AGENTS.md or an equivalent: scope, commands, conventions, acceptance criteria   PASS  site/AGENTS.md covers scope, commands, conventions, acceptance criteria
W5     site/: English and two more languages declared                                       PASS  languages: en, kk, ru
W6     site/: UTF-8, a title, an alt text on every image                                    PASS  UTF-8, a title, every image with alt
------------------------------------------------------------------------------
SUMMARY pass=26 fail=0 error=0   (26 checks)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Fellow 3rd-year KBTU Computer Science student | Browsed the portfolio on a smartphone screen (`375px`), switched between `KK`, `RU`, and `EN`, filtered projects, and tested the contact form | Noticed that opening the HTML file directly from disk initially failed to load external JSON translations, and suggested making the Hero bio shorter and clearer | Added the `FALLBACK_TRANSLATIONS` dictionary in `site/app.js` so language switching works both offline and on HTTPS servers, and tightened the Hero bio across all three languages |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Enforced | Hosted on InfinityFree (`https://perizat-dev.rf.gd`) with free SSL/TLS certificate enabled (`T-11`). |
| Input validation | Implemented | Client-side validation in `site/app.js` checks name length (`>= 2`), email format regex, and message length (`>= 10`), rendering output strictly via `textContent` (`T-05`, `T-10`). |
| Secret handling | Clean | Zero API keys, tokens, `.env` files, or credentials exist in `site/` or Git history; verified by `W2` regex scan in `check_tsis.py`. |
| Authentication | `none` | Static public portfolio contains no private user accounts, admin panels, or sensitive personal records (`student ID`, `phone`, `address` omitted per §3.2). |
| Graceful failure | Implemented | If `fetch('lang/*.json')` fails or an unsupported language code is requested, `app.js` falls back cleanly to `FALLBACK_TRANSLATIONS.en` without breaking the UI (`T-08`). |
| Backup of source files | Active | Full version-controlled source code, diagrams, evidence, and reports are backed up on GitHub (`perizatzhengiskyzy/se-practice`, branch `tsis-01`). |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | Pasted the exact 8 functional requirements (`FR-01`–`FR-08`), 7 non-functional requirements (`NFR-01`–`NFR-07`), and Given/When/Then acceptance criteria (`AC-01`–`AC-06`) from `report.md` §2. |
| Repository map | Provided the target directory layout (`tsis-01/site/index.html`, `styles.css`, `app.js`, `lang/{kk,ru,en}.json`, `README.md`, `AGENTS.md`) and `tsis-01/design/` diagram paths. |
| Constraints | Specified zero-cost InfinityFree static hosting, strict privacy exclusions (no student ID, phone, address, or group code on the site), UTF-8 Kazakh support, and visual aesthetic guidelines. |
| Relevant files | Supplied the existing `site/index.html`, `site/styles.css`, `site/app.js`, and `tests/check_tsis.py` validation rules before requesting refactoring or code review. |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
Perform an independent code and security review of tsis-01/site/ against my functional and non-functional requirements (FR-01 to FR-08, NFR-01 to NFR-07), checking security, privacy, accessibility, and maintainability. List concrete improvements categorized so I can evaluate which to accept, correct, or reject.
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Add `aria-pressed` states to language buttons (`KK`, `RU`, `EN`) and `aria-expanded` to `#menu-toggle` | accepted | Improves screen-reader accessibility (`NFR-03`) with minimal JavaScript overhead. | Implemented in `site/index.html` and `setLanguage()` in `site/app.js` (verified in `T-06`). |
| 2 | Enforce `rel="noopener noreferrer"` on all external GitHub links and use `textContent` instead of `innerHTML` for form messages | accepted | Prevents reverse-tabnabbing and DOM-based XSS vulnerabilities (`NFR-05`). | Verified across all `<a>` tags in `site/index.html` and form handlers in `site/app.js` (`T-10`). |
| 3 | Add `site/README.md` and `site/AGENTS.md` documenting scope, local commands, coding rules, and acceptance criteria | accepted | Improves repository maintainability (`NFR-07`) and satisfies automated checks `W1` and `W4`. | Committed `site/README.md` and `site/AGENTS.md`; `check_tsis.py` reports `W1 PASS` and `W4 PASS`. |
| 4 | Replace the geometric SVG monogram in the Hero card with an external portrait image loaded via CDN | corrected | External CDN image URLs risk broken assets or tracking; instead, I upgraded the self-contained inline SVG monogram with a pastel ribbon-bow frame that stays offline-safe and under 100 KB. | Updated inline `<svg class="avatar-svg">` in `site/index.html` (`W2` clean, `0.1 MB`). |
| 5 | Integrate a third-party EmailJS API endpoint with a client-side public key for automatic background email sending | rejected | Embedding third-party API keys in public client-side code risks quota abuse and conflicts with strict secret-handling and zero-dependency rules (`NFR-04`, `NFR-05`). | Kept local validation workflow in `site/app.js` with zero external keys (`W2 PASS`). |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | `https://perizat-dev.rf.gd` |
| Final commit | `19711ff` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-08 |
| Hosting limitations | InfinityFree free tier supports static HTML/CSS/JS and PHP only, enforces daily hit/inode caps, injects a lightweight anti-bot cookie script on first visit, and has no SSH/Git auto-deploy. |
| Known limitations | Contact form performs client-side validation and confirmation without sending server-side emails because free static hosting blocks unauthenticated SMTP and storing third-party API keys in client JS would violate security rules. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Switched between `KK`, `RU`, and `EN` on `https://perizat-dev.rf.gd`; all labels, buttons, validation messages, `<title>`, and `<html lang>` updated cleanly with proper Kazakh UTF-8 rendering. |
| Every navigation path | PASS | Clicked `About`, `Skills`, `Projects`, and `Contact` in both desktop sticky header and mobile hamburger drawer; every anchor scrolled smoothly to its target section. |
| Every asset (images, fonts, styles) | PASS | `styles.css`, `app.js`, `lang/{kk,ru,en}.json`, and the inline SVG monogram loaded with HTTP 200 status and zero console errors. |
| Every form | PASS | Tested empty submission, invalid email format, short message, and valid submission in all three languages; localized errors and success confirmation functioned as expected. |
| Mobile layout | PASS | Verified at `375x812` viewport width; all grids stacked into a single column with `0px` horizontal overflow and accessible touch targets. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 26 checks in `tests/check_tsis.py` pass without errors or failures. |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement. -->

<!-- Write your reflection below this line -->
Building and launching my personal portfolio through a structured vibe-coding workflow showed me how much engineering discipline sits between an initial AI-generated prototype and a reliable production website. In CP3, the first generated version produced a working static page in English, but the language switcher buttons were purely visual placeholders without translation logic, the mobile media query simply hid navigation links instead of offering a usable menu, and my academic group code appeared on the page alongside generic placeholder text.

During CP4, I refactored the architecture so that layout, styling, and localized content are cleanly separated. Moving all visible strings, button labels, placeholders, validation errors, and page metadata into `lang/kk.json`, `lang/ru.json`, and `lang/en.json` made maintaining three languages manageable without duplicating HTML markup. When my peer tester opened `index.html` directly from disk and discovered that browsers block `fetch()` calls to local JSON files over the `file://` protocol, I added a `FALLBACK_TRANSLATIONS` dictionary inside `app.js`. That change ensured language switching works identically whether opened offline from a folder or served over HTTPS. I also refined the visual design into a vintage pastel stationery aesthetic with a gingham background, light and dark themes, and project category filters while keeping WCAG AA contrast and semantic HTML5 landmarks intact.

Preparing for CP5 deployment on InfinityFree required practical troubleshooting as well. Creating the initial `.infinityfreeapp.com` subdomain triggered a temporary DNS error on the host, which I resolved by switching to the `.rf.gd` zone and registering `https://perizat-dev.rf.gd` with a free SSL certificate. After uploading the `site/` files into `htdocs/`, I verified the live URL across desktop (`1440px`) and mobile (`375px`) viewports, confirmed that Kazakh Cyrillic characters (`Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, І`) render accurately under UTF-8, and checked that zero student IDs, phone numbers, group numbers, or credentials appear anywhere in the DOM or repository.

Two main limitations remain in the current release. First, because InfinityFree free hosting is static and storing third-party email API tokens in client-side JavaScript would expose secrets, the contact form validates and sanitizes messages locally rather than dispatching automated emails. Second, adding new projects currently requires editing both HTML cards and three JSON translation files manually, which increases maintenance effort as my portfolio grows. As a next improvement, I plan to store project entries in a single structured `projects.json` dataset rendered dynamically by JavaScript and integrate a privacy-preserving serverless endpoint with rate limiting for real email delivery.