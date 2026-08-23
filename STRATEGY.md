# The Social Shepherd — Website Strategy

Everything below is the reasoning behind the site in this repo. It is written
so that whoever edits the site next can tell the difference between a choice
and an accident.

**Positioning statement:** *The Social Shepherd is the growth team for
businesses that are done guessing — we connect advertising to revenue, report
in dollars, and put it in writing.*

**Brand promise (one line, used in the hero):** Marketing that earns its keep.

---

## 1. The ideal customer

We serve three segments. They differ in channel mix and vocabulary; they are
identical in the thing that makes them buy — someone is spending money and
cannot prove what it produced.

### Segment A — Local service businesses *(primary, highest close rate)*
HVAC, plumbing, roofing, electrical, dental and medical clinics, law and
accounting practices, med-spas. Owner-operated or small leadership team.
$1M–$15M revenue, $2k–$25k/month ad spend, one to twelve locations.
**Decision maker:** the owner, or a general manager who reports to them.
**Decides in:** one to three weeks, usually after one call.

### Segment B — E-commerce / DTC
Shopify brands past product-market fit. $1M–$20M revenue, $10k–$150k/month
paid. **Decision maker:** founder or head of growth. Numerate, sceptical,
has been burned by a "guaranteed ROAS" agency. **Decides in:** two to six
weeks, wants to see how you think before they'll talk price.

### Segment C — B2B / SaaS
$2M–$50M revenue, considered purchase, 3–9 month cycles.
**Decision maker:** VP Marketing or CMO, with CEO/CFO sign-off.
**Decides in:** four to twelve weeks, needs internal justification material.

### Why one site serves all three
The core promise (measurement honesty, senior people, no lock-in) is
segment-agnostic. The *evidence* is not. So the homepage sells the promise and
routes visitors to a `/who-we-serve/` page written in their own language,
where objections and proof are segment-specific. This is the single highest-
leverage structural decision on the site: it lets one brand serve three ICPs
without the homepage collapsing into "we help all businesses grow."

---

## 2. Pain points, ranked by how often they close a deal

| # | Pain | The line on the site that names it |
|---|------|------------------------------------|
| 1 | Can't connect spend to revenue | "The reporting says growth. The bank account disagrees." |
| 2 | Sold by a senior, served by a junior | "You've been handed to a junior." |
| 3 | Leads arrive and rot in an inbox | "The leads arrive and then sit there." |
| 4 | Trapped by a 12-month contract | Pricing page: *90 days, then month-to-month* |
| 5 | Doesn't own their own ad account | Pricing page: *You own everything* |
| 6 | Platform automation is a black box | Google Ads page: *Automation is a good employee and a terrible manager* |
| 7 | Creative fatigue / rising costs | Meta page: *Rising costs are a creative problem in a targeting costume* |
| 8 | No idea what they should be spending | `/resources/marketing-budget/` |

**Design rule that follows:** pains 1–3 appear on the homepage *before* any
service is described. Prospects buy from whoever describes the problem most
precisely, so we earn the right to pitch by demonstrating diagnosis first.

---

## 3. Buying triggers — the events that start the search

These are moments, not moods. Each one has a page waiting for it.

| Trigger | Where they land | What must be true on that page |
|---|---|---|
| Just fired an agency / contract ending | `/` or `/pricing/` | No lock-in, senior staffing, they keep the accounts |
| Results dropped suddenly | `/free-audit/` | Instant diagnosis, no sales call required |
| Growth stalled at a plateau | `/who-we-serve/*` | Segment-specific ceiling analysis |
| New marketing hire auditing vendors | `/work/`, `/about/` | Method they can defend internally |
| Big spend increase approved | `/pricing/` + `/contact/` | Published price so they can pre-budget |
| Season starting (trades, retail) | `/who-we-serve/local-service-businesses/` | Seasonality addressed explicitly |
| Owner finally has time to look at it | `/free-audit/` | 4 minutes, no commitment |

