# Sermayem

Doner Sermaye Hesaplama Platformu -- Doktorlar Icin

## Why and who it is for

A doner sermaye (revolving fund) pool is shared by the doctors of a clinic group, so each doctor needs to know what a shift is worth after deductions and how the month adds up. Sermayem keeps that calculation in one place: a group holds the fund and its deduction rules, doctors book shifts from the group's shift list, and the app derives daily and monthly net earnings from them.

It is written for:

- **Doctors** who book shifts and follow their own daily and monthly earnings.
- **Head doctors and clinic administrators** who run a group, its members, its shifts and its deduction rules.

## Modules

- `apps/web` -- React frontend (doner sermaye calculator)
- `packages/shared` -- Shared types and utilities

## Tech Stack

- React 19 + TypeScript + Vite
- Firebase (Auth, Firestore)
- MUI components with framer-motion animations

## Status

The repository is an early working frontend, not a finished product.

Implemented in `apps/web`:

- Email/password and Google sign-in through Firebase Authentication; registration also sends an email verification and writes a user profile document to Firestore (`apps/web/src/firebase/auth.ts`, `apps/web/src/pages/Register.tsx`).
- Screens registered in `apps/web/src/routes/AppRoutes.tsx`: home, login, register, dashboard, profile, shift selection, daily earnings, monthly earnings, statistics, group overview, group settings, inbox, announcements, export and deduction management.
- Firestore services for users, groups, shifts, payments and announcements (`apps/web/src/services`).
- Role and title enums for `DOCTOR`, `HEAD_DOCTOR` and `ADMIN`, and deduction rules that can be a percentage or a fixed amount applied daily, monthly or yearly (`apps/web/src/types/enums.ts`).
- A statistics screen that exports its report as a JSON file (`apps/web/src/pages/Statistics.tsx`).

Known gaps, visible in the code:

- `packages/shared` is still a placeholder (`export {};` in `packages/shared/src/index.ts`).
- The PDF export screen only simulates a download; no file is produced (`apps/web/src/pages/ExportPage.tsx`).
- Deduction management starts from example rows held in component state rather than a persisted deduction collection (`apps/web/src/pages/DeductionManagement.tsx`).

## Development

```bash
cd apps/web
npm install
npm run dev
```

## License

MIT
