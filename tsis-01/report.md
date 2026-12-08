# TSIS #01 — Report: Vibe-Coded Personal Website

**Name: Perizat Zhengikyzy**
**Group: CSCI-2208**
**Date: 08.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Bolt.new (free tier) and Google AI Studio (free tier) |
| Assistant (tool) | Google Gemini / Bolt.new AI Assistant |
| Exact model (with its version, or `not displayed`) | Gemini 2.5 Pro (not displayed in Bolt.new UI) |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Semantic HTML5, CSS3 (Custom Properties & Flexbox/Grid), Vanilla JavaScript (ES6+), JSON i18n |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`), English (`en`) |
| Hosting (InfinityFree, the subdomain) | InfinityFree (`https://perizat-dev.infinityfreeapp.com`) |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | IT recruiters, tech internship coordinators (e.g., RBK IT School, Solva Technology), KBTU faculty, and fellow CS students |
| User goals | Quickly evaluate Perizat's software engineering background, inspect live/GitHub repositories (Finance Tracker, Language Bot, ADS/OOP labs), and send a safe inquiry in Kazakh, Russian, or English |
| Scope | Responsive single-page / multi-section personal portfolio website with About, Education (KBTU), Technical Skills, Featured Projects, and Contact sections in 3 languages (`kk`, `ru`, `en`), hosted over HTTPS on InfinityFree |
| Constraints | Zero budget (free vibe-coding tokens, free InfinityFree hosting and subdomain, free Let's Encrypt SSL); static front-end architecture compatible with InfinityFree; strict privacy rules (no student ID, phone, or home address); deadline Friday 11 Dec 2026 |
| Risks | Oversharing personal identifiers in domain/code; broken UTF-8 encoding for Kazakh Cyrillic letters (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`) on shared hosting; inconsistent translations across languages; hardcoded API keys or credentials |
| Exclusions | Server-side database or paid backend hosting; user registration/login accounts; downloadable PDF transcripts or personal ID documents; phone number or street address |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | The website shall display a Hero and About section introducing Perizat Zhengiskyzy, her CSCI-2208 Computer Science studies at KBTU, and her focus on software engineering and cybersecurity. |
| FR-02 | The website shall provide a sticky navigation bar with smooth anchor links to About, Skills, Projects, and Contact sections on both desktop and mobile viewports. |
| FR-03 | The website shall provide an interactive language switcher (`KK`, `RU`, `EN`) accessible from the header on every screen size that updates all visible UI strings, buttons, validation messages, and page metadata without reloading or resetting scroll position. |
| FR-04 | The website shall showcase a categorized Technical Skills matrix covering programming languages (Python, C++, Java, JavaScript), web technologies (HTML5, CSS3, Git/GitHub), and core CS foundations (OOP, Algorithms & Data Structures). |
| FR-05 | The website shall display a Featured Projects section with descriptions, tech stacks, and direct GitHub repository links (`github.com/perizatzhengiskyzy`) for the Personal Finance Tracker, Language Learning Telegram Bot, and KBTU CS coursework (OOP, PP2, Web Dev, ADS). |
| FR-06 | The website shall allow visitors to filter or inspect project details by category (Personal Apps vs. University Labs). |
| FR-07 | The website shall include an interactive Contact form with client-side validation for Name, Email, and Message fields, displaying localized error and confirmation messages in the active language (`kk`, `ru`, `en`). |
| FR-08 | The website shall provide external links to the author's public GitHub profile (`https://github.com/perizatzhengiskyzy`) and a safe email contact action without exposing raw credentials or private phone numbers. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | The layout shall render without horizontal overflow (`scrollWidth <= clientWidth`) across viewport widths from `360px` (mobile) to `1440px` (desktop), collapsing navigation into a mobile menu below `768px`. |
| NFR-02 | Usability | A first-time visitor shall be able to switch languages and locate any project repository link within 2 clicks (under 10 seconds) with clear active-language visual feedback. |
| NFR-03 | Accessibility | All pages shall achieve a Lighthouse Accessibility score of `>= 90`, use semantic HTML5 landmarks (`header`, `nav`, `main`, `section`, `footer`), provide `alt` attributes on 100% of images, and maintain WCAG AA color contrast (`>= 4.5:1`). |
| NFR-04 | Privacy | Zero private identifiers (KBTU student ID pattern `\d{2}[A-Za-z]\d{6}`, Kazakhstan phone numbers, home address, or grades) shall appear anywhere in the public URL, DOM, source code, or repository commits. |
| NFR-05 | Security | The deployed site shall enforce HTTPS (`https://`), sanitize all contact form text inputs before DOM rendering to prevent XSS, include `rel="noopener noreferrer"` on external links, and contain zero hardcoded secrets or API keys. |
| NFR-06 | Performance | The site shall load in under `2.5 seconds` on a simulated 4G connection, keep total repository asset weight under `5 MB` (well below the 25 MB limit), and achieve a Lighthouse Performance score of `>= 90`. |
| NFR-07 | Maintainability | All localized text strings shall be separated from HTML layout into structured `lang/kk.json`, `lang/ru.json`, and `lang/en.json` dictionaries with UTF-8 encoding and documented in `README.md` and `AGENTS.md`. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As an IT recruiter, I want to read Perizat's academic background, technical skills, and career interests in a clear layout so that I can assess her suitability for a software engineering or cybersecurity internship. |
| US-02 | As a Kazakh- or Russian-speaking visitor, I want to switch the site language between Kazakh (`kk`), Russian (`ru`), and English (`en`) without losing my current scroll position so that I can read all content comfortably in my preferred language. |
| US-03 | As a technical interviewer, I want to inspect Perizat's featured projects (Personal Finance Tracker, Language Learning Telegram Bot, and OOP/PP2/Web/ADS labs) and open their GitHub repositories so that I can verify her coding experience. |
| US-04 | As a mobile smartphone user, I want the navigation menu, project cards, and contact form to adapt cleanly to a `375px` screen so that I can browse the portfolio without zooming or horizontal scrolling. |
| US-05 | As a prospective collaborator, I want to submit a message through a validated contact form with clear feedback in my chosen language so that I know whether my input is valid and how to reach Perizat safely. |
| US-06 | As the website owner, I want all private data (student ID, phone number, address) excluded and all translations stored in external JSON files so that my privacy is protected and future updates require editing only JSON dictionaries. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | A visitor opens the public homepage (`https://perizat-dev.infinityfreeapp.com`) | The page finishes loading | The Hero, About (KBTU CSCI-2208), and Technical Skills sections are visible with accurate, truthful information and no placeholder text. |
| AC-02 | US-02 | The visitor is viewing the Projects section in English (`lang="en"`) | The visitor clicks the `KK` or `RU` language button | All navigation items, headings, project descriptions, buttons, and `<title>` update immediately to Kazakh or Russian, `<html lang>` changes to `kk` or `ru`, and the viewport remains at the Projects section. |
| AC-03 | US-03 | The visitor is viewing the Featured Projects section | The visitor clicks a project filter or clicks a GitHub repository button | Only matching projects (e.g., Personal Apps or University Labs) are shown, and external links open `github.com/perizatzhengiskyzy` safely in a new tab (`rel="noopener noreferrer"`). |
| AC-04 | US-04 | The website is opened on a mobile viewport (`375x812px`) | The visitor opens the mobile navigation menu and scrolls through every section | All sections stack vertically with `0px` horizontal overflow, readable font sizes (`>= 16px` body), and accessible touch targets (`>= 44x44px`). |
| AC-05 | US-05 | The visitor is on the Contact form in any active language (`kk`, `ru`, or `en`) | The visitor submits an empty form or an invalid email address | Form submission is blocked, localized validation errors appear below the invalid fields, and submitting valid input displays a localized confirmation state without exposing private credentials. |
| AC-06 | US-06 | The source files in `site/` and the deployed HTTPS URL are inspected | Automated regex scans and manual audits check the URL, HTML, JS, and JSON files | Zero student IDs, phone numbers, or API secrets exist, and all UI text is loaded from `lang/kk.json`, `lang/ru.json`, and `lang/en.json` with valid UTF-8 encoding. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Core semantic HTML5 structure, Hero, About, Skills, and Projects sections | US-01, US-03, FR-01, FR-04, FR-05 | must | 1 | planned |
| Responsive CSS Grid/Flexbox layout and mobile navigation toggle | US-04, FR-02, NFR-01, NFR-03 | must | 1 | planned |
| JSON-based i18n engine (`kk.json`, `ru.json`, `en.json`) with state-preserving switcher | US-02, US-06, FR-03, NFR-07 | must | 1 | planned |
| Interactive project category filter (Personal Projects vs. KBTU Labs) | US-03, FR-06, NFR-02 | should | 2 | planned |
| Safe Contact form with localized client-side validation and XSS sanitization | US-05, FR-07, FR-08, NFR-04, NFR-05 | must | 2 | planned |
| Performance optimization, WCAG AA contrast audit, and InfinityFree HTTPS deployment | US-04, US-06, NFR-03, NFR-05, NFR-06 | must | 2 | planned |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 08.12.2026 | `pending` | None | Added initial report sections 1-3: setup baseline, 8 FR, 7 NFR, 6 user stories with Given/When/Then criteria, prioritized 2-iteration backlog, content inventory, privacy matrix, and safe contact design. |
| CP2 Design | | | | |
| CP3 Prototype | | | | |
| CP4 Quality | | | | |
| CP5 Launch | | | | |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Hero & About biography text (KBTU CSCI-2208 student profile) | yes | yes | yes | Written by Perizat Zhengiskyzy | Original work (MIT / All rights reserved by author) |
| Custom SVG geometric developer avatar / monogram | n/a | n/a | n/a | Created by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Technical Skills list (Python, C++, Java, JS, HTML/CSS, Git, OOP, ADS) | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original factual summary (Public domain / MIT) |
| Project Card 1: Personal Finance Tracker description & tech tags | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Project Card 2: Language Learning Telegram Bot description & tech tags | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Project Card 3: KBTU Coursework Repositories (OOP, PP2, Web Dev, ADS labs) | yes | yes | yes | Authored by Perizat Zhengiskyzy | Original work (MIT Licence) |
| Navigation & UI icons (GitHub, Globe, Mail, Menu, External Link) | n/a | n/a | n/a | Inline SVG icons (Lucide Icons / custom SVG) | ISC / MIT Licence |
| Contact section copy & form validation messages | yes | yes | yes | Written by Perizat Zhengiskyzy | Original work (MIT Licence) |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| Full name (`Perizat Zhengiskyzy`) | public | Needed for professional identification by recruiters and faculty on a personal portfolio. |
| University, faculty, and academic group (`KBTU, SITE, CSCI-2208`) | public | Demonstrates Computer Science education background without revealing sensitive account IDs. |
| City and country (`Almaty, Kazakhstan`) | public | Useful context for local internship and job opportunities without exposing an exact address. |
| GitHub username and public profile (`perizatzhengiskyzy`) | public | Allows visitors and interviewers to inspect code repositories directly. |
| KBTU Student ID | omitted | Explicitly prohibited by course privacy policy; can be misused for university account impersonation. |
| Personal phone number | omitted | High risk of spam, social engineering, and unwanted calls when published on the open web. |
| Home street address | omitted | Physical safety and privacy risk; unnecessary for a developer portfolio. |
| University grades / GPA transcript | omitted | Private academic records prohibited by course policy and irrelevant to public portfolio browsing. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | Accidentally including my KBTU student ID in the subdomain name, resume text, or sample lab screenshots, or exposing my personal phone number/home address. | Chose a neutral subdomain (`perizat-dev.infinityfreeapp.com`), audited all text and metadata against student ID and phone regex patterns, and omitted phone, address, and grades entirely. |
| Copyright | Copying proprietary images, commercial icons, or third-party templates without attribution or licence compliance. | Used only self-written text, self-authored project descriptions, original SVG graphics, and open-source ISC/MIT inline SVG icons documented in §3.1 and §4.5. |
| False claims | AI vibe-coding tools might hallucinate fake work experience, non-existent awards, or inflated metrics (e.g., "10,000+ active users"). | Manually audited every generated text file (`kk.json`, `ru.json`, `en.json`) and removed any invented claims so only real projects (Finance Tracker, Language Bot, OOP/PP2/Web/ADS labs) are listed. |
| Bias in generated text | AI-generated bios or translations could use awkward, unnatural Kazakh phrasing or biased self-promotional language. | Reviewed and refined all Kazakh, Russian, and English strings manually to ensure respectful, accurate, and culturally natural wording across all three languages. |
| Account security | Exposing API keys, form-service tokens, or InfinityFree FTP credentials in public GitHub commits or client-side JavaScript. | Used a purely client-side safe contact workflow with zero backend tokens, excluded `.env` files, and verified repository cleanliness with automated secret scans. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->
Visitors contact me through an interactive client-side Contact form combined with a direct link to my public GitHub profile (`https://github.com/perizatzhengiskyzy`) and a click-to-reveal/mailto action for my dedicated professional email alias (`pzeniskyzy@gmail.com`). The form validates input locally in JavaScript and composes a structured message without requiring third-party API keys, backend databases, phone numbers, or home address disclosure, ensuring zero sensitive personal data or credentials are exposed in the HTML source or network requests.


---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/ (index.html — Single-Page Portfolio with Dynamic i18n: ?lang=kk | ru | en)
├── #about      — Hero & Academic Profile (Perizat Zhengiskyzy, KBTU CSCI-2208)
├── #skills     — Categorized Technical Skills (Languages, Web, CS Foundations)
├── #projects   — Filterable Portfolio (Personal Finance Tracker, Language Telegram Bot, KBTU Labs)
├── #contact    — Safe Validated Contact Form & Direct GitHub Link
└── footer      — Privacy Notice, Language Quick-Switch & Copyright

```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop |design/wireframe-desktop.svg |
| Mobile |design/wireframe-mobile.svg |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/sequence-diagram.mmd |
| Structure | component | design/component-diagram.mmd |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | Single-page semantic HTML5 document (index.html) divided into modular <section> blocks (#about, #skills, #projects, #contact) styled via styles.css and controlled by app.js. |
| Navigation | Sticky top <header> with smooth-scroll anchor links on desktop (>= 768px) that collapses into an accessible ARIA hamburger drawer on mobile (< 768px). |
| Language switching | Client-side JSON dictionary engine (lang/kk.json, lang/ru.json, lang/en.json) bound via data-i18n attributes; switching updates DOM text, <title>, <meta name="description">, and <html lang> in place without reloading or losing scroll position. |
| Storage | Static UTF-8 JSON files for translations plus browser localStorage (preferred_lang) to remember the visitor's chosen language across visits, requiring zero server-side database. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Vanilla HTML5/CSS3/ES6+ with JSON i18n dictionaries | Separate static HTML pages per language (index-kk.html, index-ru.html, index-en.html) |Requires writing a lightweight JS DOM-binding script, but eliminates 3x HTML markup duplication and keeps the user at their exact scroll position when switching languages. |
| 2 | Client-side validated contact form with safe mailto/preview workflow |Third-party form backend API (Formspree / EmailJS with API keys) or PHP mail script | Does not send background server emails automatically, but guarantees zero exposed API keys in GitHub and avoids InfinityFree PHP mail() spam blocks. |
| 3 | Inline SVG icons and custom geometric SVG avatar | Heavy raster PNG photos and external icon CDN bundles | Simpler visual aesthetic than photography, but keeps total site size under 100 KB, prevents broken external CDN dependencies, and guarantees crisp scaling on Retina screens. |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
|Lucide Icons (inline SVG paths for GitHub, Globe, Mail, Menu, External Link)  | Navigation header, project cards, and footer links in site/index.html | ISC Licence |
|System UI font stack (system-ui, -apple-system, Segoe UI, Roboto, sans-serif) |Global typography in site/styles.css with full Kazakh Cyrillic glyph support |  Built-in OS fonts (No external licence required) |
---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** (the commit hash)

The exact initial prompt:

```text
Build a clean, responsive personal portfolio website in semantic HTML5, CSS3, and vanilla JavaScript for Perizat Zhengiskyzy, a Computer Science student in group CSCI-2208 at KBTU in Almaty, Kazakhstan. Include a sticky navigation bar with KK, RU, and EN language buttons, an About section highlighting software engineering and cybersecurity interests, a Technical Skills section (Python, C++, Java, JavaScript, HTML5/CSS3, Git/GitHub, OOP, ADS), a Featured Projects section showcasing a Personal Finance Tracker, a Language Learning Telegram Bot, and KBTU CS coursework repositories (OOP, PP2, Web Development, ADS) linking to [https://github.com/perizatzhengiskyzy](https://github.com/perizatzhengiskyzy), and a validated Contact form. Do not include any student ID, phone number, home address, or external paid APIs.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Inspected site/index.html, site/styles.css, and site/app.js manually; found non-functional language switcher buttons without i18n bindings and a basic mobile media query that hid .nav-links without a toggle button. Replaced with a complete JSON i18n loader and accessible mobile hamburger menu in CP4. |
| Placeholder text |  Searched all markup and script files for Lorem, placeholder, TODO, and dummy URLs; replaced generic form placeholder strings with localized dictionary keys in lang/kk.json, lang/ru.json, and lang/en.json. |
| Fabricated claims |Audited all biography and project descriptions line by line against real coursework and GitHub repositories; none found (only truthful KBTU CSCI-2208 details and real projects were generated). |
| Exposed secrets |  Scanned all files in site/ for API key patterns (sk-, AIza, ghp_), student ID regex \d{2}[A-Za-z]\d{6}, and phone numbers; none found. |
| Unnecessary packages |Checked site/ directory tree for node_modules, package-lock.json, or unused CSS/JS libraries; none found (zero-dependency vanilla HTML/CSS/JS architecture). |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
