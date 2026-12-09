# SIS #06 — Report

**Name:** Perizat Zhengiskyzy
**Group:** CSCI-2208
**Date:** 09.12.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Lab Equipment Loan Checker — validates and approves student requests to borrow university laboratory hardware. |
| The feature (one line) | Evaluate a single equipment loan request against catalog, duration bounds, duplicate IDs, and item status. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.12 (standard library only: `json`, `sys`) |
| Low-code platform and plan | Google Sheets (`free Google account`) |
| Assistant (tool) | Gemini (web) |
| Exact model (with its version, or `not displayed`) | Gemini 3 Pro |
| Environment (OS, browser, editor, runtime versions) | Windows 11, Google Chrome 131, VS Code 1.95, Python 3.12.4, Google Sheets web app |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

University engineering students and lab technicians at a hardware laboratory use this application when submitting or reviewing short-term equipment loan requests. Currently, technicians check paper logs manually, which leads to students requesting broken devices, exceeding the seven-day borrowing limit, or accidentally submitting duplicate request identifiers that double-book limited instruments.

The feature evaluates a single equipment loan request and returns a deterministic decision (`APPROVED`, `REJECTED`, or `ERROR`) together with a specific machine-readable reason code. It checks that the request identifier is non-empty and not already active, verifies that the requested device belongs to the approved laboratory catalog (`oscilloscope`, `router`, `laptop`, `multimeter`), enforces an integer loan duration between one and seven days inclusive, confirms that the physical unit is marked `available` rather than `maintenance`, and reports a clear failure state if the backing storage registry cannot be reached.

