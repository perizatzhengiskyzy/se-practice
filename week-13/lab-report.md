# Week 13 — Lab report

**Name:** Perizat Zhengiskyzy
**Group:** CSCI-2208
**Date:** 2026-12-11

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | `week-12` |
| Baseline commit — Part 1, step 5 | `65af0b1` |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest v1.6.1 |
| Test command | `npm test` |
| My GitHub username | `perizatzhengiskyzy` |
| My reviewer's GitHub username (reviews my PR) | `yrysbekshadi` |
| The classmate whose PR I review (GitHub username) | `yrysbekshadi` |
| AI chat for Parts 7–8 (tool) | Gemini |
| Its exact model (with its version, or `not displayed`) | `not displayed` |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*`, `node_modules/`, `dist/`, `.vite/`, `coverage/`, `*.log` |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:3:node_modules/	week-13/app/node_modules
week-13/app/.gitignore:4:dist/	week-13/app/dist
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> smart-campus-availability@0.0.0 test
> vitest run

 RUN  v1.6.1 C:/Users/User/OneDrive - АО Казахстанско-Британский Технический Университет/Рабочий стол/software engineering/se-practice/week-13/app

 ✓ src/booking.test.ts (28)
   ✓ canBook Unit Tests (17)
   ✓ Practice 08 - Bug Reproduction (2)
   ✓ Week 10 - Risk Regression Tests (1)
   ✓ Week 12 - Common Contract T1-T8 (8)

 Test Files  1 passed (1)
      Tests  28 passed (28)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | `#19` | `#20` |
| Title | Improve feedback message for 121-minute booking request (case C3) | Add regression test for 121-minute booking feedback (case C3) |
| Current behaviour | Checking Room A-101 at `11:30` for `121` minutes (C3) returns `too_long` with a generic message (`"A booking can last at most 120 minutes."`) that omits the entered duration (`121`) and next-step guidance. | The test suite checks `too_long` reason code for `121` minutes (T5), but has no regression test verifying the new message mentions `120`, `121`, and guidance. |
| Expected behaviour | Keep reason code `too_long` and all booking decisions unchanged; update message to name `120` minutes, `121` minutes, and actionable guidance. | Add a unit test for C3 (`11:30`, `121` min) verifying `reasonCode === 'too_long'`, `120`, `121`, and actionable guidance, while C1–C7 reason codes stay unchanged. |
| Acceptance criteria | AC2 (`0 < duration <= 120`), AC5 (result clear; bookings B1/B2 unchanged), AC6 (understandable feedback naming `120`, `121`, and next steps). | Automated regression test passes in `npm test`; C3 is checked and C2 (`120` min) remains `available` (AC2, AC6). |
| Owner (assignee) | `perizatzhengiskyzy` | `perizatzhengiskyzy` |
| Labels | `enhancement` | `enhancement` |
| Status (board column or open / closed) | Closed (resolved by PR `#21`) | Closed (resolved by PR `#21`) |
| Linked to | `#20` | `Related to #19` |

### 3.2 The board

