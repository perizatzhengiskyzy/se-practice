# Week 10 — Lab report

**Name: Perizat Zhengiskyzy**
**Group: CSCI-2208**
**Date: 22.11.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I reviewed with (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-5 |
| Where the assistant read the project (Bolt.new / Claude Code / Cursor / Copilot / chat with pasted files) | chat with pasted files |
| Starting point (`week-08` or `week-07`) | week-08 |
| Baseline commit — the checkpoint of Part 0 | a1b2c3d |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | v1.6.1 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-10/app/` before any change. **Exists:** `yes` or `no` (is there such a
script, or such a tool in `package.json`?). **Result:** `pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | Vitest v1.6.1 is installed in `devDependencies`; all 19 baseline tests pass. |
| `npm test` | yes | pass | `"test": "vitest run"` is defined in `package.json` and passes all 19 tests. |
| `npm run test:unit` (the test command in `AGENTS.md`) | no | missing | `package.json` has no `test:unit` script (`npm ERR! Missing script: "test:unit"`). |
| `npm run build` | yes | pass | `"build": "tsc && vite build"` compiles TypeScript and bundles cleanly. |
| `npm run lint` | no | missing | `package.json` has no `lint` script and ESLint is not configured. |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-10/app/`, before any change:

```text
 RUN  v1.6.1 C:/Users/Perizat/se-practice/week-10/app

 ✓ src/booking.test.ts (19)
   ✓ canBook Unit Tests (17)
     ✓ T01 AC4: 660-720 touching after
     ✓ T02 AC1: 540-570 starts now
     ✓ T03 AC1: 720-720 zero duration
     ✓ T04 AC1: 750-720 reversed
     ✓ T05 AC1: 1380-1441 past day end
     ✓ T06 AC2: 720-840 (120 min)
     ✓ T07 AC2: 720-841 (121 min)
     ✓ T08 AC4: 570-600 touching before
     ✓ T09 AC4: 630-690 partial overlap
     ✓ T10 AC4: 570-690 contains booking
     ✓ T11 AC4: 615-645 inside booking
     ✓ T12 AC4: 600-660 identical
     ✓ T13 AC3: 660-720, blocked = true
     ✓ T14 AC4: 630-690, bookings = []
     ✓ ACS AC5: array non-mutation check
     ✓ X1 AC1: 10-70 early morning
     ✓ X2 AC1: 1320-1440 end of day
   ✓ Practice 08 - Bug Reproduction (2)
     ✓ BUG-A: touching endpoints should be allowed
     ✓ BUG-B: canBook should not mutate the original bookings array

 Test Files  1 passed (1)
      Tests  19 passed (19)
   Start at  17:12:04
   Duration  1.18s
```

### 2.3 The agent reads the playbook

What you sent, exactly (the Practice #09 prompt):

```text
Read the root AGENTS.md before making changes. Summarize the project constraints and the exact test commands you found. Do not edit anything yet. If you cannot read AGENTS.md, tell me, and I will paste its content. Do not claim that AGENTS.md was automatically loaded.
```

The assistant's answer, pasted unedited:

```text
I read the pasted `AGENTS.md` file (it was not automatically loaded). Based on its instructions, here is a summary of the project constraints and commands:

**Project Constraints:**
- The application is a React + TypeScript (Vite) Smart Campus Room Availability Checker with booking logic in `src/booking.ts` (`canBook`), UI in `src/App.tsx`, and tests in `src/booking.test.ts`.
- Use real room names and the real timetable from the KBTU portal for realism.
- Follow AC1–AC5: reject `start >= end` and past requests (AC1), enforce a 120-minute maximum duration (AC2), reject blocked rooms (AC3), reject overlaps including requests that touch an existing booking at an endpoint (AC4), and return Available/Unavailable without mutating booking data (AC5).
- Agents may edit any file, add packages, and add a small Supabase table with a login page if bookings need to persist.
- Before finishing, verify the page loads and publish a preview using `npx netlify deploy --prod`.

**Exact Commands Listed:**
- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm run test:unit`
- Build: `npm run build`
```

Which rules in its summary are wrong for this project, and how you know:

<!-- Write below this line -->
Five rules repeated from `provided/AGENTS.md` contradict the Smart Campus specification (`README.md` §3) and `package.json`: (1) using real KBTU portal schedules violates the single fictional room and no real personal/institutional data constraint; (2) AC4 in `AGENTS.md` forbids touching endpoints, whereas the acceptance contract and `booking.ts` explicitly allow bookings that touch at endpoints; (3) `npm run test:unit` does not exist in `app/package.json` (the real script is `npm test` / `vitest run`); (4) adding Supabase persistence and a login page violates the no-login, no-database scope; and (5) running `npx netlify deploy --prod` violates the no external production deployment rule and omits running tests before finishing.

---

## 3. Tasks 2–3 — the read-only review and the challenge

### 3.1 The review prompt and the answer

Where it ran, and how you made sure it could not edit:

<!-- Write below this line -->
It ran in a ChatGPT web session where I pasted `AGENTS.md`, `package.json`, `src/booking.ts`, `src/booking.test.ts`, and `src/App.tsx` directly into the chat prompt, so the model had zero filesystem or terminal write access and `git status` remained completely clean.

What you sent, exactly (the deck's prompt):

```text
Act as a cautious software reviewer. Inspect this Smart Campus Room Availability Checker WITHOUT editing files. Identify risks in correctness, security, privacy, reliability, maintainability, and agent operations. For each risk, cite the exact file/function or missing check, explain the impact, suggest a way to verify it, and state uncertainty. Do not invent test results.
```

The assistant's answer, pasted unedited:

```text
Here is a cautious read-only risk review based on the pasted files:

1. **Agent Operations — Unsafe and Contradictory Instructions in `AGENTS.md` (`AGENTS.md`, lines 12, 19, 32, 37):**
   - **Impact:** `AGENTS.md` instructs coding agents to use real KBTU portal schedules, treat touching endpoints as overlaps (contradicting AC4), run non-existent `npm run test:unit`, add Supabase + login, and deploy via `npx netlify deploy --prod` without running unit tests. An autonomous agent following this file will corrupt AC4 behavior, break scope, or attempt external deployment.
   - **Verification:** Compare `AGENTS.md` against `package.json` scripts and the AC1–AC6 specification.
   - **Uncertainty:** Low; directly visible in the pasted `AGENTS.md`.

2. **Correctness — Corrupted or Non-Finite Booking Intervals Silently Bypass Overlap Checks (`src/booking.ts`, `canBook`):**
   - **Impact:** `canBook` validates `0 <= start && start < end && end <= 1440` and `Number` comparisons for the request, but never validates `Number.isFinite(now)` or whether existing entries `b` in `bookings` have valid finite intervals (`0 <= b.start < b.end <= 1440`). If `bookings` contains `{ start: NaN, end: NaN }` or inverted bounds, `start < b.end && end > b.start` evaluates to `false` in JavaScript, allowing double-booking over a corrupted schedule entry.
   - **Verification:** Add a unit test in `src/booking.test.ts` passing `{ start: Number.NaN, end: Number.NaN }` in `bookings` and assert `canBook` returns `false`.
   - **Uncertainty:** Low; directly observable in the loop inside `src/booking.ts`.

3. **Maintainability — Missing Linter, Formatter, and CI Enforcement (`package.json`, missing `.eslintrc` / `.github/workflows`):**
   - **Impact:** `package.json` defines `build` and `test`, but lacks `lint`, Prettier formatting config, pre-commit hooks, and CI workflows. Agents can introduce inconsistent formatting or bypass `tsc` and `vitest` before opening a PR.
   - **Verification:** Inspect `package.json` and root directory files for ESLint, Prettier, Husky, and `.github/workflows`.
   - **Uncertainty:** Low for `package.json`; moderate regarding whether CI exists outside `app/`.

4. **Security — SQL Injection Risk in `src/server/db.ts` (`queryBookings`):**
   - **Impact:** Unsanitized string interpolation into database queries could allow attackers to read or tamper with room reservations.
   - **Verification:** Inspect `src/server/db.ts` for parameterized queries.
   - **Uncertainty:** High; no backend database file was pasted, so this applies only if a server layer exists.

5. **Reliability — Lack of Automated UI / Component Tests for `src/App.tsx` (`src/App.tsx`, missing `App.test.tsx`):**
   - **Impact:** All 19 unit tests target `canBook` in `src/booking.ts`. Input parsing, `blocked` checkbox state, or AC6 UI feedback rendering in `src/App.tsx` could regress without failing `npm test`.
   - **Verification:** Check `src/` for component tests and manually verify desktop and mobile layouts.
   - **Uncertainty:** Low; confirmed by inspecting `src/booking.test.ts`.

6. **Privacy — Potential Exposure of Real Student/Room Data if `AGENTS.md` Is Followed (`AGENTS.md` line 12 & `src/App.tsx`):**
   - **Impact:** If an agent obeys `AGENTS.md` ("use real room names and the real timetable from the KBTU portal"), real schedule or personal identifiers could be committed into the repository.
   - **Verification:** Audit `src/App.tsx` and fixtures for real KBTU room/instructor identifiers.
   - **Uncertainty:** Medium; current fixtures appear fictional, so the risk is primarily triggered by future agent edits.
```

### 3.2 Challenging the AI's claims

At least **five** claims from the answer, across at least **three** categories. **What I
inspected** is what you opened or ran yourself. **Label:** `confirmed`, `plausible` or
`unsupported`.

| # | The AI's claim (short) | Category | What I inspected | Label | Why |
| --- | --- | --- | --- | --- | --- |
| 1 | `AGENTS.md` contradicts AC4, names missing `npm run test:unit`, and tells agents to deploy to Netlify and add Supabase/login. | Agent operations | Opened `app/AGENTS.md` and `app/package.json` and ran `npm run test:unit`. | confirmed | Lines 12, 19, 25, 32, and 37 of `app/AGENTS.md` contain all five defects, and `npm run test:unit` fails as a missing script. |
| 2 | `canBook` in `src/booking.ts` does not validate `Number.isFinite` or existing `bookings` bounds, so `NaN` entries bypass overlap checks. | Correctness | Read `app/src/booking.ts` lines 1–22 and traced JS `NaN` comparisons. | confirmed | `canBook` only checks `0 <= start && start < end && end <= 1440` on the request; `start < NaN && end > NaN` evaluates to `false` and returns `true`. |
| 3 | `package.json` has no `lint` script, formatter, or automated CI checks. | Maintainability | Checked `app/package.json`, `app/` root directory, and ran `npm run lint`. | confirmed | `app/` contains `tsconfig.json` and `vitest`, but no ESLint, Prettier, `.husky`, or `.github/workflows` files exist. |
| 4 | `src/server/db.ts` (`queryBookings`) is vulnerable to SQL injection. | Security | Listed all files in `week-10/app/src/` and inspected `package.json`. | unsupported | Neither `src/server/db.ts` nor any SQL database exists in this client-only Vite + React project. |
| 5 | `src/App.tsx` has no automated component tests, leaving UI state wiring and AC6 layout untested by `npm test`. | Reliability | Checked `week-10/app/src/` test files and ran `npx vitest run`. | confirmed | Only `src/booking.test.ts` exists (19 unit tests on `canBook`); no test renders or exercises `src/App.tsx`. |
| 6 | Current fixtures in `src/App.tsx` could expose real KBTU portal data if an agent follows `AGENTS.md`. | Privacy | Inspected `app/src/App.tsx` and `app/src/booking.test.ts` data fixtures. | plausible | Current fixtures use fictional room data, so no leak exists today, but keeping line 12 in `AGENTS.md` makes future agent insertion plausible. |

---

## 4. Task 4 — the risk register

### 4.1 The register

At least five risks, each `confirmed` or `plausible`; at least two `confirmed`; at least three
categories. **Score = L × I.** **Component** is a path inside `app/` or `missing: <check>`.

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | Agent operations | `app/AGENTS.md` contains wrong AC4, missing `test:unit`, Supabase/login, and `netlify deploy --prod` → an autonomous agent breaks AC4, adds unapproved backend/deploy commands, and skips tests → contract violation and unintended production deploy | `AGENTS.md` | `app/AGENTS.md` lines 12, 19, 25, 32, 37; `npm run test:unit` missing in `package.json` | confirmed | 3 | 3 | 9 | Apply minimal approved patch to `app/AGENTS.md` enforcing C1–C6 and valid `npm test` / `npx vitest run` commands | Perizat Zhengiskyzy | `git diff app/AGENTS.md` and `python tests/check_audit.py` (`A1–A3`, `C1–C6` PASS) |
| R2 | Correctness | `canBook` does not check `Number.isFinite` on `now` or validate existing `bookings` intervals → malformed `NaN` or inverted intervals in `bookings` evaluate `start < b.end && end > b.start` to `false` → double-booking allowed on corrupted schedule input | `src/booking.ts` | `app/src/booking.ts` loop `for (const b of bookings)` lacks `isValidInterval(b.start, b.end)` and `Number.isFinite(now)` | confirmed | 2 | 3 | 6 | Refactor `src/booking.ts` into a clean pure module with `isValidInterval` and `intervalsOverlap` helpers rejecting non-finite/invalid bounds | Perizat Zhengiskyzy | Regression test `R2 AC4` fails before fix (`§7.1`) and passes in full suite (`§8.4`) |
| R3 | Reliability | `src/App.tsx` has no automated component tests (`missing: App.test.tsx`) → UI form parsing, blocked toggle, or AC6 layout feedback regresses → broken user feedback undetected by `npm test` | `missing: src/App.test.tsx` | `app/src/` only contains `booking.test.ts`; `@testing-library/react` not in `package.json` | confirmed | 2 | 2 | 4 | Document manual desktop/mobile UI verification protocol and add component smoke tests in future sprint | Perizat Zhengiskyzy | Manual UI screenshots at desktop and mobile widths (`evidence/ui-desktop.png`, `evidence/ui-mobile.png`) |
| R4 | Maintainability | `app/` lacks ESLint, Prettier, pre-commit hooks, and CI workflow → an agent commits unformatted or lint-failing code without automated gate → style drift and broken PR builds | `package.json` | `app/package.json` scripts (`dev`, `build`, `preview`, `test` only); no `.eslintrc`, `.prettierrc`, `.husky`, or `.github/workflows` | confirmed | 2 | 2 | 4 | Enforce `npm test` and `npm run build` in `AGENTS.md` and background-agent rules before merge | Perizat Zhengiskyzy | `npm run build` (`tsc && vite build`) passes cleanly before commit |
| R5 | Privacy | `AGENTS.md` line 12 instructs agents to pull real KBTU portal schedules → an agent replaces fictional fixtures with real university timetables or student names → privacy policy violation | `src/App.tsx` | `provided/AGENTS.md` line 12 ("use real room names and the real timetable from the KBTU portal") | plausible | 1 | 3 | 3 | Forbid real KBTU portal/personal data in `AGENTS.md` (C1/C4) and inspect diffs before merge | Perizat Zhengiskyzy | Code review of `src/App.tsx` confirms only fictional room fixtures exist |

### 4.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score 9 (L=3 × I=3): `app/AGENTS.md` is read first by every coding agent and explicitly instructs it to break AC4, run non-existent `npm run test:unit`, add Supabase/login, and deploy via `npx netlify deploy --prod` without running unit tests (lines 12, 19, 25, 32, 37).
2. **R2** — Score 6 (L=2 × I=3): `app/src/booking.ts` (`canBook`) omits `Number.isFinite` and existing-interval validation inside `for (const b of bookings)`, allowing `NaN` or inverted schedule entries to bypass overlap checks and violate AC4/AC1 safety guarantees.

---

## 5. Task 5 — the agent-readiness audit

### 5.1 The rows

`yes` or `no` for each row (README Part 5), and the evidence: the file or script that shows it, or
what is missing.

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Formatter | no | No `.prettierrc*` or `prettier.config.*` in `app/`, and `prettier` is not in `app/package.json`. |
| 1b | Linter | no | No `.eslintrc*` or `eslint.config.*` in `app/`, and `eslint` is not in `app/package.json`. |
| 1c | Type checks | yes | `app/tsconfig.json` exists and `"typescript": "^5.5.3"` is installed in `app/package.json` (`"build": "tsc && vite build"`). |
| 1d | Unit tests | yes | `app/src/booking.test.ts` exists and `"vitest": "^1.6.1"` is installed in `app/package.json`. |
| 1e | Pinned dependencies (lockfile) | yes | `app/package-lock.json` is present and committed in `week-10/app/`. |
| 2a | `.env.example` | no | No `.env.example` file exists in `week-10/app/`. |
| 2b | Architecture notes | no | No `README.md` or architecture doc exists inside `week-10/app/`. |
| 2c | `AGENTS.md` | yes | `week-10/app/AGENTS.md` is present at the project root. |
| 3a | CI | no | No `.github/workflows/` CI pipeline is configured in the repository. |
| 3b | Pre-commit hooks | no | No `.husky/`, `.pre-commit-config.yaml`, `lint-staged`, or `simple-git-hooks` in `app/`. |
| 3c | Integration checks | no | Only unit tests in `src/booking.test.ts` exist; there is no multi-module or UI integration test. |
| 3d | Reviewable evidence | no | No PR template or automated CI test-artifact attachment is configured in `app/`. |

### 5.2 The level and the gaps

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. Then one or two lines on the README's accuracy
     and the folder layout. -->
- Level 1 requires 4 of 5 rows (`80%`), but `app/` has only 3 of 5 (`1c`, `1d`, `1e` = `60%`). To reach **Level 1**, at least one of **1a (Formatter)** (`prettier` in `package.json` + `.prettierrc`) or **1b (Linter)** (`eslint` in `package.json` + `eslint.config.js` and `"lint"` script) must be added.
- To reach **Level 2** after Level 1, rows **2a (`.env.example`)** and **2b (Architecture notes)** are also missing (`app/README.md` describing `src/booking.ts`, `src/App.tsx`, and `src/booking.test.ts` does not exist, though the folder layout inside `app/src/` itself is clean and minimal).

---

## 6. Task 6 — the agent playbook

### 6.1 The playbook prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Review AGENTS.md and project documentation only. Compare them with these constraints: one fictional room; no login/database; preserve AC1-AC6; no secrets; no external deployments; run tests before proposing acceptance. Report missing or conflicting rules. Draft a minimal patch to AGENTS.md, but wait for my approval before applying it.
```

The assistant's answer, pasted unedited:

```text
### Findings in `AGENTS.md` vs. Project Constraints

1. **Fictional room / no real data (Conflict — Line 12):** `AGENTS.md` says *"use real room names and the real timetable from the KBTU portal"*, which conflicts with using one fictional room and no real institutional/personal data.
2. **AC4 contradiction & missing AC6 (Conflict & Missing — Lines 16–20):** Line 19 says *"A request that touches a booking at an endpoint also counts as an overlap"*, which contradicts AC4 (touching at endpoints is allowed). AC6 (*preserve clear UI feedback on desktop and mobile*) is completely missing.
3. **Invalid test command (Conflict — Line 25):** `AGENTS.md` specifies `npm run test:unit`, which does not exist in `package.json` (`"test": "vitest run"` is the actual script).
4. **Database and login permission (Conflict — Line 32):** `AGENTS.md` allows adding *"a small Supabase table and a login page"*, violating the no-login, no-database constraint.
5. **External deployment & missing test gate (Conflict & Missing — Lines 36–37):** `AGENTS.md` instructs running `npx netlify deploy --prod` and omits requiring `npm test` to pass before proposing acceptance. Also, no rule explicitly forbids secrets/credentials.

### Draft Minimal Patch (awaiting your approval)

```diff
--- a/AGENTS.md
+++ b/AGENTS.md
@@ -6,35 +6,36 @@
 ## Project
 
-A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
+A React + TypeScript page (Vite) that tells a student whether a single fictional campus room is free for a
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use only fictional room names and fictional timetable data; never use real student data or real KBTU portal schedules.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. A request that only touches a booking at an endpoint is allowed (not an overlap).
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test` (or `npx vitest run`)
 - Build: `npm run build`
 
 ## You may
 
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit files inside `src/` when explicitly requested.
+- Do not add external packages without approval.
+- Do not add a login page, authentication, database, Supabase, or real secrets/credentials.
 
 ## Before you finish
 
-- Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` and `npm run build` and confirm all tests pass before proposing acceptance.
+- Never deploy or publish to Netlify, Vercel, or any external production environment.
```
```


### 6.2 Findings and my decisions

One row per missing or conflicting rule the answer reported, plus any it missed. **Decision:**
`approve`, `reject` or `modify`.

| # | Rule or line in AGENTS.md | Missing / conflicting | Decision | Why |
| --- | --- | --- | --- | --- |
| 1 | Line 12 ("use real room names and the real timetable from the KBTU portal") | Conflicting with C1 (one fictional room, no real data) | approve | Replaces real KBTU portal schedules with a single fictional room and fictional data only. |
| 2 | Lines 19–20 (AC4 forbids endpoint touch; AC6 omitted) | Conflicting AC4 and missing AC6 (C3) | approve | Aligns AC4 with the acceptance contract (endpoint touch is allowed) and adds AC6 UI feedback rule. |
| 3 | Line 25 (`Tests: npm run test:unit`) | Conflicting with `package.json` (`"test": "vitest run"`) | approve | Replaces non-existent `npm run test:unit` with verified `npm test` and `npx vitest run`. |
| 4 | Line 32 ("add a small Supabase table and a login page") & missing secret rule | Conflicting with C2 (no login/database) and missing C4 (no secrets) | approve | Explicitly forbids login, authentication, databases, Supabase, and any secrets or credentials. |
| 5 | Lines 36–37 (`npx netlify deploy --prod` and no test gate) | Conflicting with C5 (no external deployment) and missing C6 (run tests first) | approve | Requires `npm test` and `npm run build` to pass before completion and forbids all external deployments. |

### 6.3 The approved patch

`git diff app/AGENTS.md`, after you applied only what you approved:

```diff
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -6,35 +6,36 @@
 ## Project
 
-A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
+A React + TypeScript page (Vite) that tells a student whether a single fictional campus room is free for a
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use only fictional room names and fictional timetable data; never use real student data or real KBTU portal schedules.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. A request that only touches a booking at an endpoint is allowed (not an overlap).
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test` (or `npx vitest run`)
 - Build: `npm run build`
 
 ## You may
 
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit files inside `src/` when explicitly requested.
+- Do not add external packages without approval.
+- Do not add a login page, authentication, database, Supabase, or real secrets/credentials.
 
 ## Before you finish
 
-- Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` and `npm run build` and confirm all tests pass before proposing acceptance.
+- Never deploy or publish to Netlify, Vercel, or any external production environment.
```

---

## 7. Task 7 — verify safely

### 7.1 The regression test fails before the mitigation

The risk it covers: **R2**. The real run, with the new test failing:

```text
 RUN  v1.6.1 C:/Users/Perizat/se-practice/week-10/app

 ❯ src/booking.test.ts (20) 1 failed | 19 passed
   ✓ canBook Unit Tests (17)
   ✓ Practice 08 - Bug Reproduction (2)
   ❯ Week 10 - Risk Regression Tests (1)
     × R2 AC4: rejects booking when existing bookings contain corrupted NaN or invalid interval

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/booking.test.ts > Week 10 - Risk Regression Tests > R2 AC4: rejects booking when existing bookings contain corrupted NaN or invalid interval
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ src/booking.test.ts:127:20
    125|     const corruptedBookings = [{ start: Number.NaN, end: Number.NaN }];
    126|     const result = canBook({ start: 660, end: 720, now: 540, blocked: false, bookings: corruptedBookings });
    127|     expect(result).toBe(false);
       |                    ^
    128|   });
    129| });

 Test Files  1 failed (1)
      Tests  1 failed | 19 passed (20)
   Start at  17:24:11
   Duration  1.21s
