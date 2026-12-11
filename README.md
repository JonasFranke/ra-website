# Raumausstattung Franke

Website for **Raumausstattung Franke** ([raumausstattung-franke.com](https://raumausstattung-franke.com)), a Bremen-based interior design and custom sewing atelier.

## What's Included

- **Landing Page & Showcase:** Hero section, welcome introduction, supplier logo carousel, and a masonry reference gallery with modal image previews.
- **Contact Form:** Client-side validation with `react-hook-form` & Zod, spam protection via Cloudflare Turnstile, and email delivery via Resend & React Email.
- **Theming & Legal Pages:** System-aware dark/light mode (`next-themes`) as well as Impressum and privacy policy pages.
- **Security & SEO:** Configured security headers, `robots.txt`, and `sitemap.xml` generation.

## Tech Stack

- **Runtime & Package Manager:** [Bun](https://bun.sh/) (with an optional Nix dev shell in `flake.nix`)
- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, React 19, React Compiler) & TypeScript
- **Styling & UI:** [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (Radix UI), Lucide Icons, Embla Carousel, Sonner
- **Linting & Formatting:** [Biome](https://biomejs.dev/), Husky & `lint-staged`, `treefmt`
- **Deployment:** Cloudflare Workers via [OpenNext](https://opennext.js.org/cloudflare) & [Wrangler](https://developers.cloudflare.com/workers/wrangler/)

## Getting Started

1. **Install dependencies:**

   ```bash
   bun install
   ```

2. **Configure environment variables:**

   Copy `.env.example` to `.env` and fill in your keys:

   ```bash
   cp .env.example .env
   ```

   - `RESEND_API_KEY` — Resend API key for contact form emails
   - `TURNSTILE_SECRET_KEY` — Cloudflare Turnstile secret key

3. **Run the development server:**

   ```bash
   bun run dev
   ```

## Scripts

| Command               | Description                                             |
| :-------------------- | :------------------------------------------------------ |
| `bun run dev`         | Start the Next.js development server with Turbopack     |
| `bun run build`       | Build the Next.js production bundle                     |
| `bun run start`       | Start the Next.js production server                     |
| `bun run lint`        | Lint the codebase with Biome                            |
| `bun run pages:build` | Build for Cloudflare Workers via OpenNext               |
| `bun run preview`     | Build and preview locally with Wrangler                 |
| `bun run deploy`      | Build and deploy to Cloudflare Workers with Wrangler    |
| `bun run report`      | Run a Lighthouse report against `http://127.0.0.1:3000` |