**The unifying insight:** most triggers arrive with *suspicion*, not
enthusiasm. The site is therefore written to reward scepticism rather than
overcome it — publishing prices, publishing a failure, and giving the
diagnostic away free.

---

## 4. Objections, and where each one is killed

Objections are answered at the point of hesitation, not collected in an FAQ
graveyard at the bottom.

| Objection | Answered where | With what |
|---|---|---|
| "How do I know you're not like the last one?" | Homepage, section 3 | Four falsifiable commitments, not adjectives |
| "How long until results?" | Homepage FAQ | Honest 6–10 weeks, plus why faster claims are dishonest |
| "I don't want a long contract" | Everywhere, incl. nav sub-copy | 90 days then month-to-month, 30 days' notice |
| "What does it cost?" | `/pricing/` — published | Three tiers, real numbers, plus onboarding fee explained |
| "Are you going to hard-sell me?" | `/contact/` | Exactly what happens in the 20 minutes |
| "Is my budget too small?" | Homepage FAQ + pricing | We name the floor and say we'd turn you away |
| "Will you give my data to a competitor?" | `/pricing/` | Category exclusivity |
| "What if it doesn't work?" | Homepage FAQ | You leave with a rebuilt, instrumented account |
| "Do you know my industry?" | `/who-we-serve/*` | Segment vocabulary + `/resources/agency-red-flags/` reframes it |
| "Will I get a junior?" | Homepage + about + pricing | Named senior strategist, capped client load |

**The strongest objection-handling asset on the site is the failed case study
on `/work/`.** Competitors will not copy it, which is exactly why it works.

---

## 5. Desired outcomes — what they're actually buying

They are not buying campaign management. They are buying:

1. **Certainty.** A number they can defend to a partner, a board or a spouse.
2. **Reclaimed attention.** Someone competent owns this so they can stop.
3. **Predictable pipeline.** Not a spike — a floor they can hire against.
4. **Dignity.** Not being the person who got sold to twice already.
5. **Optionality.** Assets and knowledge that stay theirs if we part.

Every headline on the site is checked against this list. "Marketing that earns
its keep" sells outcome 1. "No contracts past 90 days" sells outcome 5.

---

## 6. Sitemap

```
/                                   Home — promise, proof, routing
├── /services/                      Hub — five disciplines, comparison
│   ├── /services/google-ads/       Money page (highest commercial intent)
│   ├── /services/meta-ads/         Money page
│   ├── /services/seo/              Money page
│   ├── /services/web-design/       Money page
│   └── /services/social-content/   Support page (rarely sold alone)
├── /who-we-serve/                  Hub — self-selection + fit/bad-fit
│   ├── /who-we-serve/local-service-businesses/
│   ├── /who-we-serve/ecommerce/
│   └── /who-we-serve/b2b-saas/
├── /work/                          Proof, incl. one published failure
├── /pricing/                       Qualification + trust
├── /about/                         Trust, principles, team
├── /free-audit/                    ★ PRIMARY LEAD MAGNET (interactive tool)
├── /contact/                       ★ PRIMARY CONVERSION (book a call)
├── /thank-you/                     Post-conversion, noindex
├── /resources/                     Top-of-funnel SEO hub
│   ├── /resources/google-ads-wasted-spend/
│   ├── /resources/marketing-budget/
│   └── /resources/agency-red-flags/
├── /privacy/  /terms/              Legal (trust signal, not just compliance)
└── /404
```

**Depth rule:** every commercial page is two clicks from the homepage. Nothing
that can produce revenue sits at depth three.

**Deliberately excluded:** a team-blog-style "News" section (an abandoned one
is a negative trust signal), a "Testimonials" page (proof belongs beside the
claim it supports), and a "Process" page (process is embedded on the homepage
where the risk objection actually occurs).

---

## 7. Page architecture and section-by-section purpose

### Homepage — the section order is the argument

