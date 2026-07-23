# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Production build to dist/
npm run preview   # Serve the production build locally
npm run lint      # Run ESLint over the repo
```

There is no test runner configured. Verification is manual per the project spec: responsiveness (mobile/tablet/desktop), broken-link/anchor checks, and contact-form validation.

## What this project is

This is **NexusAcademy**, a static, responsive institutional/marketing website built to the Mexican **EC0727** standard. The full site (all ten sections) is implemented; `especificaciones_proyecto_web.md` remains the source of truth for requirements.

When building out the site, treat `especificaciones_proyecto_web.md` as the source of truth. Two hard requirements from it:

1. **10 required sections** must exist in the UI: Inicio/Home, Sobre Nosotros, Misión y Visión, Servicios/Productos, Clientes/Aliados, Galería/Portafolio, Testimonios, Formulario de Contacto, Redes Sociales, and Aviso de Privacidad/Términos.
2. **10 EC0727 markup elements** must all appear with semantic HTML: headings hierarchy, `<ol>`/`<ul>` lists, HTML5 sectioning (`section`/`header`/`main`/`footer`/`article`/`aside`), `<img>` with descriptive `alt`, iframes, internal + external hyperlinks (external links use `target="_blank" rel="noopener noreferrer"`), in-page anchors (`href="#..."`), data tables (`thead`/`tbody`/`th`/`td`), a validated contact form (`input`/`textarea`/`select`/`button`), and multimedia (`<video>` or embedded YouTube, plus a Google Maps iframe).

Styling uses **Tailwind CSS v4** (via the `@tailwindcss/vite` plugin) plus **shadcn/ui** (`components.json`, "radix" base, "nova" preset, JSX not TS). Style with utility classes and semantic theme tokens — `bg-background`, `text-foreground`, `text-muted-foreground`, `bg-card`, `border`, `bg-primary`, etc. — defined as CSS variables in `src/index.css`. Prefer these tokens over hardcoded colors (e.g. `gray-600`) so light/dark theming stays consistent. (`src/App.css` from the starter was removed.)

The visual theme is **math/engineering**: `--primary` is engineering blue, `body` has a subtle graph-paper grid background (blueprint feel), and `index.css` defines a `.formula` component class (mono, tinted pill) for inline formulas. There's a `--font-mono` token for technical/numeric text.

**shadcn/ui conventions:**
- The `@` import alias maps to `src/` (configured in `vite.config.js` and `jsconfig.json`). shadcn components import via `@/components/ui/...` and `@/lib/utils`.
- Primitives live in `src/components/ui/` (Button, Card, Input, Textarea, Label, Table so far). These are **generated/vendored** files — ESLint ignores the folder (`eslint.config.js`), so don't hand-edit them for style; re-generate or override via props/className.
- Add more with `npx shadcn@latest add <name>`.
- `Button` supports `asChild` (wrap an `<a>` for anchor links) and `size`/`variant` props; its default size is small, so use `size="lg"` for CTAs. `Card` is a plain `div` — it does **not** support `asChild`.
- The contact form keeps a **native `<select>`** (styled to match `Input`) rather than shadcn's `Select`, because EC0727 requires a real `<select>` element and shadcn's Select renders a popover instead.

## Contact form email delivery

The contact form (`src/features/contacto/Contacto.jsx`) sends submissions **automatically** via **FormSubmit.co** — a free, backend-less service that needs no account or API key (chosen because there's no server and Web3Forms is no longer free). On submit it `POST`s JSON to `https://formsubmit.co/ajax/<CORREO_DESTINO>`; the user stays on the page and sees an "Enviando…" → success/error state.

**One-time activation required.** FormSubmit only starts delivering after the destination address is confirmed:

1. Deploy (or run locally) and submit the form once as a test.
2. FormSubmit emails an **"Activate Form"** link to `CORREO_DESTINO` (currently `nivc080625hmctgra3@soycecytem.mx`) — check inbox/spam.
3. Click it once. All later submissions then arrive automatically.

That first test submission may surface as an error in the UI until activation completes — this is expected. To change the recipient, edit the `CORREO_DESTINO` constant (activation must be repeated for the new address).

## Architecture

This project follows **Screaming Architecture**: `src/` is organized by business domain (the site's sections), not by technical type. The folder tree should make the purpose — an institutional academy site — obvious.

- `index.html` → mounts `#root`, loads `src/main.jsx`.
- `src/main.jsx` → `createRoot` under `<StrictMode>`, renders `App`.
- `src/App.jsx` → composes the layout + all ten section features in order; no logic.
- `src/features/<seccion>/` → one folder per section, each exporting a default component. The ten EC0727 sections (`inicio`, `sobre-nosotros`, `mision-vision`, `servicios`, `clientes`, `galeria`, `testimonios`, `contacto`, `redes-sociales`, `aviso-privacidad`) plus extra content sections (`metricas` — a stats band, `areas` — knowledge-area cards). New section-specific code belongs in its feature folder.
- `src/layout/` → cross-cutting chrome: `Header` (sticky nav whose anchors target each section's `id`) and `Footer`.
- `src/shared/ui/` → reusable presentational primitives. `Section.jsx` provides the standard section wrapper (id + centered title/subtitle); most features render inside it (Inicio and Metricas are exceptions with bespoke layouts). `MathFigures.jsx` exports inline-SVG math illustrations (parabola, sine wave, unit circle, bar chart, truss, right triangle) that stroke with `currentColor` — used in the hero and gallery instead of raster images.
- `public/` → static assets served at root (`favicon.svg`; leftover starter `icons.svg` is unused). `src/assets/` → bundled assets imported into components (e.g. `hero.png`).

Anchor navigation is the backbone: each feature's root element carries the section `id`, and `Header`/`Footer` link to `#<id>`. Keep ids in sync when adding or renaming sections.

### React Compiler is enabled

`vite.config.js` wires in `babel-plugin-react-compiler` via `@rolldown/plugin-babel` and `reactCompilerPreset()`. Write idiomatic React and let the compiler handle memoization — do not hand-add `useMemo`/`useCallback`/`memo` for performance. This affects dev and build speed.

## Deployment

The site must be deployed and fully operational on Netlify, Render, or Railway (per spec §4). Include the live production URL among deliverables.
