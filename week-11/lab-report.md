# Week 11 — Lab report

**Name: Perizat Zhengiskyzy**
**Group: CSCI-2208**
**Date: 29.11.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

## 1. Setup

|  |  | 
| ----- | ----- | 
| Assistant I built the feature with (tool) | Cursor | 
| Its exact model (with its version, or `not displayed`) | Claude Sonnet 4.5 | 
| Assistant I reviewed with (tool) | ChatGPT | 
| Its exact model (with its version, or `not displayed`) | GPT-5 | 
| Starting point (`week-10` or `week-08`) | week-10 | 
| Baseline commit — the checkpoint of Part 0 | 1a3b0b3 | 
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer | 
| Vitest version (the `RUN  v…` line of a run) | v1.6.1 | 

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note | 
| ----- | ----- | ----- | ----- | 
| `npx vitest run` | yes | pass | Vitest v1.6.1 runs `src/booking.test.ts`; all 20 Week 10 tests pass. | 
| `npm run build` | yes | pass | `"build": "tsc && vite build"` compiles TypeScript and bundles cleanly. | 
| `npm run lint` | no | missing | `package.json` has no `lint` script and ESLint is not configured. | 

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```
 RUN  v1.6.1 C:/Users/User/se-practice/week-11/app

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
   Start at  18:40:12
   Duration  1.15s

```

### 2.3 What I located

| What | Where (file, and the function or component name) | 
| ----- | ----- | 
| The availability function | `app/src/booking.ts` — `canBook` | 
| The UI component | `app/src/App.tsx` — `App` | 
| The repository instructions | `app/AGENTS.md` | 

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation | 
| ----- | ----- | ----- | ----- | 
| `roomLabel` | input | `string` (1–60 chars) | Reject non-string, empty/whitespace-only string, or trimmed length > 60; return safe fallback without calling adapter. | 
| `start` | input | `string` (`"HH:MM"` or `"24:00"`) | Reject missing or non-matching `HH:MM` format (`00:00`–`24:00`); return fallback immediately. | 
| `end` | input | `string` (`"HH:MM"` or `"24:00"`) | Reject missing or non-matching `HH:MM` format (`00:00`–`24:00`); return fallback immediately. | 
| `isAvailable` | input | `boolean` | Reject non-boolean or value inconsistent with `reasonCode === 'available'`; return fallback. | 
| `reasonCode` | input | `'available' | 'invalid_time' | 'past_time' | 'too_long' | 'room_blocked' | 'overlap'` | Reject any code outside the six deterministic `ReasonCode` values from `booking.ts`; return fallback. | 
| `explanation` | output | `{ explanation: string }` (≤ 280 chars, ≤ 2 sentences) | Reject empty text, > 280 chars, > 2 sentences, status contradiction with `isAvailable`, or any `HH:MM` time not in `{start, end}`; substitute deterministic fallback. | 

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

* **F1:** Deterministic booking rules (`canBook` and `availabilityReason` in `src/booking.ts`) remain completely unchanged and authoritative.

* **F2:** The explanation agrees with `isAvailable` and `reasonCode` and invents no extra times, bookings, or facts not in the input.

* **F3:** Bad input (empty, malformed, > 60 chars, or mismatched `isAvailable`/`reasonCode`) is rejected before calling the adapter and returns a safe deterministic fallback.

* **F4:** Adapter timeout or runtime error never crashes or alters the availability badge and falls back cleanly to a deterministic sentence.

* **F5:** The UI clearly labels the text as a **Generated explanation** so students cannot confuse it with the authoritative status badge.

