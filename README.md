# Noven Digital website (Next.js)

Eight pages: Home, About Us, Services, Our Process, Case Studies, Portfolio, Pricing, Contact Us.

## Run it on your computer

1. Install Node.js 20.9 or newer from https://nodejs.org
2. Open a terminal in this folder and run:

```
npm install
npm run dev
```

3. Open http://localhost:3000

## Put it live

```
npm run build
```

This creates a folder called `out`. Upload **everything inside `out`** to `public_html` on Hostinger (or any host). No Node.js server is needed.
To use Vercel instead, import this folder there and press Deploy.

## Change things

| What | Where |
| --- | --- |
| Phone, email, WhatsApp, social links | `lib/site.js` → `site` |
| Prices and plans | `lib/site.js` → `plans` |
| Projects and case studies | `lib/site.js` → `projects` |
| Services, process steps, FAQs, testimonials | `lib/site.js` |
| Project photos and logo | `public/images/` |
| Colours | top of `app/globals.css` (`--red`, `--ink`, `--bg`) |
| Industry cards | `lib/industryArt.js` |
| Walking characters | `lib/walkers.js` (`HOLD` = speed of the style change) |
| "A bit about us" scroll speed | `app/pages.css` → `--per` |
| Preloader | `components/Shell.jsx` |

Text that belongs to one page only is in `app/<page name>/page.jsx`.

## Contact form

The form opens WhatsApp or the visitor's email app with the message filled in. It does not store enquiries. To receive them in an inbox or CRM, connect a form service in `components/ContactForm.jsx`.

## Fonts

Anton and Bricolage Grotesque, both under the SIL Open Font License, are included in `public/fonts/`.
