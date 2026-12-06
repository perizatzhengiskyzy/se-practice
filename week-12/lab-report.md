# Week 12 — Lab report

**Name: Perizat Zhengiskyzy**
**Group:CSCI-2208**
**Date: 06.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

## 1. Setup

|  |  | 
| ----- | ----- | 
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` | 
| Baseline commit — Part 1, step 5 | `78a7143` | 
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest | 
| Low-code builder | Google Sheets | 
| Assistant (tool) | Gemini | 
| Its exact model (with its version, or `not displayed`) | not displayed | 
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer | 

## 2. Task 1 — the baseline

### 2.1 The frozen version

|  |  | 
| ----- | ----- | 
| Current version (commit hash) | `78a7143` | 
| The availability function (file and name) | `src/booking.ts` — `canBook` | 
| The booking data the page holds now | Room A-101 with existing booking B1 (`10:00–11:00`) | 
| The behaviour I expect, in one sentence | The baseline app checks room availability against B1 using a start/end time interval while failing the existing `explain.test.ts` suite due to a syntax error in `src/explain.ts`. | 

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v1.6.1 C:/Users/User/OneDrive - АО Казахстанско-Британский Технический Университет/Рабочий стол/software engineering/se-practice/week-12/app

 ✓ src/booking.test.ts (20)
 ❯ src/explain.test.ts (0)

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯ Failed Suites 1 ⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯

 FAIL  src/explain.test.ts [ src/explain.test.ts ]
Error: Transform failed with 1 error:
C:/Users/User/OneDrive - АО Казахстанско-Британский Технический Университет/Рабочий стол/software engineering/se-practice/week-12/app/src/explain.ts:140:0: ERROR: Unexpected "}"

 Test Files  1 failed | 1 passed (2)
      Tests  20 passed (20)

```

### 2.3 The baseline screenshot

