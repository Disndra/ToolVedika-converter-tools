# ToolVedika Converter Tools

Production-ready unit converter platform for ToolVedika (`https://convert.toolvedika.com`), built with Next.js App Router, TypeScript, Tailwind CSS v4, and static HTML export for Cloudflare Pages.

## Features

- **60 Complete Unit Converters** across 7 categories:
  - Length & Distance (10)
  - Weight & Mass (8)
  - Temperature (6)
  - Area & Land Measurement (10), including configurable regional Indian land units (Cent, Guntha, Ankanam)
  - Volume & Capacity (8), clearly separating US, UK Imperial, and Metric units
  - Time & Speed (8)
  - Digital Storage & Engineering (10), separating decimal SI (`KB`, `MB`, `GB`, `TB`) from binary IEC (`KiB`, `MiB`, `GiB`, `TiB`), mechanical vs metric horsepower, and reciprocal fuel economy
- **Centralized Conversion Engine** (`src/lib/converters/`) using authoritative NIST, BIPM, and IEC constants
- **Configurable Reference Table Generator** with copy and CSV download
- **Instant Search, Category Filters, Recent & Favorite Converters** stored in `localStorage`
- **SEO & Structured Data**: Unique metadata, canonical URLs, `sitemap.xml`, `robots.txt`, `BreadcrumbList`, and `WebApplication` JSON-LD
- **Static Export**: Pre-rendered to `out/` with `output: "export"` and `trailingSlash: true`

## Local Development

Requires Node.js 20.9+ (tested with Node.js 22).

```bash
npm install
npm run dev
```

## Verification Commands

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

## Cloudflare Pages Deployment

- **Project name**: `toolvedika-converter-tools`
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Build output directory**: `out`
- **Custom domain**: `convert.toolvedika.com`
# ToolVedika-converter-tools
