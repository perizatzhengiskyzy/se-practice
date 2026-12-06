# AI Usage Disclosure — Week 12

- **AI Tool & Model:** Gemini (web interface, version not displayed)
- **Where AI was used:**
  1. **Code-based implementation (`week-12/app/`):** Sent the deck's Prompt 1 to generate separated TypeScript modules (`src/validation.ts`, `src/booking.ts`, `src/App.tsx`, `src/index.css`) and unit tests `T1`–`T8` in `src/booking.test.ts`.
  2. **Low-code formulas (`Google Sheets`):** Assisted in translating the six contract rules into a nested localized spreadsheet formula (`ЕСЛИ`, `ВРЕМЗНАЧ`, `ТЕКСТ`) for cell `B16`.
  3. **Comparison analysis (`lab-report.md` §9.2):** Sent the deck's Prompt 2 with the contract, test results, effort timings, and security review to generate the structured comparison, then manually verified and labeled three claims in §9.3.
- **Human verification:**
  - Executed `npm test` (28 passing Vitest tests) and manually tested the running app at desktop and narrow (`375px`) widths.
  - Manually executed `T1`–`T8` in Google Sheets, verified formula cell references (`B11:C12`), and exported `lowcode/smart-campus-checker.xlsx`.
  - Performed manual XSS/DAST checks (`abc`, `-5`, `<img src=x onerror=alert(1)>`) and `npm audit` on my own builds and account.