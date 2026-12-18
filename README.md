# Janta Garments — Men's Ethnic Wear Website

An animated multi-page Next.js website for **Janta Garments** (*Kurta, Koti Suit & Indo-Western*), styled in dark luxury charcoal & champagne gold and configured for **Netlify** static hosting.

## Pages
- `/` — Home summary (Hero, Scroll Craft Story, previews of Collection, Story/Blog, and Contact)
- `/collection/` — Full 9-set (15-image) filterable lookbook with Macro Weave toggle & quick-view modal
- `/blog/` — Heritage brand story & journal articles
- `/contact/` — Showroom map, phone/WhatsApp, Instagram card & inquiry form

## How to Edit Your Own Content
Edit these 3 files inside `src/data/`:
1. `src/data/siteConfig.ts` — Phone, WhatsApp number, email, address, hours, Instagram handle/URL, and Google Maps embed URL.
2. `src/data/blog.ts` — Brand story and blog articles.
3. `src/data/collection.ts` — Garment sets, categories, descriptions, and image filenames (`public/images/collection/`).

## Host on Netlify (2 Easy Ways)
### Option 1: Drag & Drop (No GitHub needed)
1. Run `npm run build` (already built into `out/`).
2. Open [app.netlify.com/drop](https://app.netlify.com/drop).
3. Drag and drop the **`out`** folder (`D:\janta-garments\out`). Your site goes live immediately.

### Option 2: GitHub + Netlify (Auto-updates)
1. Push this project to GitHub (`.gitignore` excludes `node_modules/`, `.next/`, and `out/`).
2. On Netlify, click **Add new site → Import an existing project** (`netlify.toml` is already configured with `npm run build` and publish directory `out`).