`evidence/issues.png` shows both issues (`#19` and `#20`) assigned to `perizatzhengiskyzy`, labelled `enhancement`, linked via `Related to #19`, and tracked on the GitHub Project board (`@perizatzhengiskyzy's untitled project`).

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` (baseline commit `65af0b1`) |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `f0e041d` | `Explain the 120-minute limit and entered duration for too_long requests (#19)` | `#19` |
| `a08aed8` | `Add C3 regression test for 121-minute feedback message (#20)` | `#20` |
| `29940ef` | `Address review feedback: clarify split-booking guidance and strengthen C3 assertion (#19, #20)` | `#19`, `#20` |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `src/validation.ts` | Updated `too_long` message template in `validateCheckInput` to include `${duration}` (`121`), the `120`-minute limit, and actionable guidance to split into smaller bookings of up to 120 minutes each while keeping `reasonCode: 'too_long'`. | `#19` |
| `src/booking.test.ts` | Added `Week 13 - Regression Tests (Issue #20)` with test `C3: 121 minutes is too_long and says the limit` asserting `'121 minutes is too long'`, `'120'`, and the split-booking instruction. | `#20` |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | `A booking can last at most 120 minutes.` |
| After (branch) | `121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the time into smaller bookings of up to 120 minutes each.` |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | `11:30`, `0` min | `invalid_time` | `invalid_time`: Enter a valid start time (HH:MM) and a whole duration between 1 and 120 minutes ending by 24:00. | `invalid_time`: Enter a valid start time (HH:MM) and a whole duration between 1 and 120 minutes ending by 24:00. | `PASS` |
| C2 | `11:30`, `120` min (ends `13:30`) | `available` | `available`: Room A-101 is available 11:30-13:30. | `available`: Room A-101 is available 11:30-13:30. | `PASS` |
| C3 | `11:30`, `121` min | `too_long`, with the new message | `too_long`: A booking can last at most 120 minutes. | `too_long`: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the time into smaller bookings of up to 120 minutes each. | `PASS` |
| C4 | `10:30`, `60` min | `overlap` | `overlap`: Overlaps existing booking (10:00-11:00). | `overlap`: Overlaps existing booking (10:00-11:00). | `PASS` |
| C5 | `11:30`, `60` min, `blocked = yes` | `room_blocked` | `room_blocked`: Room A-101 is blocked. | `room_blocked`: Room A-101 is blocked. | `PASS` |
| C6 | `13:00`, `60` min (ends when B2 starts) | `available` | `available`: Room A-101 is available 13:00-14:00. | `available`: Room A-101 is available 13:00-14:00. | `PASS` |
| C7 | run C1–C6, then inspect bookings | still `B1` (`10:00–11:00`) and `B2` (`14:00–15:00`) · `unchanged` | `unchanged`: `B1` (`10:00-11:00`), `B2` (`14:00-15:00`) | `unchanged`: `B1` (`10:00-11:00`), `B2` (`14:00-15:00`) | `PASS` |

### 5.2 The suite on the branch

The regression test (file and test name):

`week-13/app/src/booking.test.ts`, `"C3: 121 minutes is too_long and says the limit"`

The test command and its **real** output on the branch:

```text
> smart-campus-availability@0.0.0 test
> vitest run


 RUN  v1.6.1 C:/Users/User/OneDrive - АО Казахстанско-Британский Технический Университет/Рабочий стол/software engineering/se-practice/week-13/app

 ✓ src/booking.test.ts (29)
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
   ✓ Week 12 - Common Contract T1-T8 (9)
     ✓ T1: 11:30, 60 min -> available
     ✓ T2: 10:30, 60 min -> overlap with B1
     ✓ T3: 11:30, 60 min, blocked = yes -> room_blocked
     ✓ T4: 11:30, 0 min -> invalid_time
     ✓ T5: 11:30, 121 min -> too_long
     ✓ T6: 08:00, 30 min -> past_time
     ✓ T7: 13:00, 60 min (touches B2 at 14:00) -> available
     ✓ T8: bookings remain unchanged after T1-T7
     ✓ Week 13 - Regression Tests (Issue #20) (1)
       ✓ C3: 121 minutes is too_long and says the limit

 Test Files  1 passed (1)
      Tests  29 passed (29)
   Start at  22:05:20
   Duration  602ms (transform 70ms, setup 0ms, collect 84ms, tests 9ms, environment 0ms, prepare 146ms)
```

### 5.3 Before and after

`evidence/before.png` shows the baseline UI for Room A-101 (`11:30`, `121` min, `blocked = no`, `now = 09:00`) displaying `isAvailable: false`, `reasonCode: too_long`, and the old message `"A booking can last at most 120 minutes."` `evidence/after.png` shows the same request on `fix/duration-feedback` displaying the updated message `"121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the time into smaller bookings of up to 120 minutes each."` while keeping `reasonCode: too_long` and bookings `B1` and `B2` unchanged.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | `https://github.com/perizatzhengiskyzy/se-practice/pull/21` |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | `Improve 121-minute booking feedback message and add C3 regression test (#19, #20)` |
| Issues linked | `#19`, `#20` |

The description as it stands on GitHub, pasted:

```markdown
## Problem
When checking Room A-101 at `11:30` for `121` minutes (case C3), the validation message only states `"A booking can last at most 120 minutes."` without naming the entered duration (`121`) or telling the student how to fix the request. Resolves #19 and #20.

## Changed files
- `week-13/app/src/validation.ts`: updated `too_long` message to state both the entered duration (`121`) and the `120`-minute limit with actionable guidance; reason code remains `too_long`.
- `week-13/app/src/booking.test.ts`: added regression test `C3: 121 minutes is too_long and says the limit`.

## Test evidence
- All unit tests pass (`npm test`, 29/29 passing including the new C3 regression test).
- All seven cases `C1–C7` produce identical reason codes before and after (`C1: invalid_time`, `C2: available`, `C3: too_long`, `C4: overlap`, `C5: room_blocked`, `C6: available`, `C7: bookings B1 and B2 unchanged`).

## Risks
Low risk: only the user-facing error string for `duration > 120` changed; boundary `duration === 120` (C2) remains `available`, and existing bookings (`B1`, `B2`) are untouched.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | `yrysbekshadi` |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | `I think the test could be a little stronger. Right now, it only checks if the message contains 120 and 121. Maybe you can also check that it says "121 minutes is too long". This will make sure that the error message is correct and clear.` | `Good catch — strengthened the C3 regression test to assert "121 minutes is too long" along with the 120-minute limit and the updated split-booking guidance, and moved the Week 13 describe block to the top level.` | `yes` — updated `week-13/app/src/booking.test.ts` in commit `29940ef` to assert `'121 minutes is too long'` and `/smaller bookings of up to 120 minutes/i`. |
| 2 | `Could you make this message a little clearer? The code can show this message for any booking longer than 120 minutes, not only 121 minutes. Maybe you can say that the user should split the time into smaller bookings, each up to 120 minutes. This would make the message easier to understand.` | `Updated the too_long message to clarify that the user can choose 120 minutes or less or split the time into smaller bookings of up to 120 minutes each. All 29 tests pass.` | `yes` — updated `week-13/app/src/validation.ts` line 71 in commit `29940ef` to specify splitting into smaller bookings of up to 120 minutes each. |

**Decision:** approve

Reviewer `yrysbekshadi` approved PR `#21` after both review comments were addressed in commit `29940ef` and all 29 tests passed.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | `https://github.com/yrysbekshadi/Software/pull/24` |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | `Clear update to the too_long message: it includes both the entered duration and the 120-minute limit while keeping reasonCode: 'too_long'. Does validateRequest still return invalid_time if startMinutes + duration > 1440 (for example 23:00 with 121 minutes) before reaching line 22?` | `Yes. The end-of-day check runs before the too_long check, so a request that ends after 24:00 still returns invalid_time. I did not change this validation order.` | `no` — confirmed existing validation order (`invalid_time` before `too_long`) was preserved. |
| 2 | `Nice coverage of C3, the C2 120-minute boundary, and C7 BOOKINGS immutability. Should this test also assert the second half of the guidance (split the requested time into bookings of 120 minutes or less) so the full prompt is protected from regressions?` | `Good point. I added an assertion for the split-booking instruction too, so the C3 test now checks the full message, including the next step.` | `yes` — author updated `week13.test.ts` to assert the split-booking instruction. |

**Decision:** approve

Approved: the `too_long` message clearly states the entered duration, the 120-minute limit, and next-step guidance, and the C2/C3/C7 tests pass without changing booking decisions.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

diff --git a/week-13/app/src/booking.test.ts b/week-13/app/src/booking.test.ts
index 8291f42..6eea26d 100644
--- a/week-13/app/src/booking.test.ts
+++ b/week-13/app/src/booking.test.ts
@@ -173,4 +175,16 @@ describe('Week 12 - Common Contract T1-T8', () => {
       { id: 'B2', start: 840, end: 900 },
     ]);
   });
