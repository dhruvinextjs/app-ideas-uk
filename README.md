# The App Ideas – Next.js Website (SEO + CMS ready)

## Run
```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Content kahan badlein (CMS)
Sab text/images/menu **JSON files** me hain – koi code touch nahi karna:

| Kya change karna hai | File | CMS me |
|---|---|---|
| Home page (hero, stats, logos, AI tabs, On-Demand products) | `src/content/home.json` | /admin → Pages → Home Page |
| Brand name, menu, header button, default SEO | `src/content/settings.json` | /admin → Site Settings |
| Colours, container width, font sizes | `src/app/globals.css` (`:root`) | – |
| Font | `src/lib/fonts.js` | – |
| Images / logos | `public/images/` | CMS image upload |

### Visual CMS (Decap) – `/admin`
- Local editing: terminal 1 `npx decap-server`, terminal 2 `npm run dev`, phir `http://localhost:3000/admin`.
- Live site par: `public/admin/config.yml` me `repo: YOUR-GITHUB-USER/the-app-ideas` set karo
  (GitHub OAuth ya Netlify Identity/Git Gateway). Save karte hi commit hota hai aur site auto-deploy hoti hai.
- Text tips: title me `{words}` = yellow, description me `**word**` = bold, blank line = new paragraph.

## SEO (built-in)
- Har page par `buildMetadata()` (`src/lib/seo.js`): title, description, canonical, Open Graph, Twitter.
- `sitemap.xml` + `robots.txt` auto; naya page banao to path `src/app/sitemap.js` ke `paths` me add karo.
- JSON-LD: Organization + WebSite schema. Semantic HTML (ek `<h1>`, `<h2>`, `<h3>` hierarchy, `<nav>`, `aria` labels).
- Tabs ka poora content HTML me render hota hai (inactive tabs `hidden`) – Google sab padh sakta hai.
- `next/image`, self-hosted font (no external request), server-rendered static HTML.
- Deploy se pehle `.env.local` me `NEXT_PUBLIC_SITE_URL` set karo.

## Naya section / page
1. Content: `src/content/<page>.json` banao (aur `public/admin/config.yml` me entry add karo).
2. Page: `src/app/<page>/page.js` – `buildMetadata()` + existing sections.
3. `src/app/sitemap.js` me path add karo.

## Placeholders
`dashboard.svg`, `robot.svg`, `hero-bg.svg`, `logo.svg`, `clients/*.svg`, `og-image.png` placeholders hain –
real images same naam/path par rakh do (ya CMS se upload karo).