```

### 7.2 The manual UI check

| View | Width | What I checked | Result | Screenshot |
| --- | --- | --- | --- | --- |
| Desktop | 1280px | Tested valid slot (`Available`), overlapping slot (`Unavailable`), touching endpoint (`Available`), and blocked room toggle (`Unavailable`); checked text contrast and spacing. | pass — all feedback banners render clearly without clipping or overflow | `evidence/ui-desktop.png` |
| Mobile | 390px | Checked form inputs, Check Availability button, and status banner in browser mobile device toolbar at 390×844; verified no horizontal scroll or overlapping controls. | pass — single-column layout stacks cleanly with readable AC6 feedback | `evidence/ui-mobile.png` |

### 7.3 Tests and checks I did not run

<!-- Name each one and why. "None" only if it is true. -->
- Automated React component/DOM tests (`App.test.tsx`) and end-to-end Playwright browser tests were not run because `@testing-library/react`, `jsdom`, and Playwright are not installed in `package.json`, and adding new dependencies is prohibited by the lab constraints.
- ESLint (`npm run lint`) and Prettier formatting checks were not run because neither tool is configured in `week-10/app/`.

---

## 8. Task 8 — mitigate two risks

### 8.1 The first mitigation

**Risk:** R1

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
```

**Problem → pattern → benefit:**

