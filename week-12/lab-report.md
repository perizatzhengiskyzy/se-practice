# Week 12 — Lab report

**Name: Perizat Zhengiskyzy**
**Group:CSCI-2208**
**Date: 06.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | `week-11` |
| Baseline commit — Part 1, step 5 | `78a7143` |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Google Sheets |
| Assistant (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | not displayed |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `78a7143` |
| The availability function (file and name) | `src/booking.ts` — `canBook` |
| The booking data the page holds now | Room A-101 with existing booking B1 (`10:00–11:00`) |
| The behaviour I expect, in one sentence | The baseline app checks room availability against B1 using a start/end time interval while failing the existing `explain.test.ts` suite due to a syntax error in `src/explain.ts`. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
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


evidence/baseline.png shows the terminal output of npm test (vitest run) executed on the unmodified Week 11 codebase before any edits: src/booking.test.ts passes all 20 unit tests, while src/explain.test.ts fails compilation with an unexpected } token on line 140 of src/explain.ts.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a student, I want to check whether Room A-101 is available for a chosen future start time and duration against existing bookings and room status, so that I receive a clear availability decision and reason without altering existing reservations.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. |Inputs start and now (HH:MM); if start <= now, outputs isAvailable: false, reasonCode: "past_time", and message "Choose a start time later than now." |Input cells start and now (HH:MM); if start <= now, output cells show isAvailable: FALSE, reasonCode: "past_time", and message "Choose a start time later than now. |
| SC2 | Duration must be greater than zero and at most 120 minutes. |Input durationMinutes; if non-integer, <= 0, or end > 24:00, outputs reasonCode: "invalid_time"; if > 120, outputs reasonCode: "too_long" with isAvailable: false. |Input cell durationMinutes; formula checks non-integer, <= 0, or end > 24:00 for "invalid_time" and > 120 for "too_long", setting isAvailable: FALSE. |
| SC3 | Overlapping bookings are unavailable. |Compares [start, start + durationMinutes] against B1 (10:00–11:00) and B2 (14:00–15:00); if start < b.end && end > b.start, outputs isAvailable: false, reasonCode: "overlap". |Formula checks overlap (start < b.end and end > b.start) against the B1 and B2 rows; returns isAvailable: FALSE and reasonCode: "overlap". |
| SC4 | Blocked room is unavailable. |Input roomBlocked (yes/no); when yes (after time/duration checks), outputs isAvailable: false, reasonCode: "room_blocked", and message "Room A-101 is blocked." |Dropdown cell roomBlocked (yes/no); when "yes", output cells display isAvailable: FALSE, reasonCode: "room_blocked", and message "Room A-101 is blocked." |
| SC5 | Display a clear decision without changing existing bookings. |Renders isAvailable, reasonCode, and message in the result panel while keeping the bookings state array (B1, B2) immutable. |Displays isAvailable, reasonCode, and message in read-only output cells without modifying the separate B1/B2 reference table. |
| SC6 | Invalid input receives understandable feedback. |Displays human-readable message alongside reasonCode for every validation or conflict outcome (invalid_time, past_time, too_long, room_blocked, overlap, available). |Displays a clear explanatory message next to reasonCode in the status output area for every rule outcome. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` |String "HH:MM" (same day, 00:00–23:59) |Time/text input <input name="start">|Input cell B3 formatted as HH:MM |
| `durationMinutes` |Whole integer in minutes (valid range 1–120) |Number input <input name="durationMinutes" type="number"> |Numeric input cell B4 |
| `roomBlocked` |String "yes" or "no" (default "no") |Select/checkbox control (yes / no) |Data-validated dropdown cell B5 (yes, no) |
| `now` |String "HH:MM" (fixed to "09:00" for tests) |Time/text input <input name="now"> initialized to "09:00" |Input cell B6 set to "09:00" |
| `bookings` |Read-only list of bookings: B1 (10:00–11:00), B2 (14:00–15:00) |Immutable constant array rendered in the bookings list panel |Fixed two-row reference range A11:C12 (B1, B2) |
| `isAvailable` |Boolean (true / false) |Output badge/text field displaying true or false |Formula cell B15 evaluating to TRUE or FALSE |
| `reasonCode` |Enum string: invalid_time, past_time, too_long, room_blocked, overlap, available |Output code field displaying the exact reasonCode |Formula cell B16 returning the exact reasonCode |
| `message` |Human-readable string explaining the decision |Output text element displaying the explanatory sentence |Formula cell B17 displaying the explanatory sentence |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
