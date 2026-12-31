# GFOOD'S — Website

A static restaurant website for **GFOOD'S**, a Nigerian restaurant serving local
and international dishes with delivery. It is built with Bootstrap 5 and the
Reflow commerce widgets (cart, checkout, order status).

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home — hero, about, customer favourites, why choose us, contact |
| `menu.html` | Full menu — search + local, international and snack lists |
| `cart.html` | Shopping cart and secure checkout |
| `order-status.html` | Track an order after checkout |

## Editing the business details

**All** contact and business details live in one file:

```
assets/js/site-config.js
```

Open it, replace the placeholder values with your real details, and save. Every
page reads from it, so the phone link (`tel:`), email link (`mailto:`), WhatsApp
link (`wa.me`), and the printed address all update at once. Placeholder values
are clearly marked — replace them before going live.

## Project layout

```
assets/
  bootstrap/    Local Bootstrap 5 (Bootswatch "sketchy" base)
  css/          styles.css — the design system (palette, type, components)
  img/          Logo, hero photo, favicons, social/OG image
  js/           site-config.js (details) and main.js (behaviour)
robots.txt      Allows all crawlers; points to the sitemap
sitemap.xml     Lists the four pages
```

## Running locally

It is a static site, so any static server works:

```
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Notes

- The Reflow project ID (`1821007847`) and product categories are wired into the
  `data-reflow-*` attributes in each page and must be left intact for ordering
  to work.
- The order flow is: `menu.html` → add items → `cart.html` → checkout →
  `order-status.html`.