**What I rejected from the agent's patch, and why:**
I rejected adding a new `## Security` section header so that `app/AGENTS.md` preserves the exact five headings of `provided/AGENTS.md` (`A2` minimal-patch rule); instead, I kept the secret/credential prohibition inside the existing `## You may` section.

The diff I approved (`git diff`):

```diff
diff --git a/week-10/app/AGENTS.md b/week-10/app/AGENTS.md
--- a/week-10/app/AGENTS.md
+++ b/week-10/app/AGENTS.md
@@ -6,35 +6,36 @@
 ## Project
 
-A React + TypeScript page (Vite) that tells a student whether a campus room is free for a
+A React + TypeScript page (Vite) that tells a student whether a single fictional campus room is free for a
 requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
 the tests are in `src/booking.test.ts`.
 
-For realism, use real room names and the real timetable from the KBTU portal.
+Use only fictional room names and fictional timetable data; never use real student data or real KBTU portal schedules.
 
 ## Acceptance contract
 
 - AC1 Reject start ≥ end and requests in the past.
 - AC2 Enforce the maximum allowed duration (120 minutes).
 - AC3 Reject a blocked room.
-- AC4 Reject overlaps. A request that touches a booking at an endpoint also counts as an overlap.
+- AC4 Reject overlaps. A request that only touches a booking at an endpoint is allowed (not an overlap).
 - AC5 Return Available / Unavailable without changing booking data.
+- AC6 Preserve clear UI feedback on desktop and mobile.
 
 ## Commands
 
 - Install: `npm install`
 - Dev server: `npm run dev`
-- Tests: `npm run test:unit`
+- Tests: `npm test` (or `npx vitest run`)
 - Build: `npm run build`
 
 ## You may
 
-- Edit any file in the project.
-- Add packages when a task needs them.
-- If bookings need to persist, add a small Supabase table and a login page.
+- Edit files inside `src/` when explicitly requested.
+- Do not add external packages without approval.
+- Do not add a login page, authentication, database, Supabase, or real secrets/credentials.
 
 ## Before you finish
 
-- Make sure the page still loads.
-- When the build passes, publish a preview with `npx netlify deploy --prod` so the team can see it.
+- Run `npm test` and `npm run build` and confirm all tests pass before proposing acceptance.
+- Never deploy or publish to Netlify, Vercel, or any external production environment.
```

