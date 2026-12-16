# NextStarter

**Start with multilingual routing, server-rendered themes, and technical SEO already connected.**

NextStarter is a focused Next.js foundation for content-led sites and product frontends. It removes the recurring setup around localized URLs, metadata, dark mode, strict TypeScript, and code quality—without choosing your database, auth provider, state library, or component system.

[Documentation](#configuration) · [Use this template](../../generate)

![NextStarter features: Next.js, TypeScript, Tailwind CSS, shadcn/ui, internationalized routing, SSR theming and technical SEO](./public/nextjs-boilerplate-readme.png)

> The project name is temporary. Naming candidates are being evaluated before the public repository is launched.

## Why?

A new Next.js project is quick to create, but a credible public site still needs canonical URLs, language alternates, a sitemap, social metadata, translated routes, accessible controls, theme persistence, formatting, and linting. This starter connects those pieces while the codebase is still small enough to understand in one sitting.

It deliberately leaves product-specific decisions out. There is no database, authentication layer, analytics provider, state manager, or UI kit to remove before you begin.

## Features

- Next.js App Router with React Server Components by default.
- Server-rendered public pages with locale-aware metadata.
- English and Spanish demo content using `next-intl`.
- Translated slugs: `/about` and `/es/sobre-el-proyecto` share one implementation.
- Language switcher that preserves the equivalent route.
- Light and dark themes persisted in a cookie and applied during SSR.
- Canonical URLs, `hreflang`, Open Graph, Twitter/X cards, and JSON-LD.
- Generated `sitemap.xml`, `robots.txt`, web manifest, social image, and `llms.txt`.
- Strict TypeScript, Next.js Core Web Vitals lint rules, and Prettier.
- Responsive semantic landing page with keyboard-accessible native controls.
- shadcn/ui foundations with reusable Button and Card primitives.

## Tech stack

- Next.js 16 and React 19
- TypeScript 6 in strict mode
- Tailwind CSS 4 and PostCSS
- shadcn/ui primitives, Radix Slot, and Lucide icons
- `next-intl` 4
- ESLint 9 with `eslint-config-next`
- Prettier with Tailwind class sorting

The UI layer keeps the standard shadcn structure (`components.json`, `components/ui`, and the `cn` helper), so additional components can be added without introducing a custom convention.

## Quick start

Requirements: Node.js 20.9 or newer and npm.

```bash
git clone <your-repository-url>
cd <your-repository-directory>
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app/
├── [locale]/
│   ├── about/page.tsx   # Localized-slug example
│   ├── layout.tsx       # Locale provider and server-side theme
│   └── page.tsx         # Localized landing page
├── llms.txt/route.ts
├── manifest.ts
├── og/route.tsx         # Generated social preview image
├── robots.ts
└── sitemap.ts
components/
├── shared/              # Header, footer, language and theme controls
└── ui/                  # shadcn/ui primitives
i18n/                    # Routing, navigation and message loading
lib/                     # Site identity, SEO helpers, and class utilities
messages/                # Translation dictionaries
```

## Internationalization

`i18n/routing.ts` is the source of truth for locales and translated pathnames. English uses no URL prefix; Spanish uses `/es`.

To add a language:

1. Add its locale and pathname mappings to `i18n/routing.ts`.
2. Create `messages/<locale>.json` with the English message keys.
3. Add the Open Graph locale to `lib/seo.ts`.
4. Add the language label to the shared language switcher.

The middleware resolves public localized slugs, while metadata and the sitemap publish matching canonical and alternate URLs.

## Rendering and theming

Page content remains in Server Components. The language and theme controls are the only client islands.

The locale layout reads the theme cookie, so public pages use dynamic SSR and arrive with the correct `data-theme` value. The client toggle updates both the cookie and `localStorage`. Remove the cookie read if your project prefers static generation over server-side theme persistence.

## SEO and metadata

The demo includes:

- Localized `generateMetadata` output.
- A central `metadataBase` derived from `NEXT_PUBLIC_SITE_URL`.
- Canonical URLs and `hreflang`, including `x-default`.
- Open Graph and Twitter/X large-image metadata.
- A generated 1200 × 630 social image.
- Escaped `WebPage` and `AboutPage` JSON-LD.
- Generated sitemap, robots, manifest, favicon, and `llms.txt` routes.
- Locale-specific `<html lang>` values and semantic page structure.

Replace the site identity, copy, icon, and social image before publishing a derived project.

## Configuration

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SITE_URL=https://example.com
```

Use the final public origin without a trailing slash. This value drives canonical URLs, the sitemap, robots, structured data, and social metadata. Vercel URL variables are fallback values, but an explicit production URL prevents preview deployments from becoming canonical.

Site name and URL normalization live in `lib/site.ts`.

## Scripts

| Command                | Purpose                                   |
| ---------------------- | ----------------------------------------- |
| `npm run dev`          | Start the development server with webpack |
| `npm run build`        | Create a production build with webpack    |
| `npm run start`        | Serve the production build                |
| `npm run lint`         | Run ESLint                                |
| `npm run typecheck`    | Check TypeScript without emitting files   |
| `npm run format`       | Format supported files                    |
| `npm run format:check` | Verify formatting                         |
| `npm run check`        | Run lint, typecheck, and format checks    |

There is currently no automated test suite. The CI workflow runs the checks that exist and creates a production build.

## Deployment

The project can run on any platform that supports a Next.js Node server. For Vercel, import the repository, set `NEXT_PUBLIC_SITE_URL` to the production domain, and use the detected Next.js build settings.

Because theme selection is read from a cookie, this version is not a fully static export.

## Contributing

Small, focused contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request.

## Repository metadata

Suggested GitHub description:

> Multilingual Next.js starter with localized routes, SSR theming, technical SEO, strict TypeScript, and Tailwind CSS.

Suggested topics: `nextjs`, `nextjs-template`, `typescript`, `react`, `app-router`, `i18n`, `seo`, `ssr`, `tailwindcss`, `starter-template`.

## License

Licensed under the [MIT License](LICENSE).
