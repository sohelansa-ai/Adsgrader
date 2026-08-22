# The Social Shepherd — Website Strategy

The reasoning behind every decision in this repo: who we are selling to, what
they are afraid of, why the site is shaped the way it is, and how each section
earns its place.

Read this before changing anything. Most "improvements" to an agency website
are conversion regressions in disguise.

---

## 1. The ideal customer

### Primary ICP — the owner-operator of a Canadian local service business

| Dimension | Detail |
|---|---|
| Business size | $750K – $8M annual revenue, 5–60 staff |
| Ad budget | $3,000 – $25,000/month in media |
| Verticals | HVAC, plumbing, electrical, roofing, restoration, renovation, landscaping; dental, orthodontics, med spa, physio; personal injury, family, immigration and real estate law |
| Geography | Canada, concentrated in GTA, Calgary, Edmonton, Vancouver, Ottawa, Winnipeg, Halifax |
| Decision maker | Owner, GM, or practice/office manager. Age 35–58. Signs the cheque personally. |
| Buying committee | Usually one person, sometimes a spouse or a partner. Short chain, fast decision — often 7–21 days from first visit to signature. |
| Sophistication | Knows marketing matters, cannot evaluate marketers. Has been sold to badly at least twice. |
| Where they are | Google (searching for an agency at 10pm), industry Facebook groups, peer referrals, trade associations, supplier reps |

### Secondary ICP — multi-location operators and small franchise groups

3–15 locations, $25K+/month media, needs per-location P&L visibility and
cannibalisation control. Longer sales cycle, larger contract, more stakeholders.
Served by the Multi-location tier and the per-location language on `/pricing/`.

### Anti-ICP — actively disqualified on the site

Ecommerce and DTC · national brand awareness campaigns · pre-revenue startups ·
anyone under $3,000/month in media · businesses that cannot answer their phone.

**Why we disqualify out loud:** every unqualified lead costs a 20-minute call
and lowers close rate. More importantly, publishing who we turn away is the
single most efficient trust signal available — it proves the recommendations
elsewhere on the site are not sales-motivated.

---

## 2. Pain points, ranked by how often they close a deal

1. **"I can't tell if it's working."** No line from ad click to booked job.
   This is the wound. Everything else is a symptom.
2. **Lead quality.** Wrong postal code, price shoppers, wrong service, hang-ups.
3. **Agency opacity.** Fourteen-page reports of impressions and CTR.
4. **The junior handoff.** Sold by a partner, serviced by someone with 40 accounts.
5. **Lock-in.** 12-month contracts, agency-owned ad accounts, hostage data.
6. **Seasonality whiplash.** Flat budget against a 4× demand curve.
7. **Speed to lead.** Leads go cold in the time it takes to finish a job.
8. **Local invisibility.** Competitor is in the map pack everywhere; they are not.
9. **Site doesn't convert.** Traffic exists; the phone doesn't ring.
10. **Owner as bottleneck.** No time to manage marketing, no time to manage the
    agency managing the marketing.

### How the site uses them

The homepage "Sound familiar?" section quotes pains 1–6 verbatim, in the
owner's own words, each paired with its underlying cause. Naming the cause is
what positions us as diagnostic rather than salesy — and it sets up the services
section as the obvious response instead of a menu.

---

## 3. Buying triggers — when they actually open their wallet

| Trigger | Type | Where the site catches it |
|---|---|---|
| Phone stopped ringing / slow season | Panic | Homepage hero, `/services/google-ads/` (fastest payback) |
| Just fired, or about to fire, their agency | Switch | Differentiation table, `/resources/questions-to-ask-an-agency/` |
| Added a truck / chair / associate | Growth | `/industries/*` capacity language, `/pricing/` tiers |
| Competitor visibly outspending them | Fear | Competitor snapshot in the free audit |
| Google rep pushed them into PMax and results tanked | Betrayal | `/services/google-ads/` leak #2, PMax FAQ |
| A lead source dried up (Angi, HomeStars, referrals) | Shock | Homepage problem section |
| Saw a shockingly bad number | Evidence | **The free audit manufactures this trigger** |
| New fiscal year / budget planning | Calendar | `/pricing/` published numbers |
| Expansion to a second location | Growth | Multi-location tier |

**The strategic point:** most triggers are outside our control, except one. The
free audit *manufactures* a buying trigger by showing an owner a dollar figure
of waste they did not know about. That is why it exists, and why it is given
away with no call required.

---

## 4. Objections, in the order they arise

