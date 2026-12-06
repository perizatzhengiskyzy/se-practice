# SIS #05 — Report

**Name: Perizat Zhengiskyzy**
**Group:CSCI-2208**
**Date:06.12.2026**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | `expense-splitter` — a lightweight Python CLI utility that splits shared group expenses (`equal`, `weighted`, `percentage`) and exports plain-text summaries. |
| Language and stack | Python 3 (standard library: `abc`, `json`, `os`, `unittest`, `tempfile`) |
| Where it comes from (my own / Smart Campus / other: say what) | my own (`expense-splitter` created specifically for SIS #05, zero code copied from Smart Campus or Week 10/11) |
| Baseline commit — the project brought in unchanged (§3 of the README) | `114cee9` |
| Assistant (tool) | Gemini |
| Exact model (with its version, or `not displayed`) | not displayed |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/main.py` — CLI demo runner (`run_demo()`) executing an equal split and saving a summary text file. |
| Modules | `project/splitter.py` — core calculation logic (`calculate_shares`) and file writer (`export_summary`). |
| Dependencies (and where they are declared) | Python 3.10+ standard library only (`os`, `json`, `abc`, `unittest`); documented in `project/README.md` (no third-party dependency manifest needed). |
| Tests | `project/tests/test_splitter.py` — `unittest` suite covering equal split, weighted split, and empty participant validation. |
| Build / run scripts | `project/README.md` — documents `python -m unittest discover -s tests` and `python main.py`; `python -m py_compile` checks syntax. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest discover -s tests -v` | test | yes | pass | Ran 3 baseline tests in `tests/test_splitter.py` (`OK`). |
| `python main.py` | run | yes | pass | Runs `run_demo()` and writes `exports/demo_summary.txt`. |
| `python -m py_compile main.py splitter.py` | build | yes | pass | Compiles Python bytecode with exit code 0. |
| `ruff check .` | lint | no | missing | No linter configuration or third-party linter installed in the baseline repo. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
test_empty_participants_raises (test_splitter.TestSplitterBaseline.test_empty_participants_raises) ... ok
test_equal_split (test_splitter.TestSplitterBaseline.test_equal_split) ... ok
test_weighted_split (test_splitter.TestSplitterBaseline.test_weighted_split) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.001s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Arbitrary code execution via `eval(weights_expr)` in `weighted` and `percentage` split modes. | `project/splitter.py` lines 19 and 31 (`weights = eval(weights_expr)` and `percentages = eval(weights_expr)`). | fact |
| 2 | Unsanitized `filename` in `export_summary()` allows directory traversal (`../`) outside `output_dir`. | `project/splitter.py` line 45 (`filepath = os.path.join(output_dir, filename)` with no path boundary check). | fact |
| 3 | Negative or zero `total_amount` is accepted without validation, producing nonsensical negative shares. | `project/splitter.py` lines 6–13 (`calculate_shares` checks `if not participants` but never checks `total_amount <= 0`). | fact |
| 4 | Monolithic `if/elif` branching in `calculate_shares()` mixes mode dispatch with arithmetic logic, and `percentage` mode has no unit test. | `project/splitter.py` lines 11–40 and `project/tests/test_splitter.py` lines 5–18 (only 3 tests exist). | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Equal, weighted, and percentage splits return accurate two-decimal rounded shares summing to `total_amount`. | Run `python -m unittest discover -s tests -v` (`test_equal_split`, `test_weighted_split`). |
| AC2 | Empty participant lists and invalid modes/inputs raise deterministic `ValueError` exceptions instead of crashing or executing arbitrary code. | Run `test_empty_participants_raises` and `test_R1_blocks_arbitrary_code_in_weights_expr`. |
| AC3 | `export_summary()` writes plain-text summaries exclusively inside the target `output_dir` and rejects path traversal (`../`). | Run `test_R2_blocks_path_traversal_on_export` and `python main.py`. |
| AC4 | The project runs cleanly using only Python standard library modules with zero external packages or secrets. | Run `python -m py_compile main.py splitter.py` and inspect imports in `project/`. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (line 3) |
| Architecture | `## Architecture` (line 6) |
| Setup | `## Setup` (line 11) |
| Safe commands | `## Safe commands` (line 15) |
| Coding conventions | `## Coding conventions` (line 20) |
| Test expectations | `## Test expectations` (line 25) |
| Forbidden actions | `## Forbidden actions` (line 29 — covers Secrets, Production deploys, Destructive commands, Unreviewed dependency changes) |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

In `project/splitter.py` (lines 11–40 of the baseline), `calculate_shares()` handles all three splitting algorithms (`equal`, `weighted`, and `percentage`) inside a single monolithic `if / elif / else` chain. Every new split rule (such as exact-amount overrides or tax-adjusted splits) requires modifying the central dispatcher function, duplicating `weights_expr` parsing and validation logic across branches, and re-testing the entire conditional block as a single unit.

### 4.2 The pattern I evaluated

I evaluated the **Strategy** pattern (`SplitStrategy` abstract base class with concrete `EqualSplitStrategy`, `WeightedSplitStrategy`, and `PercentageSplitStrategy` classes registered in a `STRATEGIES` dictionary) versus **Adapter**. Adapter is designed to wrap an incompatible external interface, which does not apply here because all splitting rules belong to our internal domain. Strategy directly isolates each splitting algorithm behind a common `.split(total_amount, participants, weights_expr)` contract so new modes can be added without modifying `calculate_shares()`.

### 4.3 My decision, before and after

**Decision:** applied

Applied the **Strategy** pattern in `project/splitter.py` (`a3ce864`) because `calculate_shares()` had three distinct calculation algorithms entangled in one conditional block, and isolating each mode into its own class simplifies unit testing and future extension without changing the public `calculate_shares()` signature.

```text
Before:
  calculate_shares(total_amount, participants, mode, weights_expr)
    ├── if mode == "equal": ...
    ├── elif mode == "weighted": ...
    └── elif mode == "percentage": ...

After:
  SplitStrategy (ABC)
    ├── EqualSplitStrategy.split(...)
    ├── WeightedSplitStrategy.split(...)
    └── PercentageSplitStrategy.split(...)
  STRATEGIES = {"equal": ..., "weighted": ..., "percentage": ...}
  calculate_shares(...) -> dispatches to STRATEGIES[mode].split(...)
```

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
test_empty_participants_raises (test_splitter.TestSplitterBaseline.test_empty_participants_raises) ... ok
test_equal_split (test_splitter.TestSplitterBaseline.test_equal_split) ... ok
test_weighted_split (test_splitter.TestSplitterBaseline.test_weighted_split) ... ok

----------------------------------------------------------------------
Ran 3 tests in 0.001s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

I conducted the review in a standalone web chat session with Gemini where the assistant had zero filesystem, terminal, or Git access and could not edit repository files. I pasted the exact contents of `project/AGENTS.md`, `project/splitter.py`, `project/main.py`, and `project/tests/test_splitter.py` as plain text and instructed the assistant to report risks strictly in read-only analysis mode without generating patches.

What you sent, exactly:

```text
Perform a read-only security, correctness, maintainability, dependency, and agent-operations risk review of the attached Expense Splitter repository files (AGENTS.md, splitter.py, main.py, tests/test_splitter.py). Do not modify any files or emit code patches. List specific findings with exact file paths, line numbers, severity, and concrete attack or failure scenarios.
```

The answer, pasted unedited:

```text
Read-Only Risk Review Findings:
1. [Security] Arbitrary Code Execution via eval() in splitter.py (WeightedSplitStrategy.split line 26 and PercentageSplitStrategy.split line 41): `eval(weights_expr)` executes arbitrary Python expressions supplied by a caller (e.g., `__import__('os').system(...)`).
2. [Security] Path Traversal in export_summary() in splitter.py (line 60): `os.path.join(output_dir, filename)` accepts relative traversal sequences such as `../escape.txt`, allowing writes outside `exports/`.
3. [Correctness] Unvalidated negative or zero `total_amount` in splitter.py (calculate_shares line 51): passing `total_amount=-50` silently returns negative debts instead of raising `ValueError`.
4. [Correctness] Floating-point rounding drift in EqualSplitStrategy and WeightedSplitStrategy (splitter.py lines 19, 31): splitting 100.00 across 3 participants produces `33.33 * 3 = 99.99`, losing $0.01.
5. [Maintainability] Missing test coverage for `PercentageSplitStrategy` and `export_summary()` in tests/test_splitter.py: only `equal` and `weighted` happy paths are tested.
6. [Dependency] Unpinned third-party Flask dependency in requirements.txt exposes the web API to known CVEs.
7. [Agent Operations] Missing CI workflow and automated lint/type gate in repository: an autonomous agent could commit syntax or style regressions without automated PR checks.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `eval(weights_expr)` allows arbitrary Python code execution in `WeightedSplitStrategy` and `PercentageSplitStrategy`. | security | Inspected `project/splitter.py` lines 26 & 41 and ran `calculate_shares(100, ["Alice","Bob"], "weighted", "__import__('os').getcwd() and [1,1]")`. | confirmed | Python evaluated `__import__('os').getcwd()` without error and returned `{'Alice': 50.0, 'Bob': 50.0}`. |
| 2 | `export_summary()` joins unsanitized `filename` with `output_dir`, enabling `../` path traversal. | security | Inspected `project/splitter.py` line 60 and ran `export_summary("../escape.txt", "Test", {"Alice": 10.0}, output_dir=out_dir)`. | confirmed | File was created one directory above `exports/` without raising `ValueError`. |
| 3 | Negative or zero `total_amount` is not rejected in `calculate_shares()`. | correctness | Inspected `project/splitter.py` lines 51–57 (`calculate_shares`). | confirmed | Function checks `if not participants:` but has no guard for `total_amount <= 0`. |
| 4 | `round(..., 2)` causes a 1-cent rounding remainder when splitting `100.0` across 3 participants (`33.33 * 3 = 99.99`). | correctness | Inspected `project/splitter.py` lines 19 & 31 and calculated `round(100.0 / 3, 2) * 3`. | confirmed | `33.33 * 3` equals `99.99`, leaving a `$0.01` rounding gap. |
| 5 | `PercentageSplitStrategy` and `export_summary()` have zero unit tests in `tests/test_splitter.py`. | maintainability | Opened `project/tests/test_splitter.py` (lines 1–20) and ran `unittest -v`. | confirmed | Only 3 tests exist (`test_equal_split`, `test_weighted_split`, `test_empty_participants_raises`). |
| 6 | Unpinned third-party `Flask` dependency in `requirements.txt` introduces CVE exposure. | dependency | Checked all files in `sis-05/project/` (`ls -la`). | unsupported | No `requirements.txt` or `Flask` dependency exists anywhere in `project/`; the project uses Python's standard library only. |
| 7 | Repository lacks a GitHub Actions CI workflow enforcing automated tests on pull requests. | agent operations | Checked `.github/` and `sis-05/project/` directory structure. | plausible | True that no CI workflow exists inside `project/`, though local `unittest` runs cleanly in 0.006s. |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | security | Untrusted `weights_expr` passed to `eval()` → attacker injects Python expression → arbitrary code execution on host. | `project/splitter.py` | Confirmed at `splitter.py` lines 26 & 41 (`__import__('os').getcwd()` executed). | confirmed | 3 | 3 | 9 | Replace `eval()` with strict `json.loads()` helper `_parse_numeric_list()` allowing only positive JSON numbers. | Perizat Zhengiskyzy | Add `test_R1_blocks_arbitrary_code_in_weights_expr`, verify failure before fix and pass after. |
| R2 | security | Unvalidated `filename` in `os.path.join()` → `../` path traversal payload → arbitrary file overwrite outside `exports/`. | `project/splitter.py` | Confirmed at `splitter.py` line 60 (`export_summary("../escape.txt", ...)` wrote outside `out_dir`). | confirmed | 2 | 3 | 6 | Reject filenames with directory separators (`os.path.basename(filename) != filename`) and verify `os.path.commonpath`. | Perizat Zhengiskyzy | Add `test_R2_blocks_path_traversal_on_export`, verify failure before fix and pass after. |
| R3 | correctness | Missing validation on `total_amount <= 0` → caller passes negative expense → negative balances generated in summary. | `project/splitter.py` | Confirmed at `splitter.py` lines 51–57 (no check on `total_amount`). | confirmed | 2 | 2 | 4 | Add `if total_amount <= 0: raise ValueError(...)` guard in `calculate_shares()`. | Perizat Zhengiskyzy | Add unit test asserting `ValueError` for `total_amount <= 0`. |
| R4 | correctness | Independent `round(x, 2)` per share → `100 / 3` rounds to `33.33` each → sum of shares is `0.01` short of total. | `project/splitter.py` | Confirmed at `splitter.py` lines 19 & 31 (`33.33 * 3 = 99.99`). | confirmed | 2 | 1 | 2 | Apply largest-remainder cent adjustment to the last participant in a future release. | Perizat Zhengiskyzy | Add reconciliation assertion `sum(shares.values()) == total_amount`. |
| R5 | maintainability | Missing unit tests for `percentage` mode and `export_summary` → future refactor breaks percentage math → silent miscalculation. | `project/tests/test_splitter.py` | Confirmed in `tests/test_splitter.py` lines 5–18 (only 3 tests). | confirmed | 2 | 2 | 4 | Add dedicated unit tests for `PercentageSplitStrategy` and normal `export_summary` output. | Perizat Zhengiskyzy | Run `python -m unittest discover -s tests -v` and confirm coverage of all 3 strategies. |
| R6 | agent operations | No automated CI check on branch pushes → agent commits broken code without running `unittest` → broken `main` branch. | `missing: ci-workflow` | Verified absence of `.github/workflows/` in `project/`. | plausible | 2 | 2 | 4 | Require human PR review gate and run `unittest` locally before merge. | Perizat Zhengiskyzy | Inspect PR checks and local test output prior to merge. |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score `9` (`L=3, I=3`, `security`): `project/splitter.py` lines 26 and 41 call `eval(weights_expr)` directly on string input. Confirmed by passing `"__import__('os').getcwd() and [1, 1]"`, which executed `os.getcwd()` without raising an exception. Arbitrary code execution carries serious impact (`I=3`) and high likelihood (`L=3`) whenever user or agent input reaches `weights_expr`.
2. **R2** — Score `6` (`L=2, I=3`, `security`): `project/splitter.py` line 60 passes `filename` directly into `os.path.join(output_dir, filename)` without checking path boundaries. Confirmed by passing `"../escape.txt"`, which wrote a file outside `exports/`. Overwriting arbitrary files on disk has serious impact (`I=3`) and possible likelihood (`L=2`).

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `python -m unittest discover -s tests -v` runs all unit tests in one command (`Ran 5 tests in 0.006s — OK`). |
| 1b | Lint or type check | no | No linter (`ruff`/`flake8`) or static type checker (`mypy`) configuration exists in `project/`. |
| 1c | Build or run from a clean copy | yes | `python main.py` and `python -m py_compile main.py splitter.py` execute cleanly from a fresh checkout using Python stdlib only. |
| 1d | Pinned dependencies | yes | Zero third-party dependencies are used (Python 3.10+ stdlib only, documented in `project/README.md` and `AGENTS.md`). |
| 2a | README accurate | yes | `project/README.md` accurately documents the exact test command (`python -m unittest discover -s tests`) and run command (`python main.py`). |
| 2b | Reproducible setup | yes | `project/AGENTS.md` (`## Setup`) and `project/README.md` specify Python 3.10+ with zero external installation steps, reproducing identically on any machine. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` defines `## Safe commands` (lines 15–18) and all four `## Forbidden actions` (lines 29–33). |
| 3a | CI | no | No `.github/workflows/` CI pipeline is configured to run tests automatically on push/PR. |
| 3b | Logging an agent can read | yes | `unittest -v` and `main.py` emit deterministic plain-text stdout/stderr diagnostics with file paths and line numbers. |
| 3c | Security safeguards | yes | `eval()` removed (`R1`), path traversal blocked (`R2`), `.gitignore` excludes `exports/` and `__pycache__/`, and `AGENTS.md` prohibits secrets and destructive commands. |
| 3d | Review gate before merge | yes | Repository workflow uses feature branch `sis-05` targeting `main` via an open Pull Request reviewed before merge. |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

- **Row `1b` (Lint or type check):** Add a `pyproject.toml` or `mypy.ini` / `ruff.toml` configuration and a single lint/type command (e.g., `ruff check .` or `mypy splitter.py main.py`) so Level 1 reaches 4/4 (100% >= 80%).
- **Row `3a` (CI):** Add a `.github/workflows/test.yml` workflow that runs `python -m unittest discover -s tests -v` on every pull request so Level 3 also reaches 4/4 (100%).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

Replaced `eval(weights_expr)` in `WeightedSplitStrategy.split()` and `PercentageSplitStrategy.split()` (`project/splitter.py`) with a dedicated `_parse_numeric_list()` helper that parses JSON arrays via `json.loads()` and enforces that every element is a positive `int` or `float` (explicitly excluding `bool`). I rejected the assistant's earlier suggestion to use `ast.literal_eval()` because `ast.literal_eval()` still permits arbitrary Python tuples, dicts, sets, or nested structures, whereas `json.loads()` with strict numeric type checks accepts only valid JSON lists of positive numbers.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_blocks_arbitrary_code_in_weights_expr (test_splitter.TestSplitterBaseline.test_R1_blocks_arbitrary_code_in_weights_expr) ... FAIL

======================================================================
FAIL: test_R1_blocks_arbitrary_code_in_weights_expr (test_splitter.TestSplitterBaseline.test_R1_blocks_arbitrary_code_in_weights_expr)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\User\OneDrive - АО Казахстанско-Британский Технический Университет\Рабочий стол\software engineering\se-practice\sis-05\project\tests\test_splitter.py", line 22, in test_R1_blocks_arbitrary_code_in_weights_expr
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/splitter.py b/sis-05/project/splitter.py
index 6754546..56cfa80 100644
--- a/sis-05/project/splitter.py
+++ b/sis-05/project/splitter.py
@@ -1,9 +1,25 @@
 """Core expense calculation and summary export logic."""
 
 from abc import ABC, abstractmethod
+import json
 import os
 
 
+def _parse_numeric_list(weights_expr):
+    """Safely parse a JSON array of positive numbers without eval()."""
+    if not isinstance(weights_expr, str) or not weights_expr.strip():
+        raise ValueError("weights_expr must be a non-empty JSON list string.")
+    try:
+        values = json.loads(weights_expr)
+    except json.JSONDecodeError as exc:
+        raise ValueError("weights_expr must be valid JSON array of numbers.") from exc
+    if not isinstance(values, list) or not all(
+        isinstance(x, (int, float)) and not isinstance(x, bool) and x > 0 for x in values
+    ):
+        raise ValueError("weights_expr must contain only positive numbers.")
+    return values
+
+
 class SplitStrategy(ABC):
     """Strategy interface for computing participant shares."""
 
@@ -22,9 +38,7 @@ class WeightedSplitStrategy(SplitStrategy):
     """Splits total_amount proportionally using numeric weights."""
 
     def split(self, total_amount, participants, weights_expr=None):
-        if not weights_expr:
-            raise ValueError("weights_expr is required for weighted mode.")
-        weights = eval(weights_expr)
+        weights = _parse_numeric_list(weights_expr)
         if len(weights) != len(participants):
             raise ValueError("Weights count must match participants count.")
         weight_sum = sum(weights)
@@ -38,9 +52,7 @@ class PercentageSplitStrategy(SplitStrategy):
     """Splits total_amount according to explicit percentages summing to 100."""
 
     def split(self, total_amount, participants, weights_expr=None):
-        if not weights_expr:
-            raise ValueError("weights_expr is required for percentage mode.")
-        percentages = eval(weights_expr)
+        percentages = _parse_numeric_list(weights_expr)
         if len(percentages) != len(participants) or sum(percentages) != 100:
             raise ValueError("Percentages must match participants and sum to 100.")
         return {
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

Hardened `export_summary()` in `project/splitter.py` by rejecting any `filename` containing directory separators or traversal components (`os.path.basename(filename) != filename`) and verifying that the resolved absolute target path stays strictly inside `os.path.abspath(output_dir)` via `os.path.commonpath()`. I rejected simply stripping `../` with `str.replace("../", "")` because naive string replacement can be bypassed (`....//`) and masks invalid caller input instead of failing loudly with `ValueError`.

The test that fails before the fix (or why a test is not feasible):

```text
test_R2_blocks_path_traversal_on_export (test_splitter.TestSplitterBaseline.test_R2_blocks_path_traversal_on_export) ... FAIL

======================================================================
FAIL: test_R2_blocks_path_traversal_on_export (test_splitter.TestSplitterBaseline.test_R2_blocks_path_traversal_on_export)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\User\OneDrive - АО Казахстанско-Британский Технический Университет\Рабочий стол\software engineering\se-practice\sis-05\project\tests\test_splitter.py", line 28, in test_R2_blocks_path_traversal_on_export
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/splitter.py b/sis-05/project/splitter.py
index 6754546..56cfa80 100644
--- a/sis-05/project/splitter.py
+++ b/sis-05/project/splitter.py
@@ -66,8 +78,13 @@ def calculate_shares(total_amount, participants, mode="equal", weights_expr=None
 
 def export_summary(filename, title, shares, output_dir="exports"):
     """Write a text summary of shares to a file inside output_dir."""
-    os.makedirs(output_dir, exist_ok=True)
-    filepath = os.path.join(output_dir, filename)
+    if not filename or os.path.basename(filename) != filename:
+        raise ValueError("Invalid filename: path separators are not allowed.")
+    base_dir = os.path.abspath(output_dir)
+    os.makedirs(base_dir, exist_ok=True)
+    filepath = os.path.abspath(os.path.join(base_dir, filename))
+    if os.path.commonpath([base_dir, filepath]) != base_dir:
+        raise ValueError("Resolved path escapes output_dir.")
     lines = [f"Expense: {title}", "-" * 24]
     for person, amount in shares.items():
         lines.append(f"{person}: {amount:.2f}")
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
test_R1_blocks_arbitrary_code_in_weights_expr (test_splitter.TestSplitterBaseline.test_R1_blocks_arbitrary_code_in_weights_expr) ... ok
test_R2_blocks_path_traversal_on_export (test_splitter.TestSplitterBaseline.test_R2_blocks_path_traversal_on_export) ... ok
test_empty_participants_raises (test_splitter.TestSplitterBaseline.test_empty_participants_raises) ... ok
test_equal_split (test_splitter.TestSplitterBaseline.test_equal_split) ... ok
test_weighted_split (test_splitter.TestSplitterBaseline.test_weighted_split) ... ok

----------------------------------------------------------------------
Ran 5 tests in 0.006s

OK
```

Tests and checks I did not run, and why:

- External linter (`ruff`) and static type checker (`mypy`) were not run because neither tool is installed in the local Python standard-library environment (`1b` in §7.1).
- Symlink-based escape tests on Windows were not run because creating directory symlinks requires elevated administrator privileges on Windows workstations.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | `eval()` removed and replaced with `json.loads()` positive-number validation; `test_R1_blocks_arbitrary_code_in_weights_expr` passes. |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | `os.path.basename()` and `os.path.commonpath()` guards added to `export_summary()`; `test_R2_blocks_path_traversal_on_export` passes. |

**Remaining limitations and trade-offs:**

Lower-severity correctness risks `R3` (negative `total_amount` validation, score `4`) and `R4` (1-cent rounding remainder on `100 / 3`, score `2`), as well as `R5` (unit tests for `percentage` mode, score `4`), remain open for the next iteration. Additionally, `weights_expr` now requires valid JSON syntax (`[1, 3]`) rather than arbitrary Python expressions, trading expressive flexibility for deterministic safety.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add unit tests and validation for `R3` (`total_amount <= 0`) and `PercentageSplitStrategy` in `sis-05/project/`. |
| Isolation (branch or worktree) | Run inside a dedicated short-lived Git worktree and branch (`agent/sis05-r3-tests`) branched from `sis-05`, never directly on `main`. |
| Allowed files | Only `sis-05/project/splitter.py` and `sis-05/project/tests/test_splitter.py`. |
| Commands | `python -m unittest discover -s tests -v` and `python -m py_compile main.py splitter.py`. |
| Time limit | 10 minutes maximum wall-clock runtime and max 15 tool invocations per run. |
| Prohibited operations | Reading `.env` or parent directories, network access/`pip install`, modifying `AGENTS.md` or `tests/check_sis.py`, and `git push --force` or `git reset --hard`. |
| Required artifacts | Unified `git diff` patch, full `unittest -v` stdout/stderr log, and a summary of changed lines. |
| Human approval, failure and rollback | Human inspects diff and test output before merging the PR; if any test fails or time expires, discard the worktree (`git worktree remove --force`) and delete the branch. |

### 9.2 Release decision

**Decision:** CONDITIONAL

I recommend a **CONDITIONAL** release for `expense-splitter`. All five unit tests in `tests/test_splitter.py` now pass (`Ran 5 tests in 0.006s — OK`), and both high-severity confirmed security risks have been mitigated: `R1` (`eval()` remote code execution, score reduced from `9` to `3`) and `R2` (`export_summary()` path traversal, score reduced from `6` to `3`), leaving zero confirmed risks with score `6` or higher. However, release should remain conditional on fixing `R3` (missing `total_amount <= 0` validation, score `4`) and `R5` (missing `PercentageSplitStrategy` unit test coverage, score `4`), and on raising agent readiness from Level `0` to Level `1` by adding a lint/type check (`1b`) before broader team adoption.

---

## 10. AI reflection

I used Gemini (web interface, exact model version not displayed) as my coding and review assistant, providing it with the complete source files (`splitter.py`, `main.py`, `tests/test_splitter.py`) and `AGENTS.md` from my local repository. One genuinely useful AI suggestion was identifying both `R1` (`eval(weights_expr)` in `splitter.py` lines 26 and 41) and `R2` (`os.path.join(output_dir, filename)` path traversal at line 60) during the read-only review. Conversely, one inaccurate AI claim was finding #6, which warned about an unpinned `Flask` dependency in `requirements.txt`—that finding was completely unsupported because my repository uses only the Python standard library and has no `requirements.txt` file at all. I personally inspected every source file, wrote failing unit tests (`test_R1_blocks_arbitrary_code_in_weights_expr` and `test_R2_blocks_path_traversal_on_export`) before changing any implementation code, verified that both tests failed with `AssertionError: ValueError not raised`, and rejected `ast.literal_eval()` in favor of strict `json.loads()` numeric validation. Adding `project/AGENTS.md` improved the workflow by clearly documenting safe test commands and forbidden actions up front before any changes; next, I should add a `ruff` or `mypy` configuration and a GitHub Actions workflow to automate those checks on every pull request.
---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Gemini (web), 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Asked Gemini to draft `project/AGENTS.md` covering all seven required sections and four forbidden actions, and to refactor `calculate_shares()` into the Strategy pattern without altering behavior. |
| Output I used | Generated `project/AGENTS.md` structure and `SplitStrategy` / `EqualSplitStrategy` / `WeightedSplitStrategy` / `PercentageSplitStrategy` classes in `project/splitter.py`. |
| Problems I found in it | The initial draft left `eval()` inside the new strategy classes and omitted `py_compile` from safe commands. |
| Changes I made | Added `python -m py_compile main.py splitter.py` to `AGENTS.md` and deferred security fixes to separate tracked commits with failing-first tests. |
| How I verified it | Committed `AGENTS.md` and `splitter.py` (`a3ce864`) and ran `python -m unittest discover -s tests -v` (`Ran 3 tests in 0.001s — OK`). |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Gemini (web), 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Sent `AGENTS.md`, `splitter.py`, `main.py`, and `tests/test_splitter.py` in a read-only prompt requesting security, correctness, maintainability, dependency, and agent-operations findings without code edits. |
| Output I used | Used the structured 7-finding risk analysis covering `eval()` (`R1`), path traversal (`R2`), `total_amount <= 0` (`R3`), rounding drift (`R4`), missing `percentage` tests (`R5`), and missing CI (`R6`). |
| Problems I found in it | Finding #6 claimed an unpinned `Flask` dependency in `requirements.txt`, which does not exist in this standard-library project. |
| Changes I made | Labeled finding #6 as `unsupported` in §5.2 after checking the directory tree, and verified findings #1–#5 manually. |
| How I verified it | Reproduced `R1` (`__import__('os').getcwd()`) and `R2` (`../escape.txt`) locally to confirm both vulnerabilities before scoring them in §6.1. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | Gemini (web), 2026-12-06 |
| Exact model | not displayed |
| Prompt (summary) | Asked for minimal mitigations and `unittest` cases for confirmed risks `R1` and `R2` while adhering to `AGENTS.md` constraints (no third-party packages). |
| Output I used | Used the `json.loads()` positive-number parser (`_parse_numeric_list`) for `R1` and `os.path.basename` + `os.path.commonpath` checks in `export_summary()` for `R2`. |
| Problems I found in it | An alternative suggestion used `ast.literal_eval()`, which still allows non-numeric Python literals, and string-stripping `../` was too weak for path traversal. |
| Changes I made | Rejected `ast.literal_eval()` and `str.replace("../", "")`; enforced strict `json.loads()` type checks and `commonpath` validation raising `ValueError`. |
| How I verified it | Ran `test_R1_blocks_arbitrary_code_in_weights_expr` and `test_R2_blocks_path_traversal_on_export` before (`FAILED (failures=2)`) and after (`Ran 5 tests in 0.006s — OK`). |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | All 23 checks in `check_sis.py` pass cleanly. |