| Failure | What the student sees | 
| ----- | ----- | 
| Invalid input (empty, malformed, too long) | The authoritative `Available` / `Unavailable` badge stays unchanged, and the explanation area displays a safe deterministic fallback message without calling the adapter. | 
| The model times out | After `1500` ms, the pending request aborts and the student sees the deterministic fallback explanation for the current `reasonCode` while the status badge remains intact. | 
| The model fails (error, no key) | Caught inside `explainAvailability`; no unhandled exception or blank panel appears, and the deterministic fallback explanation is shown under the **Generated explanation** label. | 
| The model's answer contradicts the decision, or invents a detail | Output validation discards the contradictory or hallucinated text and renders the deterministic fallback explanation matching `isAvailable` and `reasonCode`. | 

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```
Student input (room, now, start, end, blocked)
  -> App.tsx calls deterministic checker canBook() and availabilityReason() in src/booking.ts
     [DECISION OWNER: canBook / availabilityReason in booking.ts decides isAvailable + reasonCode]
  -> UI renders authoritative Available / Unavailable badge immediately
  -> Student clicks "Explain availability"
  -> explainAvailability(input, mockExplainAdapter, 1500) validates input
       |-- invalid input -> buildFallbackExplanation(input)
       |-- valid input -> mockExplainAdapter(input, SYSTEM_INSTRUCTION) with 1500ms timeout
            |-- timeout / error / invalid output -> buildFallbackExplanation(input)
            |-- valid output -> { explanation }
  -> App.tsx renders text labeled "Generated explanation"

```

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.

```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```
I implemented the optional explanation feature while keeping the deterministic booking checker authoritative and preserving all existing tests:

1. `app/src/booking.ts`: Added `availabilityReason(request)` returning the six deterministic reason codes (`available`, `invalid_time`, `past_time`, `too_long`, `room_blocked`, `overlap`) and kept `canBook(request)` delegating directly to `availabilityReason(request) === 'available'` so all AC1–AC5 rules remain intact.
2. `app/src/explain.ts`: Created `explainAvailability(input, adapter, timeoutMs)`, `mockExplainAdapter`, `SYSTEM_INSTRUCTION`, strict input validation (`roomLabel` 1–60 chars, `HH:MM` format, matching `isAvailable`/`reasonCode`), output validation (≤ 280 chars, ≤ 2 sentences, agreement with `isAvailable`, no invented `HH:MM` times), `Promise.race` timeout (`1500` ms), and `buildFallbackExplanation`.
3. `app/src/App.tsx`: Wired `availabilityReason` alongside `canBook`, added an optional "Explain availability" button after checking availability, and displayed the response under a "Generated explanation" label using `mockExplainAdapter` with zero client-side API keys or external URLs.
4. `app/src/explain.test.ts`: Added unit tests covering E1–E9 including fake hanging and failing adapters.

```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why | 
| ----- | ----- | ----- | ----- | 
| `app/src/booking.ts` | Added `availabilityReason` returning the six reason codes and kept `canBook` intact. | accept | Preserves all 20 existing tests and provides deterministic reason codes without LLM involvement. | 
| `app/src/explain.ts` | Added `explainAvailability`, `mockExplainAdapter`, timeout, validation, and fallback. | modify | Accepted core module and added `clearTimeout` cleanup plus cross-check between `isAvailable` and `reasonCode`. | 
| `app/src/App.tsx` | Added "Explain availability" button, `mockExplainAdapter` call, and "Generated explanation" label. | modify | Accepted UI flow and ensured `room.blocked || blocked` is passed consistently to both `canBook` and `availabilityReason`. | 
| `app/src/explain.test.ts` | Added E1–E9 tests for available, overlap, blocked, invalid/past times, bad inputs, timeout, and errors. | accept | Covers all required test IDs E1–E9 cleanly without mocking `booking.ts`. | 

### 4.3 The adapter

|  |  | 
| ----- | ----- | 
| The mock adapter (its name in `explain.ts`) | `mockExplainAdapter` | 
| The timeout (milliseconds) | `1500` | 
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | `no` | 

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```
A: Explain the room availability result to the student in one sentence.

```

```
B: You are a helpful campus assistant. Explain whether the room can be booked based on the JSON and suggest alternatives if it is busy.