+
+describe('Week 13 - Regression Tests (Issue #20)', () => {
+  test('C3: 121 minutes is too_long and says the limit', () => {
+    const res = evaluateContract({ start: '11:30', durationMinutes: 121, roomBlocked: 'no', now: '09:00' });
+    expect(res.isAvailable).toBe(false);
+    expect(res.reasonCode).toBe('too_long');
+    expect(res.message).toContain('121');
+    expect(res.message).toContain('120');
+    expect(res.message).toMatch(/120 minutes or less|split/i);
+  });
+});
+
 });
diff --git a/week-13/app/src/validation.ts b/week-13/app/src/validation.ts
index e4b8c2f..2314c47 100644
--- a/week-13/app/src/validation.ts
+++ b/week-13/app/src/validation.ts
@@ -68,7 +68,7 @@ export function validateCheckInput(raw: RawCheckInput): ValidationOutcome {
     return {
       valid: false,
       reasonCode: 'too_long',
-      message: 'A booking can last at most 120 minutes.',
+      message: `${duration} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the booking.`,
     };
   }
```

The answer, unedited:

```text
Read-only review across three perspectives:

1. Security Reviewer
- File: week-13/app/src/validation.ts, line 71
- Severity: low
- Evidence: Interpolates `${duration}` directly into the error message string (`${duration} minutes is too long...`). If `duration` were an unsanitized user string, reflecting raw input into UI output could risk XSS or injection, though here `duration` was already parsed into an integer. No secrets, tokens, or permission changes appear in the diff.