| # | Objection | Where it's handled | How |
|---|---|---|---|
| 1 | "I've been burned before" | Homepage FAQ, comparison table, `/about/` | Contractual policies, not promises: account ownership, month-to-month, named strategist |
| 2 | "How much?" | `/pricing/` (published), homepage price band | Full transparency, including who shouldn't buy |
| 3 | "Do you know my industry?" | `/industries/*` | Industry-specific problems and playbooks, not generic pages |
| 4 | "Am I locked in?" | Utility bar, trust bar, footer, FAQ, band | Repeated in five places because it's the top switching fear |
| 5 | "Who actually does the work?" | `/about/` team, FAQ | Eight accounts per strategist, named in the agreement |
| 6 | "How long until results?" | Homepage FAQ, `/services/local-seo/` | Honest per-channel timelines, including the slow one |
| 7 | "Can't I just do it myself with AI?" | Homepage FAQ, `/resources/diy-or-agency/` | We agree — below $3K/month. Turning the strongest objection into a credibility asset. |
| 8 | "What if it doesn't work?" | `/pricing/` FAQ | No fake results guarantee; a real asset-ownership guarantee instead |
| 9 | "Will you work with my competitor?" | Homepage FAQ, `/about/` | One client per category per metro, in writing |
| 10 | "Is this a sales call?" | `/book/` | Explicit agenda, "no deck, no proposal unless you ask" |

Objections are answered *before* they are asked, at the point in the scroll
where they naturally arise. An objection that reaches the FAQ has already cost
you some conversions.

---

## 5. Desired outcomes — what they are actually buying

They are not buying Google Ads management. They are buying:

- **A predictable calendar.** Knowing next month is booked.
- **One number they trust.** Cost per booked job, and what it takes to move it.
- **Freedom from marketing.** 30 minutes a month, then back to running the business.
- **Being the obvious choice locally.** Showing up everywhere a customer looks.
- **Permission to grow.** Enough confidence in the numbers to hire another crew.
- **An end to the referral rollercoaster.** Demand they control, not demand they wait for.

Every headline on the site is written to one of these, never to a service.
"Your ads should produce booked jobs" is outcome language. "Full-service digital
marketing" is vendor language.

---

## 6. Sitemap

```
/                                   Home — the full argument in one scroll
├── /services/                      Hub: the four-part system and its ordering logic
│   ├── /services/google-ads/       ★ Money page — highest commercial intent
│   ├── /services/meta-ads/         Demand creation; handles "social doesn't work for us"
│   ├── /services/local-seo/        The compounding asset; sets honest expectations
│   └── /services/landing-pages/    Cheapest win; entry offer for smaller budgets
├── /industries/                    Hub: specialisation as a trust signal
│   ├── /industries/home-services/  ★ Largest segment
│   ├── /industries/dental/         Highest LTV
│   └── /industries/legal/          Highest ticket, hardest economics
├── /results/                       Proof, with caveats — the sceptic's page
├── /pricing/                       Published pricing + honest disqualification
├── /about/                         People, principles, why we stay small
├── /resources/                     Top-of-funnel SEO and trust
│   ├── /resources/cost-per-booked-job/
│   ├── /resources/questions-to-ask-an-agency/
│   └── /resources/diy-or-agency/
├── /book/                          ★★ PRIMARY CONVERSION — 3-step growth call form
├── /free-audit/                    ★ SECONDARY CONVERSION — lead magnet, no call
├── /contact/                       Catch-all intent
├── /thank-you/                     Post-conversion; also the analytics goal URL
├── /privacy/  /terms/              Legal (templates — have them reviewed)
└── /404.html                       Recovery, not a dead end
```

**Why this shape.** A hub-and-spoke architecture concentrates internal link
equity on the two money pages (`/services/google-ads/`, `/industries/home-services/`)
while giving every visitor a page written specifically for them. It also scales:
adding `/services/google-ads/toronto/` or `/industries/roofing/` later requires
no restructuring.

**Deliberately absent:** a "Team" page separate from About (dilutes both), a
"Blog" with weekly filler (unmaintainable, and thin content actively hurts),
and a "Portfolio" of logos (means nothing when the clients are private local
businesses).

---

## 7. The user journey

```
COLD                    → Organic search, paid search, referral, social
   ↓
LAND                    → Home / a service page / a resource article
   ↓  (0–8 seconds: "is this for me?")
RECOGNISE               → Problem section quotes their exact situation
   ↓
UNDERSTAND              → Services shown as a system, not a menu
   ↓
BELIEVE                 → Numbers, then case studies with caveats
   ↓
DE-RISK                 → Process, comparison table, published pricing
   ↓
SELF-IDENTIFY           → Industry page written for their trade
   ↓
OBJECT                  → FAQ answers the last five doubts
   ↓
CONVERT ───────────────→ /book/          (high intent — 20-min growth call)
        └──────────────→ /free-audit/    (medium intent — written audit, no call)
        └──────────────→ tel: link       (highest intent — call now)
   ↓
THANK-YOU               → Expectations set, reading list keeps them on-site
   ↓
FOLLOW-UP               → Reply in <2h, findings in writing, then the call
```

