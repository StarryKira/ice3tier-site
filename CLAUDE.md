# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

The project uses npm (`package-lock.json`).

```bash
npm run dev                          # dev server at http://localhost:3000
npm run build                        # production build, also type-checks
npm run lint                         # ESLint (flat config); it does not run as part of the build
npx eslint src/app/page.tsx          # lint a single file
npx next typegen && npx tsc --noEmit # type-check without building
```

`next typegen` has to come first on a clean checkout: `LayoutProps<"/">` in `src/app/layout.tsx` is a global type generated into `.next/types`, and both that directory and `next-env.d.ts` are gitignored.

No test framework is set up.

## Architecture

Next.js 16 App Router, React 19, Tailwind CSS v4, TypeScript in strict mode. `@/*` maps to `src/*`.

This is the website of [ice3tier](https://github.com/fuqiuluo/ice3tier), in Chinese: a home page whose parts are in `src/home/`, and `/download`. The product documentation is a separate site and does not belong here. Every external address and install command is in `src/links.ts`. Commands and quoted program output on the pages must match the released ice3tier.

The only data read is the latest release, in `src/release.ts`, cached with `'use cache'`. It returns null when GitHub does not answer, so a build never depends on it.

### Rendering and caching

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which changes how routes have to be written:

- Data fetching is dynamic by default. Cache explicitly with the `'use cache'` directive, paired with `cacheLife`. Wrap uncached or request-time reads in `<Suspense>` so the rest of the route can prerender as a static shell.
- Do not export the `runtime` route segment config; it is unsupported with Cache Components.
- Client-side navigation hides the previous route with React `<Activity>` instead of unmounting it, so component state (open dialogs, form inputs) persists when navigating back.
- `<Link>` prefetches only a shared per-route App Shell. Content that depends on `params` or `searchParams` loads after navigation unless the link sets `prefetch={true}`.

The matching docs in `node_modules/next/dist/docs/app/` are `getting-started/caching.md`, `guides/migrating-to-cache-components.md`, `guides/preserving-ui-state.md` and `guides/optimizing-prefetching.md`.

### Styling

Tailwind runs through the `@tailwindcss/turbopack` loader registered under `turbopack.rules` in `next.config.ts`. There is no PostCSS config and no `tailwind.config.*`. Do not build with `--webpack`: it succeeds without errors but ships the CSS with Tailwind uncompiled.

Theme tokens live in `src/app/globals.css`: CSS variables on `:root` whose `light-dark()` values cover both color schemes, then exposed as utilities (`bg-canvas`, `text-foreground`) by `@theme inline`. Add new tokens in both places. The colors are those of ice3cloud (`web/ui/src/entrance/look.css` in that repository) and have to stay the same. `browserslist` in `package.json` names browsers that know `light-dark()`.

`font-title`, for page and section titles, is a subset of Noto Serif SC that has only the letters in `art/titles.txt`. A title with a new character needs the subset made again, see README.md. Everything else uses system fonts.

The pictures in `src/shots/` are real screenshots of the web UI of ice3tier, by day and by night; `src/components/Shot.tsx` shows them. The table in `src/home/Connect.tsx` is the output of a command in the same network. Do not draw or invent either; README.md says how they are made.

The text of the home page says what somebody can do and what they need for it, in plain sentences like the ones a person would say. No slogans, no paired phrases, no numbers or quotes that cannot be checked.
