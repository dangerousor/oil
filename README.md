# ZHONGSHENG HANERGY — Export Independent Website

Static bilingual (English default `/` + Simplified Chinese `/zh/`) B2B foreign-trade website for **ZHONGSHENG HANERGY (SHANDONG) ENERGY TECHNOLOGY CO., LTD.**, built with **Astro + Tailwind CSS + TypeScript**.

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Type-check + build static output into dist/
npm run preview  # Preview built static site locally
```

## Asset & Launch Configuration Checklist

Edit `src/data/site.ts` (and `astro.config.mjs` / `public/robots.txt` for your final domain):

1. **Domain & Business Email**: Update `SITE.domain`, `SITE.contact.email` (use a custom domain email such as `export@yourdomain.com`), and `SITE.contact.whatsappNumber`.
2. **Optional Serverless Inquiry Form**: Set `SITE.formEndpoint` (e.g., Web3Forms or Formspree endpoint) if you want silent background form submission; leaving it empty uses prefilled Email + instant WhatsApp handoff out of the box.
3. **Factory Tour Video**: Upload a 45–90s real plant & lab tour video to YouTube (or self-host an `.mp4` in `public/media/`) and paste its URL into `SITE.media.factoryVideoUrl`.
4. **Certificates & Brochure**: Drop scanned ISO 9001 / ISO 14001 images and your English brochure PDF into `public/` and point `SITE.media.iso9001Image`, `iso14001Image`, and `brochurePdfUrl` to them.
5. **Product Drum Renders / Photos**: Place Blender-rendered or photographed packaging images (`18L / 200L / 230kg / IBC`) under `public/images/products/` and set the `image` (and optional `videoUrl`) field on any product in `src/data/products-specialty.ts` or `src/data/products-industrial.ts`.

## Deploying to Cloudflare Pages (Recommended)

- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node version**: `20` or `22`