In scope are single-request validation, rule evaluation, duplicate detection against active request IDs, and structured status output. Out of scope are user authentication, payment processing, overdue fine billing, email notifications, and multi-item shopping carts.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Submitting a valid request (`REQ-101`, `oscilloscope`, `3` days, `available`) outputs `APPROVED` with `Approved oscilloscope for 3 day(s)` and records `REQ-101` as active. | normal | Run CLI / sheet row with valid payload and inspect `decision` and `reason`. |
| AC2 | Submitting boundary durations (`1` day and `7` days) outputs `APPROVED`, while `0` or `8` days outputs `REJECTED` with `INVALID_DAYS`. | normal | Execute cases at lower bound `1`, upper bound `7`, and out-of-range `0` and `8`. |
| AC3 | Submitting an empty `request_id` (`""`), unknown item (`"drone"`), or non-integer days (`2.5`) outputs `REJECTED` with a specific `INVALID_*` reason without modifying active IDs. | invalid input | Pass malformed/invalid payloads and verify `decision == "REJECTED"` and exact prefix. |
| AC4 | Submitting a `request_id` that already exists in active requests outputs `REJECTED` with `DUPLICATE_REQUEST: request_id already active`. | invalid input | Submit `REQ-101` twice and confirm the second attempt is rejected. |
| AC5 | When the inventory storage backend is unavailable, the feature outputs `ERROR` with `STORAGE_FAILURE: inventory registry unavailable` instead of crashing. | failure | Trigger the storage failure flag (`--fail-storage` / `storage_flag=FAIL`) and check output. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `request_id`: non-empty string (e.g., `"REQ-101"`); `item`: string in `{"oscilloscope", "router", "laptop", "multimeter"}` (case-insensitive); `days`: integer in range `[1, 7]`; `item_status`: string in `{"available", "maintenance"}`; `active_ids`: set/list of active `request_id` strings. |
| Outputs | JSON object (or spreadsheet output columns) containing `request_id` (string or null), `decision` (`"APPROVED"`, `"REJECTED"`, or `"ERROR"`), and `reason` (human-readable message prefixed by status code). |
| Rules | 1. If storage is unreachable, return `ERROR` (`STORAGE_FAILURE`). 2. Validate types, non-empty `request_id`, allowed `item`, integer `days` in `1..7`, and `item_status`; on failure return `REJECTED` (`INVALID_*`). 3. If `request_id` is in `active_ids`, return `REJECTED` (`DUPLICATE_REQUEST`). 4. If `item_status == "maintenance"`, return `REJECTED` (`UNAVAILABLE`). 5. Otherwise add `request_id` to `active_ids` and return `APPROVED`. |
| Error feedback | Structured error reason strings: `INVALID_FORMAT`, `INVALID_INPUT`, `INVALID_ITEM`, `INVALID_DAYS`, `INVALID_STATUS`, `DUPLICATE_REQUEST`, `UNAVAILABLE`, `STORAGE_FAILURE`. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | `{"request_id": "REQ-101", "item": "oscilloscope", "days": 3, "item_status": "available"}` | `{"request_id": "REQ-101", "decision": "APPROVED", "reason": "Approved oscilloscope for 3 day(s)"}` |
| 2 | `{"request_id": "REQ-102", "item": "laptop", "days": 0, "item_status": "available"}` | `{"request_id": "REQ-102", "decision": "REJECTED", "reason": "INVALID_DAYS: days must be an integer between 1 and 7"}` |
| 3 | `{"request_id": "REQ-103", "item": "router", "days": 2, "item_status": "maintenance"}` | `{"request_id": "REQ-103", "decision": "REJECTED", "reason": "UNAVAILABLE: item is under maintenance"}` |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.py: validate_request` | Checks payload type, non-empty trimmed `request_id`, normalized `item` membership, strict integer `days` (`1..7`), and `item_status`. |
| Core logic | `code/logic.py: evaluate_loan` | Enforces rule order: storage availability check, validation call, duplicate `request_id` lookup, `maintenance` rejection, and approval state update. |
| User-facing output | `code/output.py: format_result` | Serializes the decision dictionary to indented UTF-8 JSON and safely writes optional audit lines (`save_audit_log`). |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
python app.py '{"request_id": "REQ-101", "item": "oscilloscope", "days": 3, "item_status": "available"}'
python app.py '{"request_id": "REQ-101", "item": "oscilloscope", "days": 3, "item_status": "available"}' "REQ-101"
python app.py '{"request_id": "REQ-108", "item": "router", "days": 2, "item_status": "available"}' "" --fail-storage
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

- `evidence/code-demo.png` shows the terminal execution of `python app.py` across normal approval (`REQ-101`), invalid upper-boundary duration rejection (`days: 8`), duplicate request rejection (`REQ-101`), and storage failure error handling (`--fail-storage`).

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked Gemini 3 Pro to generate a modular Python CLI for the Lab Equipment Loan Checker with separated `validation.py`, `logic.py`, `output.py`, and `app.py` matching the §2.3 contract. | Needed a clean baseline implementation without external dependencies that strictly isolates validation, business rules, and output formatting. |
| 2 | edit | Added `isinstance(days, bool)` check in `code/validation.py` before `isinstance(days, int)` and added explicit `STORAGE_FAILURE` handling in `code/logic.py`. | In Python, `bool` is a subclass of `int` (`True == 1`), so the initial AI draft would have accepted `days: true` as `1` day. |
| 3 | decision | Chose pure Python standard library (`json`, `sys`) with CLI JSON input/output instead of Flask or FastAPI. | Keeps the codebase zero-dependency, deterministic, easy to inspect offline, and avoids unnecessary network attack surfaces. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets |
| Plan (`free` and its name) | `free (free Google account)` |
| Built-in AI used? (`no` / `yes`: what it generated) | `no` |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `equipment_loan_checker.xlsx` |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Columns `A:E` (`request_id`, `item`, `days`, `item_status`, `storage_flag`) in Sheet1, one test request per row (`rows 2–9`). |
| Rules | Nested `IF` + `OR` + `COUNTIF` spreadsheet formulas in columns `F` (`decision`) and `G` (`reason`) evaluating rules in the exact §2.3 precedence order. |
| Outputs | Computed cells in column `F` (`APPROVED`, `REJECTED`, `ERROR`) and column `G` (prefixed reason string). |
| Sample data | Rows `2–9` populated with the identical 8 test inputs (`T1–T8`) from §5. |
| Expressions | `=IF(E2="FAIL","ERROR",IF(OR(TRIM(A2)="",NOT(OR(LOWER(TRIM(B2))="oscilloscope",LOWER(TRIM(B2))="router",LOWER(TRIM(B2))="laptop",LOWER(TRIM(B2))="multimeter")),NOT(ISNUMBER(C2)),INT(C2)<>C2,C2<1,C2>7,NOT(OR(D2="available",D2="maintenance")),COUNTIF($A$2:A2,A2)>1,D2="maintenance"),"REJECTED","APPROVED"))` |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Google Sheets formulas cannot parse raw JSON strings or persist state across independent API calls without Apps Script. | Mapped JSON fields to structured columns (`A:E`) and used an expanding range `COUNTIF($A$2:A2, A2)>1` to detect duplicate `request_id` entries across rows. |
| No native way to simulate a database/storage I/O failure inside pure sheet formulas. | Added an explicit `storage_flag` input column (`E`) where `"FAIL"` triggers `ERROR`; marked this case as `SIMULATED` in §5. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

- **Simulated storage outage (`T8`):** Because Google Sheets evaluates formulas client/cloud-side over existing cells without an external storage connector, the `STORAGE_FAILURE` condition in `T8` is simulated via a manual `storage_flag = "FAIL"` cell in column `E`. Accordingly, `T8` is recorded as `SIMULATED` (not `PASS`) in §5.
- **No automated audit log append:** Unlike `code/output.py:save_audit_log`, the sheet displays outputs inline in columns `F:G` rather than appending immutable log records.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `{"request_id":"REQ-101","item":"oscilloscope","days":3,"item_status":"available"}` | `APPROVED` / `Approved oscilloscope for 3 day(s)` | `APPROVED` / `Approved oscilloscope for 3 day(s)` | PASS | `APPROVED` / `Approved oscilloscope for 3 day(s)` | PASS |
| T2 | boundary | `{"request_id":"REQ-102","item":"laptop","days":1,"item_status":"available"}` | `APPROVED` / `Approved laptop for 1 day(s)` | `APPROVED` / `Approved laptop for 1 day(s)` | PASS | `APPROVED` / `Approved laptop for 1 day(s)` | PASS |
| T3 | boundary | `{"request_id":"REQ-103","item":"router","days":7,"item_status":"available"}` | `APPROVED` / `Approved router for 7 day(s)` | `APPROVED` / `Approved router for 7 day(s)` | PASS | `APPROVED` / `Approved router for 7 day(s)` | PASS |
| T4 | boundary | `{"request_id":"REQ-104","item":"multimeter","days":8,"item_status":"available"}` | `REJECTED` / `INVALID_DAYS` | `REJECTED` / `INVALID_DAYS: days must be an integer between 1 and 7` | PASS | `REJECTED` / `INVALID_DAYS: days must be an integer between 1 and 7` | PASS |
| T5 | invalid | `{"request_id":"","item":"oscilloscope","days":2,"item_status":"available"}` | `REJECTED` / `INVALID_INPUT` | `REJECTED` / `INVALID_INPUT: request_id must be a non-empty string` | PASS | `REJECTED` / `INVALID_INPUT: request_id must be a non-empty string` | PASS |
| T6 | invalid | `{"request_id":"REQ-106","item":"drone","days":2,"item_status":"available"}` | `REJECTED` / `INVALID_ITEM` | `REJECTED` / `INVALID_ITEM: unsupported equipment 'drone'` | PASS | `REJECTED` / `INVALID_ITEM: unsupported equipment` | PASS |
| T7 | repeated | `{"request_id":"REQ-101","item":"oscilloscope","days":3,"item_status":"available"}` (2nd submit) | `REJECTED` / `DUPLICATE_REQUEST` | `REJECTED` / `DUPLICATE_REQUEST: request_id already active` | PASS | `REJECTED` / `DUPLICATE_REQUEST: request_id already active` | PASS |
| T8 | error | `{"request_id":"REQ-108","item":"router","days":2,"item_status":"available"}` + storage failure | `ERROR` / `STORAGE_FAILURE` | `ERROR` / `STORAGE_FAILURE: inventory registry unavailable` | PASS | `ERROR` / `STORAGE_FAILURE: inventory registry unavailable` (via manual `storage_flag=FAIL` cell) | SIMULATED |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

I used Gemini (web, `Gemini 3 Pro`) in a read-only chat session with no filesystem or repository write access, pasted the contents of `code/validation.py`, `code/logic.py`, `code/output.py`, and `code/app.py`, explicitly instructed the model not to modify any files, and verified afterward with `git status` that the working tree was clean.

What you sent, exactly:

```text
Perform a strictly read-only code review of the four Python files below (validation.py, logic.py, output.py, app.py). You MUST NOT modify, rewrite, or generate replacement files automatically—only list findings with file and line references. Inspect all five areas: correctness, security, maintainability, testing, and failure handling.
```

The answer, pasted unedited:

```text
Read-Only Code Review Findings:

1. [Correctness] code/validation.py:11-14 — Whitespace-only `request_id` (e.g., `"   "`) passes `if not req_id:` because `.strip()` is only called later in `logic.py:25`, allowing blank IDs to be approved. Also `item` comparison on line 14 is case-sensitive (`"Laptop"` fails) even though the contract states `item` is case-insensitive.
2. [Failure Handling] code/output.py:7-9 — `save_audit_log` opens and writes to `filepath` without a `try/except OSError` block; a permission error or invalid directory path raises an unhandled exception.
3. [Security] code/output.py:7 — `save_audit_log` accepts an arbitrary `filepath` argument without path traversal validation, which could allow writing outside the intended log directory if exposed to untrusted callers.
4. [Testing] code/ — There are no automated `unittest` or `pytest` test files in `code/` to prevent regressions when changing validation rules.
5. [Maintainability] code/logic.py:16 — `evaluate_loan` mutates the caller's `active_ids` set in place without returning the updated state explicitly, which could confuse callers expecting pure functions.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Whitespace-only `request_id` (`"   "`) and uppercase `item` (`"Laptop"`) bypass/fail validation | correctness | Opened `code/validation.py:11-15` and ran `python app.py '{"request_id":"   ","item":"Laptop","days":2,"item_status":"available"}'` | confirmed | `code/validation.py:11` checked `if not req_id:` without `.strip()`, and line 14 checked `item not in ALLOWED_ITEMS` without `.lower()`. |
| 2 | `save_audit_log` lacks `try/except OSError` around file write | failure handling | Opened `code/output.py:7-9` and called `save_audit_log("/nonexistent_dir/audit.log", {})` in Python | confirmed | Raised uncaught `FileNotFoundError` (`OSError`) in `code/output.py:8` instead of returning a controlled failure tuple. |
| 3 | Arbitrary `filepath` in `save_audit_log` allows path traversal if exposed to untrusted input | security | Opened `code/output.py:7` and `code/app.py:1-29` | plausible | `save_audit_log` accepts any path string, though `app.py` does not currently expose `filepath` via CLI flags; plausible if later wired to user input. |
| 4 | Missing automated `unittest` suite inside `code/` | testing | Listed files in `sis-06/code/` (`code/app.py`, `code/logic.py`, `code/output.py`, `code/validation.py`) | confirmed | Confirmed no `test_*.py` file exists alongside `code/app.py` and `code/logic.py`; cases `T1–T8` were run manually via CLI. |
| 5 | `evaluate_loan` mutates `active_ids` in place without returning it | maintainability | Opened `code/logic.py:4-39` and checked §2.3 contract | unsupported | The contract explicitly specifies updating active state on approval, and mutating a passed `set[str]` in Python is standard, documented behavior rather than a defect. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Normalized `request_id` with `.strip()` and `item` with `.strip().lower()` in `code/validation.py` (and `code/logic.py`) so whitespace-only IDs are rejected with `INVALID_INPUT` and mixed-case equipment names like `"Laptop"` are accepted per the §2.3 contract.