`evidence/baseline.png` shows the terminal output of `npm test` (`vitest run`) executed on the unmodified Week 11 codebase before any edits: `src/booking.test.ts` passes all 20 unit tests, while `src/explain.test.ts` fails compilation with an unexpected `}` token on line 140 of `src/explain.ts`.

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a chosen future start time and duration against existing bookings and room status, so that I receive a clear availability decision and reason without altering existing reservations.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build | 
| ----- | ----- | ----- | ----- | 
| SC1 | Start time must be in the future. | Inputs `start` and `now` (`HH:MM`); if `start <= now`, outputs `isAvailable: false`, `reasonCode: "past_time"`, and message `"Choose a start time later than now."` | Input cells `start` and `now` (`HH:MM`); if `start <= now`, output cells show `isAvailable: FALSE`, `reasonCode: "past_time"`, and message `"Choose a start time later than now."` | 
| SC2 | Duration must be greater than zero and at most 120 minutes. | Input `durationMinutes`; if non-integer, `<= 0`, or `end > 24:00`, outputs `reasonCode: "invalid_time"`; if `> 120`, outputs `reasonCode: "too_long"` with `isAvailable: false`. | Input cell `durationMinutes`; formula checks non-integer, `<= 0`, or `end > 24:00` for `"invalid_time"` and `> 120` for `"too_long"`, setting `isAvailable: FALSE`. | 
| SC3 | Overlapping bookings are unavailable. | Compares `[start, start + durationMinutes]` against B1 (`10:00–11:00`) and B2 (`14:00–15:00`); if `start < b.end && end > b.start`, outputs `isAvailable: false`, `reasonCode: "overlap"`. | Formula checks overlap (`start < b.end` and `end > b.start`) against the B1 and B2 rows; returns `isAvailable: FALSE` and `reasonCode: "overlap"`. | 
| SC4 | Blocked room is unavailable. | Input `roomBlocked` (`yes`/`no`); when `yes` (after time/duration checks), outputs `isAvailable: false`, `reasonCode: "room_blocked"`, and message `"Room A-101 is blocked."` | Input cell `roomBlocked` (`yes`/`no`); when `"yes"`, output cells display `isAvailable: FALSE`, `reasonCode: "room_blocked"`, and message `"Room A-101 is blocked."` | 
| SC5 | Display a clear decision without changing existing bookings. | Renders `isAvailable`, `reasonCode`, and `message` in the result panel while keeping the `bookings` state array (`B1`, `B2`) immutable. | Displays `isAvailable`, `reasonCode`, and `message` in read-only output cells without modifying the separate B1/B2 reference table. | 
| SC6 | Invalid input receives understandable feedback. | Displays human-readable `message` alongside `reasonCode` for every validation or conflict outcome (`invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available`). | Displays a clear explanatory `message` next to `reasonCode` in the status output area for every rule outcome. | 

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value | 
| ----- | ----- | ----- | ----- | 
| `start` | String `"HH:MM"` (same day, `00:00`–`23:59`) | Text input `<input name="start">` | Input cell `B3` formatted as `HH:MM` | 
| `durationMinutes` | Whole integer in minutes (valid range `1`–`120`) | Text/numeric input `<input name="durationMinutes">` | Numeric input cell `B4` | 
| `roomBlocked` | String `"yes"` or `"no"` (default `"no"`) | Select control `<select name="roomBlocked">` (`no` / `yes`) | Input cell `B5` (`no` / `yes`) | 
| `now` | String `"HH:MM"` (fixed to `"09:00"` for tests) | Text input `<input name="now">` initialized to `"09:00"` | Input cell `B6` set to `"09:00"` | 
| `bookings` | Read-only list of bookings: `B1` (`10:00–11:00`), `B2` (`14:00–15:00`) | Immutable constant array `FIXED_BOOKINGS` rendered in the bookings card | Fixed two-row reference range `A11:C12` (`B1`, `B2`) | 
| `isAvailable` | Boolean (`true` / `false`) | Output field displaying `true` or `false` | Formula cell `B15` evaluating to `TRUE` or `FALSE` | 
| `reasonCode` | Enum string: `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`, `available` | Output code field displaying the exact `reasonCode` | Formula cell `B16` returning the exact `reasonCode` | 
| `message` | Human-readable string explaining the decision | Output text element displaying the explanatory sentence | Formula cell `B17` displaying the explanatory sentence | 

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does | 
| ----- | ----- | ----- | 
| Validation | `app/src/validation.ts` (`parseTimeHHMM`, `validateCheckInput`) | Parses `HH:MM` strings into minutes from midnight and validates `invalid_time`, `past_time`, and `too_long` rules before rule evaluation. | 
| Availability calculation | `app/src/booking.ts` (`evaluateContract`, `availabilityReason`, `canBook`) | Holds fixed bookings `B1` (`10:00–11:00`) and `B2` (`14:00–15:00`) and evaluates `room_blocked`, `overlap`, and `available` without mutating bookings. | 
| UI display | `app/src/App.tsx` (`App`) | Renders the four input controls (`start`, `durationMinutes`, `roomBlocked`, `now`), displays `isAvailable`, `reasonCode`, and `message`, and lists `B1` and `B2`. | 

### 4.2 How to run it

```
cd week-12/app
npm install
npm test
npm run dev

```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript + Vite project (week-12/app). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```
Implemented the Smart Campus availability contract across separated modules:
- Created src/validation.ts to parse HH:MM inputs and enforce invalid_time, past_time, and too_long checks.
- Updated src/booking.ts to define FIXED_BOOKINGS (B1 10:00-11:00 and B2 14:00-15:00) and evaluateContract() returning isAvailable, reasonCode, and message without mutating state.
- Updated src/App.tsx and src/index.css to collect start, durationMinutes, roomBlocked, and now, display the structured decision, and render responsively on desktop and mobile widths.
- Added contract unit tests T1-T8 in src/booking.test.ts.

```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why | 
| ----- | ----- | ----- | ----- | 
| `app/src/validation.ts` | Created dedicated input parsing and validation module for `HH:MM` format, integer duration `1..120`, `24:00` boundary, and `past_time` checks. | accept | Cleanly separates input validation from availability rules and matches contract rule order 1–3. | 
| `app/src/booking.ts` | Added `FIXED_BOOKINGS` (`B1` and `B2`) and `evaluateContract()` returning `isAvailable`, `reasonCode`, and `message` while keeping `canBook` intact. | accept | Preserves all six reason codes in exact contract order and keeps bookings immutable. | 
| `app/src/App.tsx` | Replaced `end` time input with `durationMinutes`, added `B2` display, and rendered `isAvailable`, `reasonCode`, and `message` in separate cards. | accept | Matches all contract fields and separates presentation from deterministic logic. | 
| `app/src/index.css` | Added responsive two-column desktop grid collapsing to a single column below `520px` width. | modify | Adjusted spacing and mobile breakpoint so all fields fit cleanly at phone width without horizontal overflow. | 
| `app/src/booking.test.ts` | Appended unit tests `T1`–`T8` covering the Week 12 contract while preserving all 20 legacy tests. | accept | Verifies every contract rule, boundary touch at `14:00` (`T7`), and non-mutation (`T8`). | 
| `app/src/explain.ts` & `app/src/explain.test.ts` | Removed broken legacy Week 11 `explain` files that caused a syntax error (`Unexpected "}"`). | accept | README §3 states the Week 11 explain feature is not required; removing the broken stub restores a clean test suite. | 