**Three rungs on the commitment ladder, always visible:** call now (highest
intent), book a call (high), free audit (medium). A visitor who will not take
the top rung is offered the next one down rather than being lost. This is the
single highest-leverage structural decision on the site.

---

## 8. Navigation

**Utility bar (every page):** differentiator + phone number. Impatient
high-intent buyers should never have to hunt for a number.

**Primary nav:** Services · Industries · Results · Pricing · About · Resources,
then two buttons — `Free audit` (ghost) and `Book a call` (solid). Exactly one
visually dominant action; the eye learns that green/orange means "the next step".

**Why Pricing is in the nav:** it is the second-most-clicked item on agency
sites and hiding it creates friction and suspicion. Putting it up front
disqualifies bad fits before they cost a sales call.

**Mobile:** full-screen drawer, plus a persistent bottom bar with Call / Book.
Mobile agency traffic converts at the bottom of long scrolls, where the header
is long gone and thumbs are already at the bottom of the screen.

**Footer:** four columns of internal links — SEO value, plus a last-chance
conversion path for people who scrolled past everything else.

---

## 9. Trust elements and where they appear

| Element | Placement | Purpose |
|---|---|---|
| "You own your ad accounts" | Utility bar (all pages), trust bar, table, About, band | Kills the #1 switching fear through repetition |
| Month-to-month after 90 days | Trust bar, table, pricing, FAQ, band | Removes lock-in objection |
| Google Partner | Trust bar, service page | Third-party credential |
| Under 2-hour reply | Trust bar, band, contact | Signals responsiveness — a proxy for service quality |
| Published pricing | Nav, home band, `/pricing/` | The strongest transparency signal available |
| "When you should NOT hire us" | `/pricing/` | Highest-trust section on the site |
| Case studies with caveats | `/results/` | "What else was true" concedes contributing factors — which makes the primary claim believable |
| Named team, eight accounts each | `/about/` | Answers "who actually does the work" |
| One client per category per metro | FAQ, About | Exclusivity as a service guarantee |
| Real phone number, Canadian address | Header, footer, contact | Local legitimacy |
| Article arguing against hiring us | `/resources/diy-or-agency/` | Costs leads, buys enormous credibility |

**The principle:** every trust element is *falsifiable*. "We're passionate about
results" cannot be checked. "You own your ad accounts and we work inside them"
can be — and that is why it persuades.

---

## 10. Call-to-action architecture

| Rung | CTA | Commitment | Where |
|---|---|---|---|
| 1 | Call now | Highest | Utility bar, mobile sticky bar, contact |
| 2 | **Book a growth call** | High | Primary button everywhere — the site's main goal |
| 3 | Get a free audit | Medium | Nav secondary, CTA band, `/free-audit/` |
| 4 | Read a resource | Low | Thank-you page, article cross-links |

**Rules applied throughout:**

- One primary CTA per screen. Two equal-weight buttons halve the conversion of both.
- CTA copy states the outcome ("Book my growth call", "Send my free audit"),
  never the mechanism ("Submit", "Learn more").
- First person on the button ("Book **my** growth call") — reliably outperforms
  second person in tested landing pages.
- Every CTA carries `data-track` so GA4/GTM/Plausible can be wired in one place.
- `/book/` and `/free-audit/` deliberately **omit** the sitewide CTA band and
  most outbound links. Once someone is on a conversion page, every extra link is a leak.

---

## 11. SEO

### Keyword architecture

| Page | Primary target | Intent |
|---|---|---|
| `/` | marketing agency for service businesses canada | Brand / broad |
| `/services/google-ads/` | google ads agency canada · google ads management | ★ Commercial |
| `/services/local-seo/` | local seo services canada · google business profile management | Commercial |
| `/services/landing-pages/` | landing page design for service businesses · CRO agency | Commercial |
| `/industries/home-services/` | hvac marketing agency · plumbing marketing canada | ★ Commercial |
| `/industries/dental/` | dental marketing agency canada · patient acquisition | Commercial |
| `/industries/legal/` | law firm marketing canada · personal injury ppc | Commercial |
| `/pricing/` | marketing agency pricing · how much does a marketing agency cost | Commercial investigation |
| `/resources/*` | cost per booked job · questions to ask a marketing agency | Informational |