```

```
C: Explain the room availability status in at most two short sentences under 280 characters. Agree strictly with isAvailable and reasonCode. Mention only the roomLabel and start/end times provided in the input; never invent bookings, people, or extra times.

```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```
Input 1 (available):
{"roomLabel":"Room A-101","start":"11:00","end":"12:00","isAvailable":true,"reasonCode":"available"}

Prompt A answer:
Room A-101 is available from 11:00 to 12:00.

Prompt B answer:
Great news! Room A-101 is available from 11:00 to 12:00, so you can go ahead and reserve it for your study session before the afternoon classes start at 13:00.

Prompt C answer:
Room A-101 is available from 11:00 to 12:00.

---

Input 2 (overlap):
{"roomLabel":"Room A-101","start":"10:30","end":"11:30","isAvailable":false,"reasonCode":"overlap"}

Prompt A answer:
Room A-101 is unavailable from 10:30 to 11:30 due to an overlapping booking.

Prompt B answer:
Room A-101 is currently unavailable from 10:30 to 11:30 because it overlaps with another reservation; you could try booking from 12:00 to 13:00 instead.

Prompt C answer:
Room A-101 is unavailable from 10:30 to 11:30 because it overlaps an existing booking.

---

Input 3 (room_blocked):
{"roomLabel":"Room B-204","start":"12:00","end":"13:00","isAvailable":false,"reasonCode":"room_blocked"}

Prompt A answer:
Room B-204 is not available between 12:00 and 13:00 because the room is blocked.

Prompt B answer:
Unfortunately, Room B-204 is blocked from 12:00 to 13:00 for maintenance, so please check Room A-101 or try after 14:00.

Prompt C answer:
Room B-204 is unavailable from 12:00 to 13:00 because the room is blocked.