| # | Section | Purpose | Conversion mechanic |
|---|---|---|---|
| 1 | Hero | Who/what/why in 5 seconds | Dual CTA splits by intent: ready buyers → call, researchers → audit. Proof stats sit *above the fold* so claim and evidence are never separated by a scroll |
| 2 | Trust strip | Borrowed credibility at the moment scepticism peaks (~sec 6) | Familiarity heuristic |
| 3 | Problem | Earn the right to pitch | Self-recognition — "two of these are me" creates the internal yes before any offer |
| 4 | Differentiation (dark) | Why us, falsifiably | Colour inversion marks it as the argument's spine; four checkable commitments beat adjectives |
| 5 | Services | What you get | Every card links — scanners convert on the page matching their intent, not the homepage |
| 6 | Process | Kill fear of the unknown | Naming week one lowers the perceived risk of the *first call*, which is the real conversion |
| 7 | Case study | Specific > superlative | Constraint + mechanism + number is the credibility formula |
| 8 | Segments | Route by ICP | Self-selection raises relevance without diluting the homepage |
| 9 | Testimonials (dark) | Reassurance before price | Placed between offer and cost, where doubt spikes |
| 10 | Price anchor | Disqualify early, signal confidence | Publishing a floor removes the biggest unspoken hesitation and cuts wasted sales calls |
| 11 | FAQ | Pre-empt the six deal-killers | Also feeds FAQ-rich results and AI answer surfaces |
| 12 | Final CTA | Capture the not-yet-ready | Audit given equal visual weight to the call — most bottom-of-page traffic isn't ready to book |

### Service page template (used ×5)
Hero (outcome headline) → *"This is probably for you if…"* qualifier card →
itemised deliverables in four cards → **Our position** (a genuine opinion —
this is what makes a service page memorable rather than a spec sheet) →
proof → channel-specific FAQ → CTA band.

The "Our position" block is the differentiator. Every competitor lists the same
deliverables; almost none takes a position that could be disagreed with.

### Segment page template (used ×3)
Hero in their vocabulary → *"What we hear on the first call"* (their words,
verbatim-style) → six-card playbook → the metric that matters for this
segment → segment FAQ → CTA. The quoted-objections card is the highest-
performing element: it proves familiarity faster than any credential.

### `/free-audit/` — the interactive scorecard
Nine weighted questions, scored client-side, rendered instantly.

- **The score is ungated.** Gating it would roughly halve completions and
  poison the goodwill the tool exists to create.
- **The email buys the *teardown*,** not the score — a fair trade the visitor
  can evaluate.
- **Commitment escalation:** someone who has answered nine questions about
  their own account is invested before the form appears. This is why the form
  sits *after* the result, not before it.
- **The findings are diagnostic, not flattering.** Each names a mechanism and
  a cost, which is what makes the follow-up email welcome rather than spam.
- Score, grade, raw answers and flagged issues post with the form, so the
  first sales touch can be genuinely specific.

---

## 8. User journey

**Cold → customer, the three realistic paths:**

```
HIGH INTENT (~15% of conversions, ~50% of revenue)
  Google: "google ads agency toronto"
  → /services/google-ads/ → /pricing/ → /contact/ → call → proposal
  Time: 3–14 days. Site's job: price transparency + senior-staffing proof.

MID INTENT (~60% of conversions) ★ the main path
  Any page → /free-audit/ → score → email → teardown → /contact/
  Time: 1–6 weeks. Site's job: make the free thing genuinely good.

LOW INTENT / RESEARCH (~25%)
  Search: "how much should I spend on marketing"
  → /resources/* → /free-audit/ → nurture → months later, a trigger fires
  Time: 1–9 months. Site's job: be the thing they remember when it breaks.
```

Every page therefore carries **two exits**: one high-commitment (book a call)
and one low-commitment (free audit). A page with only a high-commitment exit
loses the 85% who aren't ready today.

---

## 9. Navigation

`Services · Who we serve · Work · Pricing · Resources · About` + `Free audit`
(ghost button) + `Book a call` (ember button).