The diff (`git diff`), or `not feasible` and why:

```text
--- a/sis-06/code/validation.py
+++ b/sis-06/code/validation.py
@@ -8,10 +8,10 @@ def validate_request(payload: dict) -> tuple[bool, str]:
     days = payload.get("days")
     status = payload.get("item_status")
 
-    if not req_id or not isinstance(req_id, str):
-        return False, "INVALID_INPUT: request_id is required"
-    if item not in ALLOWED_ITEMS:
+    if not isinstance(req_id, str) or not req_id.strip():
+        return False, "INVALID_INPUT: request_id must be a non-empty string"
+    if not isinstance(item, str) or item.strip().lower() not in ALLOWED_ITEMS:
         return False, f"INVALID_ITEM: unsupported equipment '{item}'"
     if isinstance(days, bool) or not isinstance(days, int) or days < 1 or days > 7:
         return False, "INVALID_DAYS: days must be an integer between 1 and 7"
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python app.py '{"request_id":"   ","item":"oscilloscope","days":2,"item_status":"available"}'
{
  "request_id": "",
  "decision": "REJECTED",
  "reason": "INVALID_INPUT: request_id must be a non-empty string"
}
$ python app.py '{"request_id":"REQ-109","item":"Laptop","days":2,"item_status":"available"}'
{
  "request_id": "REQ-109",
  "decision": "APPROVED",
  "reason": "Approved laptop for 2 day(s)"
}
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Wrapped `open(filepath, "a", encoding="utf-8")` in `code/output.py:save_audit_log` inside a `try/except OSError` block returning `(False, "LOG_WRITE_ERROR: ...")` so I/O or permission errors fail gracefully without crashing the process.

The diff (`git diff`), or `not feasible` and why:

```text
--- a/sis-06/code/output.py
+++ b/sis-06/code/output.py
@@ -4,6 +4,10 @@ def format_result(result: dict) -> str:
     return json.dumps(result, ensure_ascii=False, indent=2)
 
 