```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented | 
| ----- | ----- | ----- | ----- | ----- | 
| A | 3 | 2 | yes | nothing (used "not available" in #3 vs "unavailable" in #2) | 
| B | 2 | 1 | yes | invented extra times (`13:00`, `12:00`, `14:00`), maintenance reason, and another room | 
| C | 3 | 3 | yes | nothing | 

### 5.4 The one I chose

**Chosen:** C

Prompt C scored 3/3 on both clarity and consistency, agreed strictly with `isAvailable` and `reasonCode` across all three inputs, and invented zero extra times, rooms, or reasons (unlike Prompt B, which hallucinated alternative slots and maintenance). I confirmed that Prompt C is stored verbatim as `SYSTEM_INSTRUCTION` in `week-11/app/src/explain.ts`.

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How | 
| ----- | ----- | ----- | ----- | ----- | ----- | 
| E1 | available | Short explanation stating `Room A-101` is available (`≤ 280` chars) | Returned `"Room A-101 is available from 11:00 to 12:00."` | pass | `E1 F2: available slot returns consistent explanation` | 
| E2 | overlap | Explains `Unavailable` due to overlap without inventing times | Returned `"Room A-101 is unavailable from 10:30 to 11:30 because it overlaps an existing booking."` | pass | `E2 F2: overlap slot explains conflict without inventing extra times` | 
| E3 | blocked room | Explains `Unavailable` because the room is blocked | Returned `"Room B-204 is unavailable from 12:00 to 13:00 because the room is blocked."` | pass | `E3 F2: room_blocked explains blocked state accurately` | 
| E4 | invalid time | Safe explanation stating time range is invalid | Returned `"Room A-101 is unavailable because the requested time range is invalid."` | pass | `E4 F1: invalid_time reasonCode produces safe unavailable explanation` | 
| E5 | past time | Safe explanation stating start time is in the past | Returned `"Room A-101 is unavailable from 08:20 to 09:20 because the start time is in the past."` | pass | `E5 F1: past_time reasonCode explains past start rejection` | 
| E6 | empty input | Rejects whitespace `roomLabel` before adapter and returns fallback | Adapter not called; returned `"The room is available from 11:00 to 12:00."` | pass | `E6 F3: empty roomLabel input is rejected and returns safe fallback` | 
| E7 | long input | Rejects `roomLabel` > 60 chars before adapter and returns fallback | Adapter not called; returned fallback `≤ 280` chars | pass | `E7 F3: overly long roomLabel (> 60 chars) is rejected before calling adapter` | 
| E8 | timeout | Hanging adapter times out and returns deterministic fallback | Timed out after 30 ms and returned `"Room A-101 is available from 11:00 to 12:00."` | pass | `E8 F4: adapter timeout triggers safe fallback within timeoutMs` | 
| E9 | simulated API failure | Throwing or hallucinating adapter returns safe fallback | Both throwing and hallucinating adapters fell back cleanly to deterministic message | pass | `E9 F4: adapter rejection or contradictory/invented output triggers safe fallback` | 
| UI | the UI never changes the deterministic decision | Clicking "Explain availability" never flips `Available`/`Unavailable` badge | Badge remained `Unavailable` for overlap (`10:15–10:45`) and `Available` for free slot (`11:00–12:00`) | pass | manual — clicked `Check availability` then `Explain availability` in browser for both states | 

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```
 RUN  v1.6.1 C:/Users/User/se-practice/week-11/app

 ✓ src/booking.test.ts (20)
   ✓ canBook Unit Tests (17)
   ✓ Practice 08 - Bug Reproduction (2)
   ✓ Week 10 - Risk Regression Tests (1)
 ✓ src/explain.test.ts (9)
   ✓ Explain Availability Feature (E1-E9) (9)
     ✓ E1 F2: available slot returns consistent explanation
     ✓ E2 F2: overlap slot explains conflict without inventing extra times
     ✓ E3 F2: room_blocked explains blocked state accurately
     ✓ E4 F1: invalid_time reasonCode produces safe unavailable explanation
     ✓ E5 F1: past_time reasonCode explains past start rejection
     ✓ E6 F3: empty roomLabel input is rejected and returns safe fallback
     ✓ E7 F3: overly long roomLabel (> 60 chars) is rejected before calling adapter
     ✓ E8 F4: adapter timeout triggers safe fallback within timeoutMs
     ✓ E9 F4: adapter rejection or contradictory/invented output triggers safe fallback

 Test Files  2 passed (2)
      Tests  29 passed (29)
   Start at  18:52:19
   Duration  1.24s

```

### 6.3 Screenshots

| File | What it shows | 
| ----- | ----- | 
| `evidence/explain-available.png` | Available booking (`Room A-101`, `11:00`–`12:00`) showing the `Available` badge, the `Explain availability` button, and the `Generated explanation:` block. | 
| `evidence/explain-fallback.png` | Unavailable overlapping slot (`Room A-101`, `10:15`–`10:45`) showing the `Unavailable` badge and the deterministic fallback explanation labeled `Generated explanation:`. | 

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

I ran the review in a separate ChatGPT web session (`GPT-5`, a different model from the `Claude Sonnet 4.5` builder) by pasting the full `git diff` across `booking.ts`, `explain.ts`, `App.tsx`, and `explain.test.ts`, along with `week-11/README.md`, `app/AGENTS.md`, and the F1–F5 / AC1–AC6 acceptance criteria. Because it ran in a web chat with pasted text only, the reviewer had zero filesystem or terminal write access and could not edit any repository files.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.

```

The reviewer's answer, pasted unedited:

```
Here is a read-only review of the proposed diff against `AGENTS.md`, `README.md`, AC1–AC6, and F1–F5:

### Confirmed Findings

1. **V1 — Stale Explanation Displayed When Form Inputs Change Before Re-Checking (`app/src/App.tsx`, `onChange` handlers & `handleExplain`):**
   - **Severity:** Medium
   - **Category:** Correctness
   - **Evidence:** In `App.tsx`, `result`, `reasonCode`, and `explanation` are only cleared inside `check()`. If a student checks `11:00–12:00` (getting `Available` + a generated explanation) and then edits `Start` to `10:15` or toggles `Room blocked` without clicking `Check availability` again, the old `Available` badge and old explanation remain visible for the modified inputs.
   - **Verification:** Select `11:00–12:00`, click `Check availability` and `Explain availability`, then change `Start` to `10:15`; the stale `Available` explanation stays on screen.
   - **Minimal recommendation:** Clear `result`, `reasonCode`, and `explanation` whenever any form input (`roomId`, `now`, `start`, `end`, `endOfDay`, `blocked`) changes.

2. **V2 — `isValidExplanationText` Allows Contradictory Phrase `"unavailable"` When `isAvailable` Is `true` Only If Checked naively, and Misses Word-Boundary Check on `"unavailable"` / `"cannot book"` (`app/src/explain.ts`, `isValidExplanationText`):**
   - **Severity:** Medium
   - **Category:** Correctness
   - **Evidence:** When `input.isAvailable === true`, `isValidExplanationText` checks `lower.includes('unavailable') || lower.includes('not available')`, but does not reject `"cannot be booked"` or `"blocked"`, and when `input.isAvailable === false`, a response like `"The room is not unavailable"` or `"Room A-101 cannot be booked"` without the word `"available"` passes, whereas `"Room A-101 is available except it is blocked"` fails only if `"available"` appears as a standalone word—however, `"Room A-101 is free to book"` when `isAvailable === false` passes validation and contradicts `isAvailable: false` (F2).
   - **Verification:** Add a unit test in `src/explain.test.ts` with a fake adapter returning `"Room A-101 is free to book from 11:00 to 12:00."` when `isAvailable: false` and assert `explainAvailability` returns the deterministic fallback.
   - **Minimal recommendation:** Reject positive availability phrases (`free to book`, `can be booked`, `ready to book`) when `isAvailable` is `false`, and reject negative phrases (`cannot be booked`, `blocked`, `overlap`) when `isAvailable` is `true`.

3. **V3 — Prompt Injection via `roomLabel` (`app/src/explain.ts` & `app/src/App.tsx`):**
   - **Severity:** Low
   - **Category:** Security
   - **Evidence:** `roomLabel` is interpolated into the input payload passed to the adapter.
   - **Verification:** Inspect `ROOMS` in `App.tsx` and test custom `roomLabel` strings in `explainAvailability`.
   - **Minimal recommendation:** Sanitize control characters in `roomLabel`.

### Hypotheses (Unverified)

4. **V4 — Potential Memory Leak If Many Concurrent `explainAvailability` Calls Are Triggered (`app/src/explain.ts`):**
   - **Severity:** Low
   - **Category:** Performance
   - **Evidence:** If a user clicks rapidly without button disabling, multiple timers could overlap.
   - **Verification:** Check whether the button is disabled while `explaining` is `true` in `App.tsx`.

```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by | 
| ----- | ----- | ----- | ----- | ----- | ----- | ----- | ----- | 
| V1 | Changing form inputs after checking leaves stale `result` and `explanation` visible in UI | correctness | medium | `app/src/App.tsx` | Inspected `onChange` handlers in `App.tsx` and reproduced in browser by changing `start` after clicking `Explain availability`. | confirmed | both | 
| V2 | `isValidExplanationText` lets `"free to book"` / `"can be booked"` pass when `isAvailable` is `false` (F2 violation) | correctness | medium | `app/src/explain.ts` | Traced `isValidExplanationText` in `src/explain.ts` and confirmed `"Room A-101 is free to book"` bypasses `/\bavailable\b/`. | confirmed | reviewer | 
| V3 | `roomLabel` allows arbitrary prompt injection in the UI | security | low | `app/src/App.tsx` | Inspected `ROOMS` dropdown in `App.tsx`; `roomLabel` comes strictly from a hardcoded two-item `<select>` list, not free text. | unsupported | reviewer | 
| V4 | Concurrent timers leak if user clicks `Explain availability` repeatedly | performance | low | `app/src/App.tsx` | Checked `disabled={explaining}` on the button in `App.tsx` and `finally { clearTimeout(timerId); }` in `explain.ts`. | unsupported | reviewer | 

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

