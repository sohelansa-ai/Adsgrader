# CLAUDE.md

Guidance for Claude Code / AI assistants working in this repository.

## 1. What this project is

**AdsGrader** — an AI-powered Google Ads toolkit for small businesses. It is a
**single-page, static HTML app** with **seven AI tools** (account audit, website
scan, competitor intel, industry insights, ad copy, keyword research, campaign
builder), a marketing landing page, a demo signup/login flow, and a Stripe
payment-link upsell. All AI output comes from the Anthropic Messages API.

There is **no framework, no build step, no package manager, no test suite, and no
dependencies** other than a Google Fonts stylesheet. The app is plain HTML + CSS +
vanilla JS, deployed to Netlify.

## 2. Repository layout — READ THIS FIRST

The repository root contains exactly one tracked file:

```
/
├── FINAL-FIXED.zip     ← the entire application lives inside this archive
└── CLAUDE.md           ← this file
```

**The source code is not checked in as loose files.** It is committed as a zip.
Inside the archive:

```
index.html                    2,516 lines — the whole app (CSS + markup + JS)
netlify.toml                  Netlify build config + /api/* redirect
netlify/functions/claude.js   Serverless proxy to the Anthropic API
```

### Working with the zip

To read or change application code you must unpack it, edit, and repack:

```bash
# Extract to a scratch dir (do NOT unpack into the repo root unless asked)
mkdir -p /tmp/ag && cd /tmp/ag
unzip -o /path/to/repo/FINAL-FIXED.zip

# ... edit index.html / netlify/functions/claude.js ...

# Repack, preserving the exact internal layout the zip expects
cd /tmp/ag
rm -f /path/to/repo/FINAL-FIXED.zip
zip -r /path/to/repo/FINAL-FIXED.zip index.html netlify.toml netlify/
```

Verify with `unzip -l FINAL-FIXED.zip` that the four entries are still at the
paths shown above — Netlify resolves `netlify/functions/` relative to the deploy
root, so nesting everything under an extra folder breaks the function.

Because the payload is a binary zip, `git diff` is useless for reviewing changes.
When you change app code, describe the diff in the commit message explicitly.

> If the user asks to make the repo normally diffable, the right change is to
> commit the three files at the root and delete the zip. Don't do that
> unprompted — it changes the deploy artifact.

## 3. Architecture

### 3.1 `index.html` — the whole client

One file, three regions:

| Lines        | Contents                                                        |
|--------------|-----------------------------------------------------------------|
| 8–898        | `<style>` — all CSS, custom properties, two media queries        |
| 900–1706     | `<body>` markup — three views + loading overlay + result screen  |
| 1707–2314    | `<script>` #1 — view routing, `callClaude`, all seven tool funcs |
| 2316–2499    | `<script>` #2 — auth, Stripe modal, **re-defines `openApp`/`closeApp`** |
| 2501–2514    | `<script>` #3 — `showToast`                                      |

### 3.2 View routing

Three top-level `<div class="view">` containers, toggled by adding/removing
`.active` (`.view{display:none} .view.active{display:block}`):

- `#view-auth` — signup / login (line ~903)
- `#view-landing` — marketing page, has `.active` on load (line ~1006)
- `#view-app` — the tool dashboard (line ~1221)

Switchers: `showLanding()`, `showAuth(tab)`, `openApp()`, `closeApp()`.

### 3.3 The seven tools

Inside `#view-app`, each tool is a `.tool-panel` shown one at a time by
`switchTool(id, el)`. `TOOL_IDS` is the canonical list:

| Tool ID      | Panel          | ID prefix | Runner                  | Output format |
|--------------|----------------|-----------|-------------------------|---------------|
| `audit`      | `#tool-audit`  | `a-`, `at-`, `audit-` | `runAudit()`        | strict JSON   |
| `website`    | `#tool-website`| `ws-`     | `runWebsiteScan()`      | markdown      |
| `competitor` | `#tool-competitor` | `ci-` | `runCompetitorIntel()`  | markdown      |
| `industry`   | `#tool-industry`| `ii-`    | `runIndustryInsights()` | markdown × 4  |
| `copy`       | `#tool-copy`   | `c-`, `copy-` | `runCopy()`         | strict JSON   |
| `keywords`   | `#tool-keywords`| `k-`, `kw-` | `runKeywords()`     | markdown      |
| `campaign`   | `#tool-campaign`| `cb-`    | `runCampaign()`         | markdown      |

Element IDs follow a strict per-tool prefix convention: `<prefix>-<field>` for
inputs, `<prefix>-btn` for the run button, `<prefix>-placeholder` /
`<prefix>-loading` / `<prefix>-output` for the three result-card states, and
`<prefix>-badge` for the status chip. Follow it when adding fields.

### 3.4 Anatomy of a tool panel

Every panel is the same shape — copy an existing one rather than inventing a new
layout:

```html
<div id="tool-X" class="tool-panel">
  <div class="panel-header"><div class="panel-title">…</div><div class="panel-sub">…</div></div>
  <div class="two-col">
    <div class="app-card">            <!-- LEFT: inputs -->
      <div class="app-card-head">…</div>
      <div class="app-card-body">
        <div class="fg"><label class="fl">…</label><input class="fi" id="x-field"></div>
        <button class="btn-run" id="x-btn" onclick="runX()">…</button>
      </div>
    </div>
    <div class="app-card">            <!-- RIGHT: results -->
      <div class="app-card-body">
        <div id="x-loading" class="loading-block">…</div>
        <div id="x-placeholder" class="placeholder">…</div>
        <div id="x-output" class="output-box"></div>
      </div>
    </div>
  </div>
</div>
```

Form control classes: `.fg` group, `.fl` label, `.fi` input, `.fs` select,
`.ft` textarea, `.btn-run` submit.

### 3.5 The runner function pattern

Every `runX()` follows the same seven steps. Match it exactly for new tools:

1. Read + `.trim()` inputs via `document.getElementById(...)`; on a missing
   required field call `showToast(...)` and `return`.
2. `setBtn('x-btn', true)` to disable the button.
3. `const iv = showLoading(title, subtitle, [step, step, …])` — the returned
   interval handle animates the step list (one step per 1.8 s).
4. Build `sys` (system prompt) and `msg` (user message) as template literals.
5. `const raw = await callClaude(sys, msg)` then `hideLoading(iv)`.
6. Render: **fork on `isMobile()`** — `showResult(title, html)` pushes a
   full-screen overlay on phones; otherwise hide `#x-placeholder`, drop the
   `.show` class from `#x-loading`, and write `fmt(raw)` into `#x-output`.
7. `catch` → `hideLoading(iv)`, `setBtn('x-btn', false)`, `showToast('Error: '+e.message)`.

### 3.6 Two prompt/response contracts

**Markdown mode** (website, competitor, industry, keywords, campaign) — the system
prompt says "Use ### headers", the user message enumerates the exact `###`
sections wanted, and the response is passed through `fmt()`.

`fmt()` is a tiny hand-rolled markdown subset — it only handles `**bold**`,
`###`/`##` → `<h3>`, `- ` → `<li>` wrapped in `<ul>`, and newlines → `<br>`.
Anything else (tables, code fences, numbered lists) renders as literal text, so
never ask the model for syntax `fmt()` can't handle.

**JSON mode** (audit, copy) — the system prompt says "Return ONLY valid JSON, no
markdown fences" and inlines the exact schema. The runner strips stray fences
with `raw.replace(/```json|```/g,'').trim()` before `JSON.parse`. `runAudit()`
falls back to rendering `fmt(raw)` if parsing fails; `runCopy()` does not and
will surface a toast error instead.

**Industry Insights** is the outlier: it issues **four** `callClaude` calls
concurrently via `Promise.all` (benchmarks / keywords / strategy / seasonal) and
fills four tab panes.

### 3.7 Shared helpers

| Helper | Purpose |
|---|---|
| `callClaude(system, user)` | Single API entry point — **all** model calls go through it |
| `fmt(text)` | Mini-markdown → HTML |
| `isMobile()` | `window.innerWidth < 768` — must stay in sync with the CSS breakpoint |
| `showLoading/hideLoading` | Full-screen overlay with animated step list |
| `showResult/closeResult` | Mobile full-screen result overlay (`#result-screen`) |
| `switchTool/switchTab/switchRsTab` | Panel and tab activation |
| `showToast(msg)` | Bottom toast; lazily creates `#toast`; the only error UI |
| `setBtn(id, disabled)` | Button enable/disable |
| `escJs(s)` | Escapes a string for embedding inside a single-quoted inline `onclick` |

### 3.8 Serverless backend

`netlify.toml` maps `/api/*` → `/.netlify/functions/:splat`, so
`netlify/functions/claude.js` is reachable at **`/api/claude`**.

The function: handles CORS preflight, rejects non-POST with 405, reads
`process.env.ANTHROPIC_API_KEY` (500 if unset), forwards
`{system, user}` to `https://api.anthropic.com/v1/messages` with
`anthropic-version: 2023-06-01`, and returns `{ text }` (or `{ error }`).

Model and limits are pinned **in the function**: `claude-sonnet-4-20250514`,
`max_tokens: 1000`. Changing the model or token budget means editing
`claude.js`, not the client.

## 4. Known issues / gotchas

Be aware of these before "fixing" what looks like a bug — and flag them rather
than silently changing behavior the user may be relying on.

1. **The client bypasses the proxy and cannot work as written.**
   `callClaude` (index.html:1783) POSTs directly to
   `https://api.anthropic.com/v1/messages` with **no `x-api-key` header**. That
   request fails on CORS and auth in every browser. The Netlify function exists
   precisely to fix this but is never called. The fix is to point the fetch at
   `/api/claude` and send `{system, user}` (the function already returns
   `{text}`, so only the URL, the removal of the model/max_tokens fields, and the
   `d.content?.[0]?.text` → `d.text` unwrap need to change). **Never** put an API
   key in `index.html`.