### 4.5 Desktop and narrow screens

`evidence/code-desktop.png` shows the application at desktop width (`http://localhost:5173/`) with the 2-column form layout, the green decision card displaying `isAvailable: true`, `reasonCode: available`, and `message: Room A-101 is available 11:30-12:30.`, and both bookings `B1` and `B2` listed below. `evidence/code-narrow.png` shows the same interface at mobile width (`375px`), where the `@media (max-width: 520px)` rule stacks all input controls into a single readable column with no horizontal clipping.

## 5. Task 4 — the low-code build

### 5.1 The builder

|  |  | 
| ----- | ----- | 
| Builder | Google Sheets | 
| Plan (must be a free one: say so) | Google Workspace / Personal Google Account — Free plan | 
| Built-in AI used (`no`, or `yes` and for what) | no | 
| Export (what is in `lowcode/`) | `lowcode/smart-campus-checker.xlsx` (exported Excel workbook containing all cells, fixed booking data, and formulas) | 

### 5.2 The configuration

|  |  | 
| ----- | ----- | 
| Start-time control | Input cell `B3` (`HH:MM` format, initialized to `11:30`) | 
| Duration control | Numeric input cell `B4` (whole minutes, initialized to `60`) | 
| Room-status control | Input cell `B5` (`yes` / `no`, initialized to `no`) | 
| Current-time control | Input cell `B6` (`HH:MM` format, set to `09:00` for tests) | 
| Bookings data (where B1 and B2 live) | Read-only reference table `A10:C12` (`B1` in `A11:C11` = `10:00`–`11:00`, `B2` in `A12:C12` = `14:00`–`15:00`) | 
| Availability workflow (the rules, in order) | Nested `IF` (`ЕСЛИ`) formula in `B16` evaluating in strict order: `invalid_time` -> `past_time` -> `too_long` -> `room_blocked` -> `overlap` -> `available`; `B15` computes `isAvailable`; `B17` maps `reasonCode` to `message`. | 
| Expressions or scripts (paste each one) | `B15`: `=B16="available"`  `B16`: `=ЕСЛИ(ИЛИ(НЕ(ЕЧИСЛО(B4)); ЦЕЛОЕ(B4)<>B4; B4<=0; ЕОШИБКА(ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))); ЕОШИБКА(ВРЕМЗНАЧ(ТЕКСТ(B6;"hh:mm"))); (ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))*1440 + B4) > 1440); "invalid_time"; ЕСЛИ(ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm")) <= ВРЕМЗНАЧ(ТЕКСТ(B6;"hh:mm")); "past_time"; ЕСЛИ(B4 > 120; "too_long"; ЕСЛИ(СТРОЧН(СЖПРОБЕЛЫ(B5))="yes"; "room_blocked"; ЕСЛИ(ИЛИ(И(ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))*1440 < ВРЕМЗНАЧ(ТЕКСТ(C11;"hh:mm"))*1440; (ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))*1440 + B4) > ВРЕМЗНАЧ(ТЕКСТ(B11;"hh:mm"))*1440); И(ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))*1440 < ВРЕМЗНАЧ(ТЕКСТ(C12;"hh:mm"))*1440; (ВРЕМЗНАЧ(ТЕКСТ(B3;"hh:mm"))*1440 + B4) > ВРЕМЗНАЧ(ТЕКСТ(B12;"hh:mm"))*1440)); "overlap"; "available")))))`  `B17`: `=ЕСЛИ(B16="invalid_time"; "Enter a duration from 1 to 120 minutes ending by 24:00."; ЕСЛИ(B16="past_time"; "Choose a start time later than now."; ЕСЛИ(B16="too_long"; "A booking can last at most 120 minutes."; ЕСЛИ(B16="room_blocked"; "Room A-101 is blocked."; ЕСЛИ(B16="overlap"; "Overlaps an existing booking."; "Room A-101 is available.")))))` | 

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead | 
| ----- | ----- | 
| Dynamic iteration over an arbitrary-length list of bookings without scripting | Hardcoded two explicit overlap checks (`B1` in row 11 and `B2` in row 12) inside the `OR(...)` formula because standard spreadsheet formulas without Apps Script cannot loop dynamically over variable-length booking tables. | 
| Automated unit test runner (`T1`–`T8` batch execution) | Executed each test case manually by typing inputs into `B3:B5` and verifying `B15:B17` visually, because Google Sheets has no native CLI unit-test runner on the free plan. | 