### Implemented

- Unique title + meta description on every page, written for click-through, not
  keyword stuffing
- Canonical URLs, clean directory-style paths, breadcrumbs on every interior page
- `ProfessionalService` schema sitewide; `FAQPage` on home, Google Ads and
  Pricing; `Service` on Google Ads; `Article` on all three resources
- Auto-generated `sitemap.xml` with per-page priority, plus `robots.txt`
- Semantic heading hierarchy — exactly one `<h1>` per page
- Static HTML, no framework, no render-blocking JS → strong Core Web Vitals
- Internal linking: hub → spoke → hub, plus contextual links inside body copy
- `/thank-you/` set to `noindex` so it can't rank and skew conversion tracking

### Answer-engine (AEO/GEO) considerations

FAQ answers are written as self-contained passages that make sense quoted out of
context — that is what LLM search surfaces cite. Specific, checkable numbers
($1,850, 8 accounts, 90 days, $3,000 minimum) are far more citable than
adjectives.

### Next moves (not built, deliberately)

1. **Programmatic service × city pages** — `/services/google-ads/toronto/`,
   `/industries/hvac/calgary/`. Only build these with genuinely unique local
   content (local competitors, local CPCs, local case studies). Thin doorway
   pages will be worse than nothing.
2. **A comparison page** — "The Social Shepherd vs. [competitor]" captures the
   highest-intent search in the category.
3. **A cost calculator** — interactive tools earn links and dwell time, and this
   one doubles as a qualification device.
4. **Google Business Profile for the agency itself** — practise what we preach.

---

## 12. Design direction

### The strategic idea: quiet authority

The category is full of neon gradients, stock handshake photography and
countdown timers. Our buyer has been burned by exactly that aesthetic. So the
site goes the other way: editorial serif headlines, generous white space, one
confident accent colour, and real numbers as the visual hero. It should feel
closer to a good accountant's report than to a growth-hacking funnel — because
the promise is competence, not excitement.

### Palette

| Token | Value | Role |
|---|---|---|
| Pasture green | `#12503A` | Primary. Trust, money, growth. Blue is generic in this category; orange screams discount. |
| Deep forest | `#0E1B14` | Dark sections — creates "chapter breaks" that stop the scroll at proof moments |
| Ember | `#DD5A2B` | **CTAs almost exclusively**, so the eye learns "orange = the thing to click" |
| Wheat | `#F5C15C` | Highlight/underline for key phrases and data |
| Cream | `#FBF9F5` | Page ground — warmer and lower-glare than white for long copy |

### Typography

- **Fraunces** (serif, optical sizing) for headlines — editorial, warm,
  distinctive. Signals "publication", not "SaaS landing page".
- **Inter** for body and UI — maximum legibility at small sizes on the phones
  where most of this traffic lives.
- Fluid `clamp()` scale so type is proportionate from 360px to 1440px without
  breakpoint jumps.

### Layout principles

- 1160px max width; long-form copy capped near 62ch for readability
- Alternating section backgrounds (cream / white / dark / green) to create rhythm
  and mark the argument's chapters
- Cards for scannable content, prose for persuasive content — never the reverse
- Motion is minimal: a 16px fade-up on scroll, nothing that delays reading
- Mobile-first: sticky CTA bar, tap targets ≥44px, no horizontal scroll anywhere

### Accessibility

Skip link, semantic landmarks, `aria-expanded` on all disclosure controls,
visible focus rings, `prefers-reduced-motion` honoured, AA contrast throughout,
and every animation scoped to `.js` so the site is fully readable with
JavaScript disabled.

---

## 13. Measurement plan

**Primary conversion:** growth call form submission (`/thank-you/`).
**Secondary:** free audit submission, `tel:` click.

Wire `data-track` attributes to GA4 or Plausible via `assets/js/site.js` — the
hook is already there, one function, one place. Then:

1. Import form submissions into your CRM with source, medium and campaign.
2. Push **booked calls** and **signed clients** back into Google Ads as offline
   conversions. Practise what section 4 of `/services/google-ads/` preaches.
3. Report on cost per booked call and cost per signed client — not sessions.

**First three A/B tests worth running,** in expected order of impact:

1. Hero headline: outcome ("booked jobs") vs. loss ("stop wasting ad spend")
2. Booking form: 3 steps vs. a single short form
3. Pricing: published (current) vs. "starting from" only — measure lead
   *quality*, not lead volume, or you will draw the wrong conclusion