- **Six items, no dropdowns.** Mega-menus increase choice paralysis on mobile
  and hide the hub pages that carry SEO weight. Hubs do the disambiguating.
- **Pricing stays in the nav.** It is the most-clicked item on almost every
  agency site. Hiding it doesn't create curiosity; it creates suspicion.
- **Two CTAs, visually ranked.** Ember is used *only* for the primary action,
  anywhere on the site — so the eye always knows where the commitment is.
- **Footer is a second sitemap**, carrying every service and segment page for
  both crawl equity and the users who scroll to the bottom to orient.

---

## 10. Trust elements, and where each is placed

| Element | Placement | Why there |
|---|---|---|
| Proof stats | Hero, above fold | Claim and evidence must not be separated |
| Client logos | Immediately after hero | Scepticism peaks at ~6 seconds |
| Falsifiable commitments | Section 4, dark band | Marks the argument's spine |
| Named senior strategist | Homepage, about, pricing | Directly answers the #2 pain |
| Published pricing | Nav + dedicated page | Confidence signal; disqualifier |
| "You own everything" | Pricing, about, homepage | Kills the hostage objection |
| Category exclusivity | Pricing, local segment page | Competitive-safety objection |
| **Published failure** | `/work/` | Strongest signal on the site |
| "What we don't do" list | Pricing, about | Specificity reads as honesty |
| Bad-fit list | `/who-we-serve/` | Turning work away is a credential |
| Real privacy commitments | `/free-audit/`, `/privacy/` | Removes lead-magnet dread |
| Response-time promise | `/contact/` | Reduces form abandonment |

**The governing idea:** trust is built by *volunteering costs*, not by
claiming benefits. Nine of the twelve elements above are things a weaker
competitor would omit.

---

## 11. CTA hierarchy

**Primary (ember, one per screen):** *Book a 20-minute call*
**Secondary (ghost):** *Score my ad account free*
**Tertiary (text link):** the relevant resource

Rules that keep it working:
- Ember appears once per viewport. A page with three primary buttons has none.
- CTA copy always names the cost of the action ("20-minute", "4 minutes",
  "no card needed"). Naming the cost raises click-through more than naming
  the benefit, because the hesitation is about time, not value.
- Micro-copy under every button removes the last objection: *"No contracts
  past 90 days · You own every account and asset."*
- Buttons never say "Learn more" or "Submit". They say what happens next.

---

## 12. SEO

### Target architecture
| Page | Primary intent | Example query family |
|---|---|---|
| `/services/google-ads/` | Commercial | google ads management / agency + city |
| `/services/meta-ads/` | Commercial | facebook ads agency, meta ads management |
| `/services/seo/` | Commercial | seo agency, local seo services |
| `/services/web-design/` | Commercial | landing page design, cro agency |
| `/who-we-serve/local-service-businesses/` | Commercial, segment | marketing for hvac / dentists / contractors |
| `/who-we-serve/ecommerce/` | Commercial, segment | ecommerce ppc agency, shopify ads agency |
| `/who-we-serve/b2b-saas/` | Commercial, segment | b2b demand gen agency |
| `/free-audit/` | Transactional | free google ads audit, ppc audit tool |
| `/resources/google-ads-wasted-spend/` | Informational | why is google ads not working, wasted ad spend |
| `/resources/marketing-budget/` | Informational | how much to spend on marketing / google ads |
| `/resources/agency-red-flags/` | Commercial-investigation | how to choose a marketing agency |

### Technical foundation shipped
- Clean directory URLs, one `<h1>` per page, semantic heading order.
- Unique title + meta description per page; canonical on every page.
- `ProfessionalService` JSON-LD sitewide; `FAQPage` JSON-LD on `/free-audit/`.
- Auto-generated `sitemap.xml` and `robots.txt` (excludes `noindex` pages).
- Open Graph + Twitter cards with a generated SVG share image.
- No render-blocking JS; CSS is a single file; fonts preconnected.
- Zero broken internal links (verified at build).