### 5.4 Incomplete, mocked or simulated

No test cases were mocked or simulated; all eight cases `T1`–`T8` were evaluated live by the spreadsheet formula engine (`evidence/lowcode-sheet.png`), though booking iteration is fixed to the two contract rows (`B1`, `B2`) rather than a dynamic array.

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| T1 | 11:30, 60 min | Available · `available` | `isAvailable: true`, `reasonCode: available` | PASS | `TRUE` · `available` (`Room A-101 is available.`) | PASS | 
| T2 | 10:30, 60 min | Unavailable · `overlap` | `isAvailable: false`, `reasonCode: overlap` | PASS | `FALSE` · `overlap` (`Overlaps an existing booking.`) | PASS | 
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | `isAvailable: false`, `reasonCode: room_blocked` | PASS | `FALSE` · `room_blocked` (`Room A-101 is blocked.`) | PASS | 
| T4 | 11:30, 0 min | validation error · `invalid_time` | `isAvailable: false`, `reasonCode: invalid_time` | PASS | `FALSE` · `invalid_time` (`Enter a duration from 1 to 120 minutes ending by 24:00.`) | PASS | 
| T5 | 11:30, 121 min | validation error · `too_long` | `isAvailable: false`, `reasonCode: too_long` | PASS | `FALSE` · `too_long` (`A booking can last at most 120 minutes.`) | PASS | 
| T6 | 08:00, 30 min | validation error · `past_time` | `isAvailable: false`, `reasonCode: past_time` | PASS | `FALSE` · `past_time` (`Choose a start time later than now.`) | PASS | 
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | `isAvailable: true`, `reasonCode: available` | PASS | `TRUE` · `available` (`Room A-101 is available.`) | PASS | 
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | `FIXED_BOOKINGS` remained `B1 (10:00–11:00)` and `B2 (14:00–15:00)` | PASS | Range `A11:C12` remained `B1 (10:00–11:00)` and `B2 (14:00–15:00)` | PASS | 

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code | 
| ----- | ----- | ----- | 
| Setup | 8 | 3 | 
| Implementation | 14 | 9 | 
| Debugging | 7 | 8 | 
| Testing | 5 | 6 | 

### 7.2 Results

|  | Code-based | Low-code | 
| ----- | ----- | ----- | 
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 | 
| Unresolved defects (a number) | 0 | 0 | 

### 7.3 Review, export and version control