2. **`openApp` and `closeApp` are defined twice** (index.html:1709/1714 and
   :2467/:2486). The second `<script>` block wins — the auth-aware versions that
   hydrate `currentUser` from `localStorage` and set the avatar initials. Edit
   the *second* pair; the first is dead code.

3. **Auth is a demo, not authentication.** `handleSignup`/`handleLogin` store
   users — **including plaintext passwords** — in `localStorage` under `ag_users`,
   with `setTimeout` standing in for a network call. `handleGoogleAuth()` is a
   `prompt()` mock. Do not describe this as a login system, and do not put real
   user data through it.

4. **Payment is not enforced.** `goToStripe()` opens the payment link in a new
   tab and then calls `openApp()` regardless; `closeStripeModal()` also lets the
   user straight into the app. `STRIPE_LINK` is hardcoded at index.html:2323.

5. **Model output is injected as raw HTML.** `fmt()` does not escape input and
   the audit prompt explicitly asks the model for HTML strings that go into
   `innerHTML`. This is an XSS surface if any user-controlled text round-trips
   through the model. Keep it in mind when touching rendering.

6. **The mobile tab bar is missing Keyword Research.** The desktop sidebar lists
   all seven tools; `#tab-bar` (index.html:1667–1685) only has six. `keywords`
   is unreachable on mobile.

7. `renderAuditResult()` writes into `#audit-score-area` and hides
   `#audit-tabs-area`, so the desktop audit tabs (`#at-critical`/`#at-wins`/
   `#at-plan`) declared in the markup are never populated — the tabs are rebuilt
   inline as part of the injected HTML instead.

## 5. Conventions

- **Vanilla everything.** No frameworks, no bundler, no npm. Don't introduce a
  build step or a dependency without being asked.
- **Inline `onclick` handlers + global functions.** That is the established
  wiring; don't convert to `addEventListener` piecemeal.
- **Compact CSS/JS style.** Declarations on one line, no space after commas,
  `─` box-drawing comment banners in CSS and `══` banners in JS. Match it.
- **Design tokens live in `:root`** (`--bg`, `--ink`, `--accent`, `--ff-head`,
  `--ff-body`, …). Use the variables; do not hardcode hexes.
  Fonts: Instrument Serif (headings) + Epilogue (body).
- **Mobile-first CSS.** Base rules target phones; `@media(min-width:768px)`
  (line 622) layers on the desktop layout, `@media(max-width:767px)` (line 687)
  holds mobile-only overrides. 768 px is the single breakpoint and matches
  `isMobile()`.
- **Emoji in UI labels** (`🔍 Account Auditor`, `### 🎯 …`) is intentional
  throughout, in both the interface and the prompt section headers.
- **Prompts are Google Ads-domain specific** and lean Canadian/North American
  (defaults such as `'Canada'` appear in the website-scanner prompt). Prompts
  demand specificity — "Be brutally honest", "Give real, actionable keywords",
  exact character limits for RSA headlines (30 chars) and descriptions (90).

## 6. Adding a new tool — checklist

1. Add the id to `TOOL_IDS` (index.html:1720).
2. Add a `.sidebar-item` with `onclick="switchTool('x',this)"` (~line 1236).
3. Add a `.tab-item` with `id="tab-x"` to `#tab-bar` (~line 1667) — the mobile bar
   is narrow, check it still fits.
4. Add the `<div id="tool-x" class="tool-panel">` panel using the anatomy in §3.4,
   with consistent `x-` prefixed IDs.
5. Write `runX()` following the seven-step pattern in §3.5, including the
   `isMobile()` render fork and the try/catch.
6. Add the tool to the landing page's `#tools-section` list (~line 1098) and to
   the hero's "7 Tools · 1 Subscription" copy (~line 1018) if the count changes.

## 7. Development & deployment

**Local preview** — extract the zip and serve the folder statically:

```bash
cd /tmp/ag && python3 -m http.server 8080   # then open http://localhost:8080
```

A plain static server does **not** run the Netlify function, so `/api/claude`
404s. To exercise the AI path end to end use the Netlify CLI:

```bash
cd /tmp/ag
ANTHROPIC_API_KEY=sk-ant-… netlify dev      # serves the site + the function
```

**There are no tests, linters, or type checks in this repo.** Verification is
manual: load the page, exercise the tool you touched at both desktop and mobile
widths (the 768 px fork means a change often needs testing twice), and check the
browser console.

**Deploy** — Netlify, from the contents of the zip (drag-and-drop the archive or
connect the repo). Required environment variable: **`ANTHROPIC_API_KEY`**, set in
the Netlify site settings. There is no build command; `netlify.toml` only
declares the functions directory and the `/api/*` redirect.

## 8. Git workflow

- Remote: `https://github.com/sohelansa-ai/Adsgrader`; default branch `main`.
- Do development on the branch assigned for the task and push with
  `git push -u origin <branch>`. Never push to `main` without explicit permission.
- Do not open a pull request unless the user asks for one.
- Since the app ships as a binary zip, write commit messages that spell out what
  changed inside `index.html` / `claude.js` — the diff won't show it.