### Priorities after launch
1. **Location pages.** `/{service}-{city}/` for your three to five real
   service areas. This is where local commercial traffic actually is. Only
   build a page per city you can genuinely serve — thin doorway pages are a
   liability, not an asset.
2. **Google Business Profile.** For local intent the map pack outranks
   everything you can do on-site. Categories, services, weekly posts, review
   velocity.
3. **AI answer surfaces.** The resources are already structured for it —
   direct question headings, self-contained answers, explicit numbers. Add a
   short "key takeaways" block to each and keep the FAQ schema current.
4. **Reviews as content.** Google reviews with service and city language feed
   both the map pack and buyer confidence.
5. **Digital PR over link buying.** Local media, supplier co-marketing, data
   you can publish. Never paid link schemes.

---

## 13. Design direction

**Concept: "warm authority."** Performance-marketing sites default to blue
gradients, dark-mode dashboards and glassmorphism — which is the visual
language of the SaaS tools our clients already distrust. Ours reads like a
trusted advisor's office rather than a growth-hacking deck.

| Token | Value | Job |
|---|---|---|
| Paper | `#FBF8F2` | Warm canvas; reads as considered, not templated |
| Ink | `#12211C` | Near-black with a green cast; softer than pure black |
| Forest | `#0E3B2C` | Dark sections — the "argument" bands |
| Moss | `#2F6B52` | Eyebrows, links, quiet accents |
| **Ember** | `#C8461F` | **CTAs only.** The single saturated colour on screen |
| Amber | `#E0A42F` | Highlight, stars, focus rings |

**Type:** *Fraunces* (variable serif) for headings — warmth and a point of
view; *Inter* for everything else — neutral, legible at small sizes. The
contrast between a characterful serif and a neutral sans is what makes the
pages feel authored rather than assembled.

**Rules:**
- Ember is never used decoratively. One saturated element per viewport means
  the eye always finds the CTA without a scroll hunt.
- Section rhythm is fixed: eyebrow → H2 → lede → content. Predictable
  structure lowers cognitive load for scanners.
- Alternating `paper` / `paper-2` / `forest` bands give scroll rhythm and
  mark where the argument changes register.
- Motion is a single fade-and-rise on scroll, fully disabled under
  `prefers-reduced-motion`.
- Accessibility is a build requirement: AA contrast throughout, visible focus
  rings, skip link, semantic landmarks, keyboard-operable accordions
  (native `<details>`), 44px minimum touch targets.
- Performance budget: one CSS file, ~6KB of JS, no third-party scripts, no
  web fonts beyond two families. Speed is a conversion feature and it also
  lowers your paid CPCs via quality scores.

---

## 14. What to measure once it's live

| Metric | Target | Why this one |
|---|---|---|
| Scorecard start rate (of `/free-audit/` visits) | > 45% | Tests whether the intro paragraph earns the click |
| Scorecard completion rate | > 60% | Tests question count and clarity |
| Email capture (of completions) | > 35% | Tests whether the teardown offer is compelling |
| `/contact/` form conversion | > 8% | Tests whether the objection-handling works |
| Homepage → any commercial page | > 35% | Tests whether routing is clear |
| Call-to-client close rate | > 25% | Tests whether the site is qualifying properly |

If close rate is high but call volume is low, the site is over-qualifying —
loosen the pricing language. If call volume is high but close rate is low,
it's under-qualifying — publish more disqualifying detail. **The pricing page
is the throttle.**

### First three tests to run
1. **Hero headline.** "Marketing that earns its keep" vs. a directly
   problem-led alternative ("Find out what your ad spend is actually buying").
2. **Homepage CTA order.** Call-first vs. audit-first as the primary. Audit-
   first will lift total conversions and may lower call quality — measure to
   *booked calls*, not clicks.
3. **Scorecard length.** Nine questions vs. six. Shorter lifts completion;
   longer lifts commitment and lead quality. Only your close rate can settle it.