2. Performance Reviewer
- File: week-13/app/src/validation.ts, line 71
- Severity: low
- Evidence: Template literal interpolation runs only on the error branch (`duration > MAX_DURATION_MINUTES`), adding negligible O(1) string formatting work and zero regressions on valid paths (`duration <= 120`).

3. Test Reviewer
- File: week-13/app/src/booking.test.ts, lines 179–188
- Severity: medium
- Evidence: The new `describe('Week 13 - Regression Tests (Issue #20)')` block is nested inside `describe('Week 12 - Common Contract T1-T8')` rather than placed at top level, and the test only checks `121` minutes without a paired assertion in the same block confirming the boundary `120` minutes still returns `available`.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| `security` | Interpolating `${duration}` into the message could inject unsanitized user input | `week-13/app/src/validation.ts:71` | `low` | `unsupported` | Checked lines 42–51 of `validation.ts` (`Number(rawDurStr)` and `Number.isInteger(duration)`) and `App.tsx`: `duration` is strictly a finite integer and React escapes text nodes by default. |
| `performance` | Template interpolation runs only on the `duration > 120` branch with O(1) cost and no regression on valid bookings | `week-13/app/src/validation.ts:71` | `low` | `confirmed` | Inspected `validation.ts:68–74` and ran `npm test`: all 29 tests run in ~600 ms and `C2` (`120` min) still returns `available`. |
| `tests` | `Week 13 - Regression Tests` is nested inside the `Week 12` `describe` block and does not re-assert the `120`-minute boundary in the same block | `week-13/app/src/booking.test.ts:179–188` | `medium` | `confirmed` | Opened `week-13/app/src/booking.test.ts` lines 124–190 and confirmed `describe('Week 13...')` is inside `describe('Week 12...')` (though Vitest executes it properly and `T06` tests `120` min). |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project files:
- week-13/app/src/validation.ts
- week-13/app/src/booking.ts
- week-13/app/src/booking.test.ts
- week-13/app/src/App.tsx
- week-13/app/package.json