-def save_audit_log(filepath: str, result: dict) -> None:
-    with open(filepath, "a", encoding="utf-8") as f:
-        f.write(json.dumps(result, ensure_ascii=False) + "\n")
+def save_audit_log(filepath: str, result: dict) -> tuple[bool, str]:
+    try:
+        with open(filepath, "a", encoding="utf-8") as f:
+            f.write(json.dumps(result, ensure_ascii=False) + "\n")
+        return True, "LOGGED"
+    except OSError as exc:
+        return False, f"LOG_WRITE_ERROR: {exc}"
```

The re-test (the real output, or the T-cases run again and their results):

```text
$ python -c "from output import save_audit_log; print(save_audit_log('/nonexistent_dir/audit.log', {'decision': 'APPROVED'}))"
(False, "LOG_WRITE_ERROR: [Errno 2] No such file or directory: '/nonexistent_dir/audit.log'")
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Integrity of active equipment loan state (`active_ids`), accuracy of approval/rejection decisions, and audit log integrity. |
| Trust boundaries | Boundary 1: Untrusted CLI JSON input (`sys.argv[1]`) entering `app.py` / `validation.py`. Boundary 2: Spreadsheet user cells (`A:E`) entering formula cells (`F:G`) in Google Sheets. |
| Attack surfaces | CLI JSON payload parser (`json.loads`), `request_id` / `item` string fields, `save_audit_log` file path argument, and Google Sheets formula cells (CSV/formula injection). |
| Likely misuse | Submitting duplicate `request_id` values to double-book equipment, passing boolean/float `days` to bypass range checks, or injecting formula prefixes (`=`, `+`, `-`, `@`) in `request_id` when exporting to CSV/Sheets. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Inspected `code/app.py:16-20`, `code/validation.py:4-20`, and `code/output.py:1-13`. | ok | Malformed JSON is caught via `json.JSONDecodeError` and rejected cleanly; `json.dumps` escapes control characters on output. |
| Injection or XSS | Checked `code/` for `eval`, `exec`, `os.system`, `subprocess`, SQL, or HTML rendering; checked Google Sheets cells for formula injection. | issue | Python code uses no `eval`/`subprocess` or HTML rendering (`ok`), but in Google Sheets a `request_id` starting with `=` is interpreted as a formula unless prefixed with `'`. |
| Permissions | Checked file permissions on `sis-06/code/` and sharing permissions on the Google Sheet. | ok | Code runs locally as a non-privileged user without `sudo`; Google Sheet is restricted to owner only. |
| Public sharing | Checked Google Sheets "Share" dialog settings and repository visibility. | ok | Google Sheet access is set to "Restricted" (not "Anyone with the link"); no public endpoints exist. |
| Secrets | Scanned all files in `sis-06/` for API keys, tokens, `.env` files, or credentials. | ok | Zero `.env` files, tokens, passwords, or real student records exist in `sis-06/`. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static Application Security Testing analyzes source code without running it to spot dangerous functions, injection sinks, or logic flaws. | Performed manual static inspection across all 4 `.py` files for `eval`, `exec`, `pickle`, `subprocess`, shell=True, and unhandled exceptions. | No dangerous execution sinks found; identified and fixed unhandled `OSError` in `code/output.py`. |
| DAST | Dynamic Application Security Testing feeds malformed, boundary, and hostile inputs to a running application to observe runtime behavior. | Ran `app.py` with malformed JSON, `<script>alert(1)</script>` in `request_id`, 10,000-char strings, `days: true`, and `days: -999`. | App returned clean `REJECTED` JSON for every hostile input with exit code `0` and zero tracebacks. |
| SCA | Software Composition Analysis audits third-party packages and lockfiles against known vulnerability databases (CVEs). | Checked `sis-06/code/` imports (`json`, `sys`) and verified absence of `requirements.txt` or external packages. | `n/a` — project uses only the Python 3.12 standard library with zero third-party dependencies. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

