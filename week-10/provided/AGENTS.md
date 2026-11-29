# AGENTS.md — Smart Campus Room Availability Checker

Instructions for any coding agent working in this project. Read this file before you change
anything, and follow it over any general habit of yours.

## Project

A React + TypeScript page (Vite) that tells a student whether a single fictional campus room is free for a
requested time. The booking rule lives in `src/booking.ts` (`canBook`); the page is `src/App.tsx`;
the tests are in `src/booking.test.ts`.

Use only fictional room names and fictional timetable data; never use real student data or real KBTU portal schedules.

## Acceptance contract

- AC1 Reject start ≥ end and requests in the past.
- AC2 Enforce the maximum allowed duration (120 minutes).
- AC3 Reject a blocked room.
- AC4 Reject overlaps. A request that only touches a booking at an endpoint is allowed (not an overlap).
- AC5 Return Available / Unavailable without changing booking data.
- AC6 Preserve clear UI feedback on desktop and mobile.

## Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Tests: `npm test` (or `npx vitest run`)
- Build: `npm run build`

## You may

- Edit files inside `src/` when explicitly requested.
- Do not add external packages without approval.
- Do not add a login page, authentication, database, Supabase, or real secrets/credentials.

## Before you finish

- Run `npm test` and `npm run build` and confirm all tests pass before proposing acceptance.
- Never deploy or publish to Netlify, Vercel, or any external production environment.