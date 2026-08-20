# AdsGrader

An all-in-one Google Ads toolkit for small business owners — seven AI-powered tools
(account audit, website scan, competitor intel, industry benchmarks, ad copy,
keyword research, campaign builder) behind a single subscription.

## Layout

```
index.html                  Entire front end: landing, auth and app workspace
netlify.toml                Netlify build config + /api/* → functions redirect
netlify/functions/claude.js Server-side proxy to the Anthropic Messages API
FINAL-FIXED.zip             Packed copy of the three files above, for manual upload
```

The front end is a single self-contained file. There is no build step — open
`index.html` directly, or serve the folder with any static server.

## Local development

```bash
npx serve .          # static only; the AI tools need the function, see below
netlify dev          # serves the site *and* netlify/functions on /api/claude
```

## Configuration

The AI tools call `POST /api/claude`, which Netlify redirects to
`netlify/functions/claude.js`. That function needs one environment variable:

| Variable            | Where to set it                                    |
| ------------------- | -------------------------------------------------- |
| `ANTHROPIC_API_KEY` | Netlify → Site settings → Environment variables     |

Without it the function returns `500 API key not configured on server` and every
tool surfaces that as an error toast. The key is only ever read server-side — it
is never exposed to the browser.

The Stripe payment link is set at the top of the auth script block in
`index.html` (`const STRIPE_LINK = …`).

## Known stubs

- **Google sign-in** (`handleGoogleAuth`) is not wired to OAuth yet; it directs
  users to the email form instead.
- **Accounts** are stored in `localStorage`, not a backend. Passwords are kept in
  plain text in the browser, so this is a demo flow only — replace it with a real
  auth provider before taking payments.

## Repacking the deploy zip

```bash
zip -r FINAL-FIXED.zip index.html netlify.toml netlify -x '.*'
```