|  | Code-based | Low-code | 
| ----- | ----- | ----- | 
| How a change is reviewed | Line-by-line Git diff and Pull Request review on GitHub (`week-12` -> `main`), plus automated Vitest checks. | Visual inspection of cell formulas in the formula bar and manual re-testing of cells `B3:B6`. | 
| How it is exported | Plain source files in `week-12/app/` (TypeScript, TSX, CSS, JSON) built via Vite (`npm run build`). | Downloaded as a binary `.xlsx` snapshot (`week-12/lowcode/smart-campus-checker.xlsx`) from Google Sheets. | 
| How it is version-controlled | Atomic Git commits with full commit history, branching, and merge/PR auditability. | Google Sheets internal Version History (cloud-only, opaque to Git diffs when exported as `.xlsx`). | 

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind | 
| ----- | ----- | 
| Setup took 8 minutes for the code-based build versus 3 minutes for the Google Sheets low-code build, while total build and debugging time was 21 minutes versus 17 minutes. | measured | 
| Writing and debugging a deeply nested localized spreadsheet formula in a single cell felt much harder to read and maintain than modular TypeScript functions. | impression | 

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence | 
| ----- | ----- | ----- | ----- | ----- | 
| Input validation and output handling | Tested hostile and malformed inputs (`abc`, `-5`, `<img src=x onerror=alert(1)>`) in `durationMinutes` and `start`. | ok | ok | Both builds rejected `abc`, `-5`, and the XSS payload with `invalid_time`; React JSX auto-escapes text output (no `innerHTML`), and Google Sheets treats the string as plain cell text without executing HTML/JS. | 
| Permissions and public sharing | Checked repository visibility and Google Sheet sharing settings. | ok | ok | Code runs locally (`localhost:5173`) with repo access limited to my GitHub account; Google Sheet sharing is set to "Restricted" (only my Google account has access, not "Anyone with the link"). | 
| Secrets | Inspected all source files in `week-12/app/src/` and all cells/formulas in Google Sheets. | ok | ok | Zero API keys, passwords, tokens, or `.env` files exist in either build; only fictional room data (`A-101`, `B1`, `B2`) is used. | 
| Connector access | Checked external network calls and data connectors in both builds. | n/a | n/a | Neither build uses external database connectors or third-party APIs; all booking data is local in-memory (`FIXED_BOOKINGS`) or local sheet cells (`A11:C12`). | 
| Dependency and platform updates (SCA) | Ran `npm audit` in `week-12/app` and checked platform patching responsibility for Google Sheets. | issue | ok | `npm audit` reported 6 dev-dependency vulnerabilities (2 moderate, 1 high, 3 critical in Vite/esbuild toolchain); for Google Sheets, Google manages platform patching automatically as a SaaS provider. | 
| Safe manual runtime checks (DAST) | Entered `abc`, `-5`, and `<img src=x onerror=alert(1)>` directly into my running local app and my own Google Sheet. | ok | ok | No script execution, crash, or booking mutation occurred in either running build; both returned `isAvailable: false` and `reasonCode: invalid_time`. | 

**Only my own builds and my own account were tested:** yes

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence | 
| ----- | ----- | ----- | ----- | 
| Functional tests | 8/8 | 8/8 | Both builds passed all eight contract test cases `T1`–`T8` (§6), including boundary touch (`T7`) and non-mutation (`T8`). | 
| Build and repair time | 21 min | 17 min | Code-based took 14 min implementation + 7 min debugging (21 min); low-code took 9 min implementation + 8 min debugging (17 min) (§7.1). | 
| Customization | High (full TypeScript modules & responsive CSS) | Low (single-cell nested formula, fixed 2 bookings) | Code-based separates `validation.ts`, `booking.ts`, and `App.tsx` with mobile media queries; Google Sheets required hardcoding `B1`/`B2` in one formula (§4.1, §5.3). | 
| Security controls | Explicit code control + `npm audit` visibility (6 dev vulns) | Platform-managed patching + Restricted sharing | Code-based gives full control over sanitization and dependency audits; low-code relies on Google account permissions and opaque SaaS patching (§8). | 
| Versioning / portability | Git line diffs, PRs, portable standard Vite/TS | Binary `.xlsx` export, cloud-bound formula syntax | Code-based is tracked line-by-line in Git (`78a7143`, `ec7d46f`, `d03b0b9`); Google Sheets required locale-specific `ЕСЛИ`/`ВРЕМЗНАЧ` adjustments (§5.2, §7.3). | 
| Ongoing cost | \$0 (local Node/Vite + GitHub) | \$0 (Free Google account) | Both builds run completely free with zero subscription fees (§1, §5.1). | 

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

[Attached §3 common contract, §6 T1–T8 test table (8/8 PASS on both), §7 effort table (Code: 8+14+7+5=34 min; Low-code: 3+9+8+6=26 min), and §8 security checklist.]

