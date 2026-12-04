# Law Booth Family Lawyers — Website Repository

Multi-page, Apple-minimalist family law website engineered for **GitHub + Cloudflare Pages** (Free Tier) with full technical SEO and AI Search / GEO optimization (`JSON-LD` LegalService & FAQPage schema, `sitemap.xml`, `robots.txt`, and `llms.txt`).

## Project Structure
- `index.html` — Homepage
- `about.html` — Firm & Lawyer Profiles (Pir Baqa Shah Rashdi & Pir Mohsin Rashdi)
- `services.html` — Family Law Services Hub
- `services/` — 5 Dedicated SEO Practice Pillar Pages (`divorce-separation`, `parenting-decision-making`, `child-spousal-support`, `property-division`, `domestic-contracts`)
- `locations/` — 2 Regional GEO Pages (`brampton-peel`, `oakville-milton`)
- `faq.html` — 14-Question Ontario Family Law FAQ Hub with `FAQPage` JSON-LD Schema
- `contact.html` — Consultation Request Form & WhatsApp Direct Contact
- `functions/api/consultation.js` — Cloudflare Pages Function for server-side form processing (with automatic `mailto:` & WhatsApp fallback if no email API key is configured)
- `_redirects` & `_headers` — Clean URL routing and security/caching headers for Cloudflare Pages
- `sitemap.xml`, `robots.txt`, `llms.txt` — Search engine & AI crawler indexing files

## Deploying to GitHub + Cloudflare Pages (Free)
1. Push this entire folder to a new GitHub repository (e.g., `lawbooth-family-law`).
2. Log in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Select your repository. Leave **Build command** blank and set **Build output directory** to `/` (root).
4. Click **Save and Deploy**.
5. *(Optional)* To receive form submissions directly via email without opening the user's email client, create a free account on **Resend.com**, verify `lawbooth.ca`, and add `RESEND_API_KEY` under **Settings → Environment Variables** in Cloudflare Pages.