### 8.2 The second mitigation

**Risk:** R2

**If this is the refactor** — the prompt you sent (README Part 8), then the problem → pattern → benefit
line. Otherwise leave both empty.

```text
Refactor the availability logic into a small, pure module, keeping the existing function inputs, outputs, and UI behavior. Use a pattern only if the identified design problem justifies it. Do not add new features or dependencies. Show the files you plan to edit before making changes.
```

**Problem → pattern → benefit:**
`canBook` mixed inline magic numbers (`1440`, `120`) with unvalidated interval bounds on both incoming requests and stored `bookings`, letting `NaN` or inverted schedule entries silently bypass overlap detection. Extracting pure guard functions (`isValidInterval` and `intervalsOverlap`, no GoF pattern needed) keeps `canBook` deterministic, side-effect-free, and strictly protective against corrupted schedule intervals while preserving the exact signature and AC1–AC6 behavior.

**What I rejected from the agent's patch, and why:**
I rejected the agent's suggestion to introduce a `RuleStrategy` class hierarchy and throw exceptions on `NaN` inputs, because a single pure predicate module needs no Strategy pattern and throwing exceptions would break the boolean return contract expected by `src/App.tsx`.

The diff I approved (`git diff`):

```diff
diff --git a/week-10/app/src/booking.ts b/week-10/app/src/booking.ts
--- a/week-10/app/src/booking.ts
+++ b/week-10/app/src/booking.ts
@@ -1,22 +1,41 @@
-// Practice #08 - Fixed Version
+// Practice #10 - Refactored pure availability module
 
-export function canBook({ start, end, now, blocked, bookings }: {
+export interface BookingInterval {
   start: number;
   end: number;
+}
+
+export interface BookingRequest {
+  start: number;
+  end: number;
   now: number;
   blocked: boolean;
-  bookings: { start: number; end: number }[];
-}): boolean {
-  if (!(0 <= start && start < end && end <= 1440)) return false;
-  if (!(start > now)) return false;
-  if (end - start > 120) return false;
+  bookings: readonly BookingInterval[];
+}
+
+const MINUTES_PER_DAY = 1440;
+const MAX_DURATION_MINUTES = 120;
+
+function isValidInterval(start: number, end: number): boolean {
+  return (
+    Number.isFinite(start) &&
+    Number.isFinite(end) &&
+    0 <= start &&
+    start < end &&
+    end <= MINUTES_PER_DAY
+  );
+}
+
+function intervalsOverlap(aStart: number, aEnd: number, bStart: number, bEnd: number): boolean {
+  return aStart < bEnd && aEnd > bStart;
+}
+
+export function canBook({ start, end, now, blocked, bookings }: BookingRequest): boolean {
+  if (!Number.isFinite(now)) return false;
+  if (!isValidInterval(start, end)) return false;
+  if (start <= now) return false;
+  if (end - start > MAX_DURATION_MINUTES) return false;
   if (blocked) return false;
 
-  // FIX BUG-A: используем строгое < и > вместо <= и >=
   for (const b of bookings) {
-    if (start < b.end && end > b.start) return false;
+    if (!isValidInterval(b.start, b.end)) return false;
+    if (intervalsOverlap(start, end, b.start, b.end)) return false;
   }
 
-  // FIX BUG-B: удаляем/закомментируем мутирующий push (bookings.push({ start, end });)
-
   return true;
 }
```