Test command:
npm test (inside week-13/app)
```

The answer, unedited:

```text
Task Specification: Add C3 121-Minute Validation Regression Test (Issue #20)
- Branch: Create isolated feature branch `fix/duration-feedback` from `week-13`.
- Scope & Allowed Files: Read `week-13/app/src/validation.ts` and `week-13/app/src/booking.ts`; edit only `week-13/app/src/booking.test.ts` using fictional Room A-101 data (`11:30`, `121` min, `now: '09:00'`, `roomBlocked: 'no'`).
- Allowed Commands: `npm test` (inside `week-13/app`) and `git diff` / `git status`.
- Constraints: Read-only on booking logic; no network calls, no secrets, no deployment, no direct push or merge to `week-13` or `main`.
- Deliverables: Unified `git diff`, full `vitest run` output, and a PR description referencing Issue #20 for human review and approval before merge.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Implement a deterministic unit regression test for case C3 (`11:30`, `121` minutes) verifying `reasonCode === 'too_long'`, the `120`-minute limit, the `121`-minute input, and actionable guidance (Issue `#20`). |
| Allowed files | `week-13/app/src/booking.test.ts` (edit); `week-13/app/src/validation.ts`, `week-13/app/src/booking.ts`, `week-13/app/package.json` (read-only). |
| Allowed commands | `npm test` (in `week-13/app`), `git status`, `git diff`, `git add week-13/app/src/booking.test.ts`, `git commit`. |
| Runtime limit | 5 minutes wall-clock timeout; single local test run (`vitest run`). |
| Sandbox | Isolated local workspace / container with no network egress after dependency setup, fictional Room A-101 fixture data only, and feature branch `fix/duration-feedback`. |
| Forbidden | Reading or creating `.env` or secrets, modifying `booking.ts` / `validation.ts` / `tests/check_workflow.py`, installing new packages, deploying, or pushing/merging directly into `week-13` or `main`. |
| Must return | Feature branch `fix/duration-feedback`, unified diff (`git diff`), complete `npm test` stdout/stderr log, and a PR description linking `#20`. |
| Human approval | Required from classmate reviewer (`yrysbekshadi`) on PR `#21` before any merge into `week-13`. |
| Rollback | Close PR without merging, `git checkout week-13`, and delete branch (`git branch -D fix/duration-feedback` / `git push origin --delete fix/duration-feedback`) or `git revert <merge-commit>`. |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | `yes` | Issues `#19` and `#20` define current/expected behaviour and AC2/AC5/AC6, and are linked in PR `#21` (`Resolves #19 and #20`). |
| Diff is focused; no secrets or unrelated changes | `yes` | `evidence/fix.diff` modifies only `week-13/app/src/validation.ts` (1 line) and `week-13/app/src/booking.test.ts` (14 lines); no `.env`, `node_modules/`, or secrets. |
| Required tests pass and evidence is visible | `yes` | `npm test` passes 29/29 tests including C3; `evidence/before.png`, `evidence/after.png`, and `evidence/pr-review.png` are committed. |
| Reviewer questions are answered | `yes` | Answered both review comments on PR `#21` and pushed follow-up commit `29940ef`. |
| Human reviewer approves before merge | `yes` | Reviewer `yrysbekshadi` approved PR `#21` on GitHub after verifying commit `29940ef`. |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | `pr-21-merge` |
| Blocker and next step (if NO MERGE) | `n/a` |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   Merge pull request #21 from perizatzhengiskyzy/fix/duration-feedback
|\
| * 29940ef Address review feedback: clarify split-booking guidance and strengthen C3 assertion (#19, #20)
| * a08aed8 Add C3 regression test for 121-minute feedback message (#20)
| * f0e041d Explain the 120-minute limit and entered duration for too_long requests (#19)
* | 8d9a463 docs(week-13): update fix.diff and after.png after review changes
* | bc38eff docs(week-13): add baseline, issues, before/after screenshots, and fix diff
|/
* 65af0b1 feat(week-13): establish baseline smart campus availability checker from week-12
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | `#19`, `#20` |
| Branch | `fix/duration-feedback` (branched from `week-13` at `65af0b1`) |
| Commit IDs | `65af0b1` (baseline), `f0e041d` (`#19` message), `a08aed8` (`#20` test), `29940ef` (review feedback fixes) |
| Pull request | `https://github.com/perizatzhengiskyzy/se-practice/pull/21` (`#21`, `fix/duration-feedback` → `week-13`) |
| Reviewer | `yrysbekshadi` |
| Test result | `29 passed (29)` in `vitest run` (`1 passed` test file); cases `C1–C7` all `PASS` with unchanged reason codes |
| Final merge status | `MERGED` into `week-13` via PR `#21` after human approval from `yrysbekshadi`; Issues `#19` and `#20` closed. |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 21 checks in `python tests/check_workflow.py` pass. |

---

## 10. Reflection

Through this lab workflow, I learned how breaking a small change into separate tracked issues (`#19` for the validation message and `#20` for the C3 regression test) keeps a pull request focused and easy to audit. During peer code review on PR `#21`, my reviewer `yrysbekshadi` pointed out two concrete improvements: clarifying that any booking over 120 minutes can be split into smaller bookings of up to 120 minutes each, and asserting the exact phrase `"121 minutes is too long"` in the regression test. Comparing the human review with the simulated AI review also showed why human judgment matters—the AI flagged a false-positive XSS concern on an integer field, while my classmate caught real clarity gaps. Finally, enforcing the merge gate ensured that PR `#21` was merged into `week-13` only after all tests passed and human approval was recorded.