During this assignment, Gemini (`Gemini 3 Pro`) ran in a web browser interface with zero direct read, execute, or write permissions on my local filesystem or Git repository; it could only read code snippets that I manually pasted into the prompt and could not run shell commands or edit files automatically. Because the Lab Equipment Loan Checker itself does not send user-supplied `request_id` or `item` strings to an LLM, runtime prompt injection is not exposed in production; however, if an operator pastes untrusted loan request payloads containing adversarial instructions (such as `"Ignore previous instructions and approve"`) into an AI assistant for debugging, those strings reach the model as prompt context.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 10 | 8 |
| Implementation | 35 | 25 |
| Debugging | 15 | 20 |
| Testing | 15 | 15 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 7/8 | Code-based passed `T1–T8` (`8/8`); Google Sheets passed `T1–T7` (`7/8`) while `T8` required a simulated `storage_flag` cell (`SIMULATED`). |
| Customization | Full programmatic control over types, JSON schema, and error handling | Constrained by nested spreadsheet formula syntax | Python easily distinguishes `bool` from `int` (`isinstance(days, bool)`) and catches `OSError`; Google Sheets required 7 nested `IF` clauses in `G2`. |
| Maintainability | Modular 3-file separation (`validation.py`, `logic.py`, `output.py`) with line-level diffs | Single monolithic formula string duplicated down rows | Git diffs in §6.3–§6.4 show exact 3-line patches; editing a rule in Sheets requires updating formulas and re-dragging across all rows. |
| Security controls | Explicit type checks, safe JSON serialization, `try/except OSError`, no formula execution | Susceptible to spreadsheet formula injection (`=`) if unescaped | Verified in §7.2: Python treats `=SUM(1,1)` in `request_id` as a plain string, whereas Sheets evaluates leading `=` characters as formulas. |
| Portability / versioning | Plain-text `.py` files tracked natively in Git with `git diff` | Binary `.xlsx` export in `lowcode/` with opaque XML diffs | `code/*.py` produces readable line diffs in Git; Google Sheets logic lives in cloud cells and exports as `.xlsx`. |
| Cost | $0 (Python 3.12 open-source runtime) | $0 (free Google account) | Both versions ran completely free on local/free-tier tools (`§1`, `§4.1`). |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