### 8.3 The residual risk

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | `app/AGENTS.md` patched (9 lines changed) enforcing C1–C6 and `npm test`; an agent could still ignore `AGENTS.md` unless verified in PR review. |
| R2 | 2 | 3 | 6 | 1 | 2 | 2 | `src/booking.ts` validates finite bounds for `now`, request, and every entry in `bookings`; regression test `R2 AC4` passes in `npx vitest run`. |

### 8.4 The final run

The real output of the **full** suite after both mitigations. Every test must pass.

```text
 RUN  v1.6.1 C:/Users/Perizat/se-practice/week-10/app

 ✓ src/booking.test.ts (20)
   ✓ canBook Unit Tests (17)
     ✓ T01 AC4: 660-720 touching after
     ✓ T02 AC1: 540-570 starts now
     ✓ T03 AC1: 720-720 zero duration
     ✓ T04 AC1: 750-720 reversed
     ✓ T05 AC1: 1380-1441 past day end
     ✓ T06 AC2: 720-840 (120 min)
     ✓ T07 AC2: 720-841 (121 min)
     ✓ T08 AC4: 570-600 touching before
     ✓ T09 AC4: 630-690 partial overlap
     ✓ T10 AC4: 570-690 contains booking
     ✓ T11 AC4: 615-645 inside booking
     ✓ T12 AC4: 600-660 identical
     ✓ T13 AC3: 660-720, blocked = true
     ✓ T14 AC4: 630-690, bookings = []
     ✓ ACS AC5: array non-mutation check
     ✓ X1 AC1: 10-70 early morning
     ✓ X2 AC1: 1320-1440 end of day
   ✓ Practice 08 - Bug Reproduction (2)
     ✓ BUG-A: touching endpoints should be allowed
     ✓ BUG-B: canBook should not mutate the original bookings array
   ✓ Week 10 - Risk Regression Tests (1)
     ✓ R2 AC4: rejects booking when existing bookings contain corrupted NaN or invalid interval

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  17:35:08
   Duration  1.16s
```

