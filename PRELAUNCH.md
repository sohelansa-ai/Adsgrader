# Pre-launch checklist

**Do not publish this site until everything in section 1 is done.** The site
ships with placeholder proof so the design can be evaluated in context. Some of
it would be false advertising if published as-is.

---

## 1. Replace placeholder proof — REQUIRED

Every block below is marked in the source with an HTML comment reading
`SAMPLE CONTENT`. Find them all with:

```bash
grep -rn "SAMPLE CONTENT" src/pages/
```

| File | What to replace |
|---|---|
| `src/pages/index.html` | Hero scorecard figures; the four portfolio stats ($14.2M, 41%, 92%, 31); three testimonials |
| `src/pages/results/index.html` | Portfolio stat strip; all three case studies; three testimonials |
| `src/pages/services/google-ads.html` | Roofing case study; the "$14.2M managed" line under the hero |
| `src/pages/industries/home-services.html` | HVAC case study |
| `src/pages/industries/dental.html` | Dental case study |
| `src/pages/about.html` | Team names, roles, bios and initials |

Also verify or remove these claims, which appear in copy rather than in a
sample block:

- **"Google Partner agency"** — homepage trust bar and `/services/google-ads/`.
  Remove unless you hold current Partner status.
- **"31 Canadian service businesses"**, **"92% retention"**, **"41% average
  drop"** — use your real numbers or delete the stat strip entirely.
- **Pricing** — `$1,850` / `$3,400` / `$6,200` and the build fees. Set your real
  numbers in `src/pages/pricing.html` and `src/pages/index.html`, and in the
  `Service` schema at the bottom of `src/pages/services/google-ads.html`.
- **"Taking 3 new clients for Q4"** in the homepage hero pill — keep it accurate
  or remove it. A permanent fake scarcity badge is the exact tactic this site's
  positioning argues against.
- **"Under 2-hour reply time"** and **"eight accounts per strategist"** — these
  are promises. Only keep them if you will keep them.

Testimonials must be real and permissioned. Attributions are currently
role-based ("Owner · HVAC company") rather than named, which is a legitimate
format if the client prefers anonymity — but the quote itself must be genuine.

---

## 2. Business details

In `build.py`, edit the `SITE` dictionary:

- `phone_display` / `phone_href` — currently the fictional `(647) 555-0142`
- `email`, `domain`, `address_locality`, `address_region`, `founded`
- `booking_url` — if you use Calendly or SavvyCal instead of the built-in form,
  point this at it (the built-in form converts better; consider keeping it and
  sending the booking link in your reply)

Then run `python3 build.py` and every page updates.

---

## 3. Legal

`/privacy/` and `/terms/` are plain-language templates with a visible notice at
the top saying so. Have a lawyer review them against PIPEDA and your provincial
requirements, then **delete the template notice callouts**.

If you run call recording, confirm your notice and consent flow meets Canadian
requirements before you enable it.

---

## 4. Assets

- [ ] Export `assets/img/og-default.svg` to a **1200×630 PNG** at
      `assets/img/og-default.png`. The committed PNG is a geometric placeholder —
      Facebook, LinkedIn and X do not render SVG previews reliably.
- [ ] Replace the `S` monogram in `src/partials/logo.html`,
      `assets/img/favicon.svg` and `assets/img/og-default.svg` with your real mark.
- [ ] Add real team photos to `/about/` (currently coloured initial circles).

---

## 5. Forms

Forms are wired for **Netlify Forms** (`data-netlify="true"` plus a honeypot
field). On any other host you must change the `action` and add a backend.

- [ ] Deploy, then submit each form once and confirm it arrives:
      `/book/`, `/free-audit/`, `/contact/`
- [ ] Set up email notifications in the Netlify dashboard
- [ ] Connect submissions to your CRM
- [ ] Confirm `/thank-you/` loads after each submission — it is the conversion URL

---

## 6. Analytics and tracking

- [ ] Add GA4 or Plausible. The CTA hook already exists in `assets/js/site.js`
      (`data-track` → `dataLayer` / `plausible`); no button hunting required.
- [ ] Set `/thank-you/` as the conversion goal
- [ ] Add the Google Ads and Meta pixels if you advertise for yourself
- [ ] Verify the domain in Google Search Console and submit `/sitemap.xml`
- [ ] Set up call tracking if you want to attribute phone leads

---

## 7. Housekeeping

Netlify publishes the repo root, so `src/`, `build.py` and `FINAL-FIXED.zip`
(the AdsGrader app archive that predates this site) are all reachable at their
URLs. Nothing sensitive is in them, but before launch either move the AdsGrader
zip out of the repo root or add a redirect rule to return 404 for it.

## 8. Launch

- [ ] Point the domain and confirm HTTPS
- [ ] Confirm `www` → apex redirect (or the reverse), one canonical host only
- [ ] Run Lighthouse on `/` and `/book/` — target 95+ performance, 100 accessibility
- [ ] Test on a real phone, not just a simulator
- [ ] Check every form on iOS Safari specifically
- [ ] Create the Google Business Profile for the agency itself
