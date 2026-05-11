# Progress Tracker

Update this file whenever the current phase, active feature, or implementation state changes.

## Current Phase

- Editor chrome — base navbar and sidebar shell that frame every editor screen.

## Current Goal

- Land the reusable editor chrome (top navbar + project sidebar) so subsequent editor chapters can plug into a consistent frame.

## Completed

- `context/feature-specs/01-design-system.md` — shadcn/ui configured (Tailwind v4 + new-york style); `Button`, `Card`, `Dialog`, `Input`, `Tabs`, `Textarea`, `ScrollArea` added under `components/ui/*`; `lucide-react` installed; `lib/utils.ts` exports `cn()`; dark-theme tokens from `ui-context.md` materialized in `app/globals.css` via `@theme inline` (including shadcn token bridge so primitives render against the project palette); `app/layout.tsx` body now applies `bg-base text-copy-primary`; typecheck + `next build` pass clean (routes `/` and `/_not-found` generated).
- `context/feature-specs/02-editor.md` — editor chrome scaffolding:
  - `components/editor/editor-navbar.tsx` — fixed-height (`h-14`) top navbar, `grid-cols-[1fr_auto_1fr]` left/center/right layout, left section hosts a sidebar toggle button that swaps `PanelLeftOpenIcon` / `PanelLeftCloseIcon` based on `isSidebarOpen`, dark `bg-surface` with `border-b border-surface-border`. Props: `isSidebarOpen`, `onToggleSidebar`.
  - `components/editor/project-sidebar.tsx` — floating overlay panel (`fixed left-3 top-[4.25rem] bottom-3 w-80 z-40`) that slides in from the left via `translate-x` transition; semi-transparent `bg-surface/95 backdrop-blur-md` with `rounded-2xl border border-surface-border`. Header shows `Projects` title + close button. Body uses shadcn `Tabs` with `My Projects` / `Shared` triggers and an empty-state placeholder in each tab (feature icon + title + description). Bottom action row hosts a full-width `New Project` button with `PlusIcon`. Props: `isOpen`, `onClose`. Pointer events disabled while closed.
  - Dialog pattern verified in `components/ui/dialog.tsx`: `DialogTitle`, `DialogDescription`, `DialogFooter` exported and styled with `bg-elevated`, `text-copy-primary`, `border-surface-border`, `rounded-3xl` — all tokens sourced from `app/globals.css`. No dialog instances built yet, per spec.
  - Composed into a route: `app/editor/layout.tsx` is a `"use client"` layout that owns the `isSidebarOpen` state, renders `EditorNavbar` (with `toggleSidebar` callback) above `<main>{children}</main>`, and mounts `ProjectSidebar` (with `closeSidebar` callback) as a fixed overlay sibling so opening it does not push canvas content. `app/editor/page.tsx` is a placeholder canvas (`text-copy-muted` "Canvas placeholder") so the route renders something while the real canvas is unbuilt.
  - Verification: `npx tsc --noEmit` exits 0; `npx eslint .` exits 0; `npx next build` prerenders `/`, `/_not-found`, and `/editor` as static.

## In Progress

- None.

## Next Up

- Authentication and project model (per `context/project-overview.md` and `context/architecture-context.md` — Clerk sign-in, route protection, Prisma project schema with ownership/collaborators, project list/workspace navigation). The empty-state copy in `project-sidebar.tsx` will be replaced once real project data lands.

## Open Questions

- None.

## Architecture Decisions

- `lib/utils.ts` is TypeScript (not `.js` as the spec literally says) to conform to `code-standards.md` (TypeScript strict throughout) and shadcn's TypeScript-project convention. Treated the `.js` in the spec as a typo, consistent with other typos in the same spec (`lucid-react`, `fils`, `mach`).
- The design system feature owns materializing the dark-theme tokens from `ui-context.md` into `app/globals.css`. The spec says "match the existing dark theme in globals.css" but the file only contained `@import "tailwindcss";` — so this feature was the natural home for those tokens.
- Tokens are exposed to Tailwind v4 via `@theme inline` so utilities like `bg-base`, `text-copy-primary`, `border-surface-border`, `text-brand`, and `bg-accent-dim` work without raw color classes. The same `@theme inline` block also bridges the shadcn token names (`--color-background`, `--color-foreground`, `--color-primary`, etc.) onto the project palette so `components/ui/*` files (which reference shadcn token names like `bg-primary`) render against the Ghost AI dark theme out of the box.
- Tailwind v4 + shadcn animations: `tw-animate-css` (devDependency) replaces the old `tailwindcss-animate` plugin and is imported alongside Tailwind in `app/globals.css`.
- The shadcn CLI failed on Windows during init/add (npm `ERR_INVALID_ARG_TYPE` during package install cleanup); components were therefore written by hand in the canonical new-york style. `components.json` is still present so future `npx shadcn add <name>` invocations work once the CLI install issue is resolved.
- Editor chrome is split into two standalone client components (`editor-navbar.tsx`, `project-sidebar.tsx`) that own no state of their own — open/closed state lives in `app/editor/layout.tsx`, so the same toggle drives both. This keeps the sidebar reusable from any editor screen and keeps the navbar agnostic about *what* it toggles.
- `app/editor/layout.tsx` is itself the `"use client"` boundary (instead of an extra `EditorShell` wrapper). The layout file is small and only holds the toggle state + callbacks, so making it client doesn't move significant work to the client; the route's `page.tsx` (and any future child routes) remain server-rendered and stream through `children`.
- `ProjectSidebar` uses `position: fixed` instead of being placed in normal document flow so opening it does not push canvas content (per spec: "opening it should not push page content"). The closed state applies `pointer-events-none` alongside `translate-x` so the off-screen panel cannot intercept clicks from canvas elements behind it.
- Lucide icons are imported with the `Icon`-suffixed alias (`XIcon`, `PlusIcon`, `PanelLeftOpenIcon`, `PanelLeftCloseIcon`, `FolderOpenIcon`, `Users2Icon`) to match the existing convention in `components/ui/dialog.tsx`.

## Session Notes

- Stack: Next.js 16.2.6 + React 19.2.4 + Tailwind v4 (PostCSS plugin `@tailwindcss/postcss`).
- Verification: `npx tsc --noEmit` clean; `next build` succeeds, routes `/` and `/_not-found` prerender as static. Editor components compile clean and pass `npx eslint .`.
- `components/ui/*` is treated as protected foundation (see `ai-workflow-rules.md`). Do not edit those files after generation.
- Body now applies `bg-base text-copy-primary` in `app/layout.tsx`; default `app/page.tsx` content was left untouched.
- `EditorNavbar` and `ProjectSidebar` are mounted by `app/editor/layout.tsx`; the `/editor` route renders the navbar + a placeholder canvas, and toggling the navbar button slides the sidebar in/out without shifting page content.
