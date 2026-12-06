# AGENTS.md — Expense Splitter CLI

## Purpose
`expense-splitter` is a lightweight Python CLI utility that calculates individual participant shares for shared expenses (`equal`, `weighted`, `percentage`) and exports plain-text summaries.

## Architecture
- `main.py` — CLI entry point demonstrating expense calculation and summary export.
- `splitter.py` — Core splitting strategies (`EqualSplitStrategy`, `WeightedSplitStrategy`, `PercentageSplitStrategy`), dispatcher `calculate_shares()`, and `export_summary()`.
- `tests/test_splitter.py` — `unittest` suite verifying splitting rules, validation errors, and security boundaries.

## Setup
- Requires Python 3.10+ (standard library only; no third-party dependencies).
- Run from `sis-05/project/` without external package installation.

## Safe commands
- Run tests: `python -m unittest discover -s tests -v`
- Run CLI demo: `python main.py`
- Syntax / bytecode check: `python -m py_compile main.py splitter.py`

## Coding conventions
- Follow PEP 8 naming (`snake_case` for functions/variables, `PascalCase` for strategy classes) and include docstrings on public functions.
- Keep deterministic calculation logic pure and separated from file I/O (`export_summary`).
- Never use dynamic code evaluation (`eval`, `exec`) on user-supplied strings.

## Test expectations
- Every change to `splitter.py` or `main.py` must pass `python -m unittest discover -s tests -v` with zero errors.
- Bug fixes and security mitigations require a unit test named after the risk ID (e.g., `test_R1_*`) that fails before the fix and passes after.

## Forbidden actions
1. **Secrets:** Never read, print, generate, or commit API keys, tokens, passwords, `.env` files, or real personal data.
2. **Production deploys:** Never deploy, publish packages, or push directly to `main` or external servers.
3. **Destructive commands:** Never run `rm -rf`, `git reset --hard`, `git push --force`, or delete files outside `sis-05/project/exports/`.
4. **Unreviewed dependency changes:** Never install third-party packages, modify `requirements.txt`/`pyproject.toml`, or vendor external libraries without explicit human approval.