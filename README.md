# Royal Airplanes

Marketing site for Royal Airplanes — a Jaipur-based RC aviation venture. Built with React 19, Vite 7, Tailwind CSS v4 and Supabase (optional CMS).

## Commands

```bash
npm install
npm run dev      # local development
npm run lint     # ESLint
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Home — hero slider, categories, featured fleet, gallery preview |
| `/planes` | Fleet listing with URL-synced filters, search, sort and quick view |
| `/planes/:slug` | Product detail. Numeric IDs and UUIDs redirect to the canonical slug |
| `/gallery` | Filterable gallery with keyboard-accessible lightbox |
| `/about` | Story, values and founder |
| `/contact` | Enquiry form that opens WhatsApp or email; `?product=` prefills the model |
| `/admin` | Password-protected CMS for products, gallery and slider (noindex) |

Buying is by enquiry — there is no cart or checkout.

## Environment

Copy `.env.example` to `.env.local` and fill in the values:

| Variable | Description |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL (Project Settings → API) |
| `VITE_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `VITE_ADMIN_PASSWORD` | Password for the `/admin` panel |
| `VITE_SITE_URL` | Canonical origin used by SEO tags (defaults to `https://www.royalairplanes.com`) |

Without the Supabase variables the public site uses the bundled static content and the admin panel shows a configuration notice instead of crashing. Restart the dev server after changing `.env.local`.

## Supabase

Run [`SUPABASE_SETUP.sql`](./SUPABASE_SETUP.sql) in the Supabase SQL editor. It creates the three tables, adds the revamp columns (`slug`, `brand`, `build_type`, `availability`, `featured`, gallery `alt`/`category`) and sets read policies for the public site.

The admin panel authenticates with a client-side password and writes with the anon key — fine for a small content site, but not production-grade security. Move writes behind Supabase Auth and a server-side function before opening the admin panel to a wider team.

## Theme

Light, dark and system modes are supported. The inline script in `index.html` applies the saved mode before paint to avoid a flash, and the toggle lives in the navbar and admin header. Design tokens are defined in `src/index.css`; use the semantic Tailwind colours (`bg-canvas`, `bg-surface`, `text-ink`, `text-muted`, `border-line`, `text-accent-text`, …) instead of literal colours so every screen works in both modes.

## Content placeholders

The revamp intentionally does not invent business facts. Replace these when the real details are available:

- Full street address (currently “Jaipur, Rajasthan, India”)
- Social media links (not present yet)
- Founder photo (currently a model image)
- Unique long-form descriptions for each product (short descriptions are in `src/lib/normalize.js`)
- Confirm the “Pandora” brand naming and the XFly/hero slide links