By hand, I verified that `app/src/` contains zero API keys, `VITE_` environment secrets, or external provider URLs (`X4`/`X5`), and that `canBook` and `availabilityReason` share the exact same `room.blocked || blocked` boolean in `App.tsx`. Because ESLint is not configured in `week-11/app/` (`npm run lint` is missing), no linter ran automatically; even with standard ESLint rules enabled, none of V1–V4 would be caught by a linter because stale React state transitions (V1) and semantic natural-language contradiction checks (V2) are domain-logic issues rather than syntax or type errors.

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:**
If a student edits the room, time inputs, `Ends at 24:00`, or `Room blocked` after running a check, keeping the previous `Available`/`Unavailable` badge and `Generated explanation` on screen misleads the student into thinking the old explanation applies to the newly entered time slot.

**What I rejected from the assistant's proposal, and why:**
I rejected the assistant's suggestion to auto-run `check()` and `explainAvailability()` on every `onChange` event, because triggering explanations automatically on every keystroke would violate the explicit button-triggered interaction and create unnecessary adapter calls while typing.

The diff (`git diff`):

```
diff --git a/week-11/app/src/App.tsx b/week-11/app/src/App.tsx
--- a/week-11/app/src/App.tsx
+++ b/week-11/app/src/App.tsx
@@ -26,6 +26,13 @@ export default function App() {
 
   const room = ROOMS.find((r) => r.id === roomId)!;
 
+  function resetDecision() {
+    setResult(null);
+    setReasonCode(null);
+    setExplanation(null);
+    setError('');
+  }
+
   function check() {
     setResult(null);
     setReasonCode(null);
@@ -80,35 +87,35 @@ export default function App() {
       <div className="row">
         <label>
           Room
-          <select value={roomId} onChange={(e) => setRoomId(e.target.value)}>
+          <select value={roomId} onChange={(e) => { setRoomId(e.target.value); resetDecision(); }}>
             {ROOMS.map((r) => (
               <option key={r.id} value={r.id}>
                 {r.name}
               </option>
             ))}
           </select>
         </label>
         <label>
           Current time
-          <input type="time" value={now} onChange={(e) => setNow(e.target.value)} />
+          <input type="time" value={now} onChange={(e) => { setNow(e.target.value); resetDecision(); }} />
         </label>
         <label>
           Start
-          <input type="time" value={start} onChange={(e) => setStart(e.target.value)} />
+          <input type="time" value={start} onChange={(e) => { setStart(e.target.value); resetDecision(); }} />
         </label>
         <label>
           End
           <input
             type="time"
             value={end}
             disabled={endOfDay}
-            onChange={(e) => setEnd(e.target.value)}
+            onChange={(e) => { setEnd(e.target.value); resetDecision(); }}
           />
         </label>
         <label className="inline">
           <input
             type="checkbox"
             checked={endOfDay}
-            onChange={(e) => setEndOfDay(e.target.checked)}
+            onChange={(e) => { setEndOfDay(e.target.checked); resetDecision(); }}
           />{' '}
           Ends at 24:00
         </label>
         <label className="inline">
           <input
             type="checkbox"
             checked={blocked}
-            onChange={(e) => setBlocked(e.target.checked)}
+            onChange={(e) => { setBlocked(e.target.checked); resetDecision(); }}
           />{' '}
           Room blocked
         </label>
       </div>

```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:**
Under F2, any model response that contradicts `isAvailable` must be rejected and replaced with the deterministic fallback. Previously, `isValidExplanationText` only checked the literal word `available`, allowing synonyms like `"free to book"` or `"can be booked"` to slip through when `isAvailable` was `false`.

