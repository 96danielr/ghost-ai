# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Foundations — design system and UI primitives.

## Current Goal

- Move on to authentication and the project data model (sign-in, route protection, project creation/ownership).

## Completed

- `context/feature-specs/01-design-system.md` — shadcn/ui configured (Tailwind v4 + new-york style); `Button`, `Card`, `Dialog`, `Input`, `Tabs`, `Textarea`, `ScrollArea` added under `components/ui/*`; `lucide-react` installed; `lib/utils.ts` exports `cn()`; dark-theme tokens from `ui-context.md` materialized in `app/globals.css` via `@theme inline` (including shadcn token bridge so primitives render against the project palette); `app/layout.tsx` body now applies `bg-base text-copy-primary`; typecheck + `next build` pass clean (routes `/` and `/_not-found` generated).

## In Progress

- None.

## Next Up

- Authentication and project model (per `context/project-overview.md` and `context/architecture-context.md` — Clerk sign-in, route protection, Prisma project schema with ownership/collaborators, project list/workspace navigation).

## Open Questions

- None.

## Architecture Decisions

- `lib/utils.ts` is TypeScript (not `.js` as the spec literally says) to conform to `code-standards.md` (TypeScript strict throughout) and shadcn's TypeScript-project convention. Treated the `.js` in the spec as a typo, consistent with other typos in the same spec (`lucid-react`, `fils`, `mach`).
- The design system feature owns materializing the dark-theme tokens from `ui-context.md` into `app/globals.css`. The spec says "match the existing dark theme in globals.css" but the file only contained `@import "tailwindcss";` — so this feature was the natural home for those tokens.
- Tokens are exposed to Tailwind v4 via `@theme inline` so utilities like `bg-base`, `text-copy-primary`, `border-surface-border`, `text-brand`, and `bg-accent-dim` work without raw color classes. The same `@theme inline` block also bridges the shadcn token names (`--color-background`, `--color-foreground`, `--color-primary`, etc.) onto the project palette so `components/ui/*` files (which reference shadcn token names like `bg-primary`) render against the Ghost AI dark theme out of the box.
- Tailwind v4 + shadcn animations: `tw-animate-css` (devDependency) replaces the old `tailwindcss-animate` plugin and is imported alongside Tailwind in `app/globals.css`.
- The shadcn CLI failed on Windows during init/add (npm `ERR_INVALID_ARG_TYPE` during package install cleanup); components were therefore written by hand in the canonical new-york style. `components.json` is still present so future `npx shadcn add <name>` invocations work once the CLI install issue is resolved.

## Session Notes

- Stack: Next.js 16.2.6 + React 19.2.4 + Tailwind v4 (PostCSS plugin `@tailwindcss/postcss`).
- Verification: `npx tsc --noEmit` clean; `next build` succeeds, routes `/` and `/_not-found` prerender as static.
- `components/ui/*` is treated as protected foundation (see `ai-workflow-rules.md`). Do not edit those files after generation.
- Body now applies `bg-base text-copy-primary` in `app/layout.tsx`; default `app/page.tsx` content was left untouched.