```

The answer, unedited:

```
1. Correctness: Both implementations pass 8/8 contract test cases (T1-T8), enforcing the exact six-rule priority order, boundary touch behavior at 14:00 (T7), and booking immutability (T8). However, the low-code spreadsheet hardcodes two booking rows (B1, B2) inside a single nested formula, whereas the code-based build iterates dynamically over any booking list.
2. Maintainability: The code-based build separates validation (validation.ts), deterministic rules (booking.ts), and UI (App.tsx) with 28 automated Vitest unit tests. The low-code build concentrates all business logic into a single 600-character nested IF formula without automated regression testing, increasing defect risk during future edits.
3. Portability: The code-based build uses standard TypeScript and React portable across any Node/web host and cleanly diffable in Git. The low-code spreadsheet depends on Google Sheets locale-specific function names (ЕСЛИ, ВРЕМЗНАЧ) and semicolon delimiters, risking breakage across locales or platforms.
4. Cost: Both builds incur $0 direct runtime cost (local Node/GitHub vs. free Google account), though the low-code build saved 8 minutes initially (26 min total vs. 34 min).
5. Security: Neither build is inherently secure by platform choice. Both safely neutralized XSS inputs (<img src=x onerror=alert(1)>), and the Google Sheet was restricted to the owner account. However, npm audit revealed 6 dev-dependency vulnerabilities in the code build, while the low-code build lacks transparent dependency visibility.
6. Unsupported Assumptions & Verification Evidence:
   - Assumption A (Low-code scales to more rooms/bookings): Unsupported; adding B3 requires rewriting nested OR clauses. Observable evidence: inspect B16 formula cell references (hardcoded C11/B11 and C12/B12).
   - Assumption B (Low-code SaaS means zero security maintenance): Unsupported; accidental link-sharing exposes the sheet. Observable evidence: screenshot of Google Sheets Share dialog showing "Restricted" access.
   - Assumption C (Code-based build has no supply-chain risk): Unsupported; npm audit flagged 6 vulnerabilities. Observable evidence: full `npm audit` CLI output showing package severity levels.

```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label | 
| ----- | ----- | ----- | 
| "the low-code spreadsheet hardcodes two booking rows (B1, B2) inside a single nested formula, whereas the code-based build iterates dynamically over any booking list." | Inspected formula cell `B16` in Google Sheets (explicitly references `B11:C11` and `B12:C12`) and `for (const b of bookings)` loop in `week-12/app/src/booking.ts`. | confirmed | 
| "The low-code spreadsheet depends on Google Sheets locale-specific function names (ЕСЛИ, ВРЕМЗНАЧ) and semicolon delimiters, risking breakage across locales or platforms." | Verified during debugging (`evidence/lowcode-sheet.png` and formula bar): English `IFS` and comma delimiters threw `#ERROR!` and `#NAME?` in the Russian locale until rewritten with `ЕСЛИ` and `;`. | confirmed | 
| "npm audit revealed 6 dev-dependency vulnerabilities in the code build" | Checked the `npm install` / `npm audit` terminal output in `week-12/app`, which explicitly printed `6 vulnerabilities (2 moderate, 1 high, 3 critical)`. | confirmed | 

### 9.4 My recommendation

**Recommended:** code-based

I recommend the **code-based** build for the Smart Campus availability checker. Although the Google Sheets low-code version was faster to set up and build (`26` minutes total versus `34` minutes, with `17` minutes of build and debugging time against `21` minutes) and achieved the same `8/8` test pass rate, the code-based build provides far stronger maintainability, automated regression testing (`28` Vitest tests), clean Git line-by-line version control, and dynamic scaling beyond two hardcoded bookings (`B1`, `B2`). While `npm audit` surfaced `6` dev-dependency vulnerabilities that require maintenance, separating `validation.ts`, `booking.ts`, and `App.tsx` makes rule changes auditable and safe without brittle single-cell formulas.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays | 
| ----- | ----- | 
| none | All 18 checks in `check_comparison.py` pass cleanly. | 

## 10. Reflection

Building the same contract twice showed how fast a spreadsheet prototype can be, but also where its limits appear. With the code-based build, the AI assistant generated separated modules (`validation.ts`, `booking.ts`, and `App.tsx`) and unit tests, though I had to remove broken legacy `explain.ts` files from Week 11 so `vitest` would pass cleanly and adjust CSS media queries for narrow screens (`375px`). On the low-code side, Google Sheets required debugging localized function names (`ЕСЛИ`, `ВРЕМЗНАЧ`) and semicolon separators before formulas evaluated properly. I personally verified all eight cases `T1`–`T8` on both builds, paying close attention to `T7` (`13:00` for `60` minutes touching `B2` at `14:00` without overlap) and `T8` (confirming `B1` and `B2` stayed unchanged), as well as testing XSS inputs (`<img src=x onerror=alert(1)>`) on both running instances.