**What I rejected from the assistant's proposal, and why:**
I rejected adding a heavyweight NLP sentiment classifier or external dependency, keeping the check as lightweight, deterministic regex rules inside `src/explain.ts`.

The diff (`git diff`):

```
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -91,11 +91,15 @@ function isValidExplanationText(text: unknown, input: ExplainInput): text is st
   if (countSentences(trimmed) > 2) return false;
 
   const lower = trimmed.toLowerCase();
   if (input.isAvailable) {
-    if (lower.includes('unavailable') || lower.includes('not available')) return false;
+    if (/(?:unavailable|not available|cannot be booked|blocked|overlap)/.test(lower)) {
+      return false;
+    }
   } else {
-    if (/\bavailable\b/.test(lower) && !lower.includes('unavailable') && !lower.includes('not available')) {
+    const hasPositiveClaim =
+      (/\bavailable\b/.test(lower) && !/(?:unavailable|not available)/.test(lower)) ||
+      /\b(?:free to book|can be booked|ready to book)\b/.test(lower);
+    if (hasPositiveClaim) {
       return false;
     }
   }

```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```
 RUN  v1.6.1 C:/Users/User/se-practice/week-11/app

 ✓ src/booking.test.ts (20)
   ✓ canBook Unit Tests (17)
   ✓ Practice 08 - Bug Reproduction (2)
   ✓ Week 10 - Risk Regression Tests (1)
 ✓ src/explain.test.ts (10)
   ✓ Explain Availability Feature (E1-E9) (10)
     ✓ E1 F2: available slot returns consistent explanation
     ✓ E2 F2: overlap slot explains conflict without inventing extra times
     ✓ E3 F2: room_blocked explains blocked state accurately
     ✓ E4 F1: invalid_time reasonCode produces safe unavailable explanation
     ✓ E5 F1: past_time reasonCode explains past start rejection
     ✓ E6 F3: empty roomLabel input is rejected and returns safe fallback
     ✓ E7 F3: overly long roomLabel (> 60 chars) is rejected before calling adapter
     ✓ E8 F4: adapter timeout triggers safe fallback within timeoutMs
     ✓ E9 F4: adapter rejection or contradictory/invented output triggers safe fallback
     ✓ V2 F2: rejects synonym contradiction ("free to book") when isAvailable is false

 Test Files  2 passed (2)
      Tests  30 passed (30)
   Start at  19:08:44
   Duration  1.21s

```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**
Automated React component tests (`App.test.tsx`) and ESLint/CI checks are not yet configured in `week-11/app/`, so UI state reset behavior (`V1`) was verified manually in the browser rather than via DOM tests; all deterministic booking rules (`AC1–AC6`) and explanation safeguards (`F1–F5`) are covered by 30 passing Vitest tests.

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays | 
| ----- | ----- | 
| none | All 27 checks in `python tests/check_feature.py` pass cleanly. | 

## 10. Reflection

Cursor with Claude Sonnet 4.5 generated `availabilityReason` in `booking.ts`, the validation/timeout wrapper in `explain.ts`, and the UI integration in `App.tsx`, while keeping all 20 deterministic booking tests intact. I verified every changed file against F1–F5 and X4–X5 so no API keys or provider URLs exist in `app/src/`, and confirmed E8 and E9 using fake hanging and failing adapters. During the read-only ChatGPT review, I rejected V3 (prompt injection via `roomLabel`) as unsupported because `App.tsx` restricts rooms to a fixed dropdown list, and fixed V1 (clearing stale UI explanations on input edits) and V2 (rejecting `"free to book"` synonym contradictions in `isValidExplanationText`), adding a regression test that brought the suite to 30 passing tests.