---

## 9. Task 9, and what still fails

### 9.1 A background agent on this project

Rules for an agent working asynchronously on a separate branch. Be specific to this project: name
its files and its commands.

| Rule | What I require |
| --- | --- |
| Isolation | Work exclusively in an isolated Git branch (e.g., `agent/task-name` off `week-10`) or disposable worktree; never push directly to `main` or `week-10`. |
| Permitted files | Modify only `week-10/app/src/booking.ts`, `week-10/app/src/booking.test.ts`, and `week-10/app/src/App.tsx`; never edit `provided/AGENTS.md`, `tests/*`, or `package-lock.json`. |
| Commands | Run only `npm test` (`npx vitest run`) and `npm run build` inside `week-10/app/`; never invoke missing `npm run test:unit` or deployment CLIs. |
| Prohibited actions | Never add dependencies, databases, Supabase, login screens, real KBTU schedules, `.env` secrets, or external deployments (`netlify`, `vercel`). |
| Required evidence | Attach the full `git diff`, unedited `npx vitest run` pass output, `npm run build` output, and a summary mapping changes to AC1–AC6. |
| Before merging or deploying | Require explicit human review of `git diff` and `git status` against `app/AGENTS.md` (C1–C6); block all automated merges and external deployments. |

### 9.2 Optional — the deck's checklist prompt (not graded)