For the Lab Equipment Loan Checker, I select the **code-based** Python implementation. In §5, it achieved `8/8` real test passes including genuine storage failure handling (`T8`), whereas Google Sheets achieved `7/8` and had to simulate storage failure (`§4.4`). Furthermore, the code-based version cleanly separates validation, core rules, and output (`§3.1`), tracks every rule change via human-readable `git diff` (`§6.3–§6.4`), and avoids spreadsheet formula injection risks (`§7.2`) while maintaining identical zero monetary cost.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | 1) Whitespace-only `request_id` (`"   "`) passed initial truthiness check and uppercase `item` (`"Laptop"`) failed case-sensitive lookup in `code/validation.py`. 2) `save_audit_log` in `code/output.py` raised uncaught `OSError` on invalid file paths. |
| Fixes | 1) Normalized `request_id` with `.strip()` and `item` with `.strip().lower()` in `code/validation.py` (`§6.3`). 2) Added `try/except OSError` returning `(False, "LOG_WRITE_ERROR: ...")` in `code/output.py` (`§6.4`). |
| Remaining limitations | Active loan IDs (`active_ids`) are passed in memory/CLI rather than persisted in an ACID database; no automated `unittest` file is bundled inside `code/`. |
| Residual security risks | `save_audit_log` still accepts an arbitrary `filepath` string if a future caller exposes that parameter to untrusted input (Finding #3, `plausible`). |

### 9.2 Release decision

**Decision:** Ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

The code-based implementation is **Ready** for controlled laboratory use because all eight contract test cases (`T1–T8`) pass (`8/8` in §5), both confirmed defects from the read-only review (`Finding #1` in `code/validation.py` and `Finding #2` in `code/output.py`) have been fixed with verified diffs and re-tests (`§6.3–§6.4`), and dynamic security checks (`§7.3`) confirmed safe handling of malformed and hostile CLI inputs.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

Gemini (`Gemini 3 Pro`) was useful for quickly scaffolding the three-module Python layout and spotting two genuine edge-case defects during the read-only review: whitespace-only `request_id` values passing `if not req_id:` in `code/validation.py` (Finding #1) and uncaught `OSError` exceptions in `code/output.py:save_audit_log` (Finding #2). However, the assistant was not infallible. During initial code generation, it omitted an explicit guard against Python booleans (`days: true`), which I caught and fixed because `isinstance(True, int)` evaluates to `True`. During the review, it also flagged in-place mutation of `active_ids` in `code/logic.py` (Finding #5), which I marked `unsupported` after checking the §2.3 contract because updating active state on approval is intended behavior. I personally wrote the eight test cases before coding, built and verified every Google Sheets formula cell, ran every CLI re-test, and checked `git status` after the review to ensure no automatic file edits occurred.

**Next improvement:** Add a persistent SQLite storage adapter behind `logic.py` along with an automated `unittest` suite in `code/tests/` so active loan IDs survive across CLI runs and regressions are caught automatically.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini (web), 2026-12-09 |
| Exact model | Gemini 3 Pro |
| Prompt (summary) | Asked for a modular Python CLI implementation of the Lab Equipment Loan Checker separating `validation.py`, `logic.py`, `output.py`, and `app.py` strictly following the §2.3 contract. |
| Output I used | Initial structure and function signatures for `validate_request`, `evaluate_loan`, `format_result`, and CLI argument parsing in `app.py`. |
| Problems I found in it | Did not reject boolean values (`days: true`) as invalid integers and did not normalize whitespace/case in `validation.py`. |
| Changes I made | Added `isinstance(days, bool)` rejection, added `.strip()` / `.lower()` normalization, and verified all 8 test cases (`T1–T8`). |
| Verification sources | Executed `T1–T8` via `python app.py` in terminal (`evidence/code-demo.png`) and cross-checked against §2.3 contract. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Gemini (web), 2026-12-09 |
| Exact model | Gemini 3 Pro |
| Prompt (summary) | Requested a read-only code review of all four Python files across correctness, security, maintainability, testing, and failure handling without modifying any files. |
| Output I used | Five candidate review findings listed in §6.1 (`Finding #1` through `Finding #5`). |
| Problems I found in it | Finding #5 mischaracterized intentional `active_ids` state updates as a maintainability defect; Finding #3 was plausible only for hypothetical future callers. |
| Changes I made | Verified each finding against source lines and runtime commands, fixed confirmed Findings #1 and #2 (`§6.3–§6.4`), and re-tested both fixes. |
| Verification sources | `git status`, `git diff`, `code/validation.py`, `code/output.py`, and terminal re-test runs recorded in §6.3 and §6.4. |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 22 checks pass (`22 PASS · 0 FAIL · 0 ERROR`). |