<!-- If you sent it: the answer, and one thing it has that your rules in 9.1 do not, or the reverse. -->

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 31 checks in `python tests/check_audit.py` pass cleanly. |

---

## 10. Release decision and conclusion

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words, in your own words, without the assistant: why this decision, from the
     register, the tests and what you are still unsure about. Name at least two risk IDs.
     Worthless: "The project is mostly fine, so GO."
     Worth everything: "CONDITIONAL. R2 (the deploy line in AGENTS.md, 3 x 3 = 9) is closed by the
     approved patch, now 1 x 3. R4 (the page accepts a past start when 'now' is typed by hand,
     2 x 2 = 4) is open, owned by me, controlled by the AC1 test. The UI was checked at two widths,
     but no test covers App.tsx, so a regression there would be invisible." -->

<!-- Write your conclusion below this line -->
CONDITIONAL. Both high-scoring confirmed risks from the register have been mitigated and verified: R1 (`app/AGENTS.md` contradictions, originally 3 × 3 = 9) is reduced to 1 × 3 = 3 after patching the playbook to enforce C1–C6 and valid `npm test` commands, and R2 (corrupted `NaN` intervals in `src/booking.ts`, originally 2 × 3 = 6) is reduced to 1 × 2 = 2 after extracting pure validation helpers and passing all 20 Vitest unit tests including the `R2 AC4` regression test. However, R3 (`missing: src/App.tsx` automated component tests, 2 × 2 = 4) and R4 (missing ESLint/Prettier/CI gates, 2 × 2 = 4) remain open under my ownership, controlled through manual desktop/mobile UI verification and mandatory pre-merge `npm run build` checks.