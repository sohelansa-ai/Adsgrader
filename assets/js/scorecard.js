/* ---------------------------------------------------------------------------
   Ad Account Scorecard — the site's primary lead magnet.

   CRO intent: a prospect who has invested nine clicks answering questions
   about their own account is emotionally committed before we ever ask for
   an email. The score is computed and rendered client-side (instant payoff,
   no server round-trip), then the *detailed teardown* is what the email
   unlocks. Scoring is transparent and deterministic — no fake precision.
--------------------------------------------------------------------------- */
(function () {
  'use strict';

  var root = document.getElementById('scorecard');
  if (!root) return;

  var QUESTIONS = [
    {
      q: 'How is conversion tracking set up right now?',
      help: 'This is the single biggest predictor of wasted spend.',
      weight: 18,
      opts: [
        { t: 'Offline/CRM conversions imported — we track closed revenue', s: 1 },
        { t: 'Form fills and calls tracked, verified in the last 90 days', s: 0.75 },
        { t: 'Something is tracked, but nobody has checked it recently', s: 0.3,
          f: ['Unverified tracking', 'Roughly a third of the accounts we audit are optimising toward a conversion action that fires incorrectly. Every bidding decision inherits that error.'] },
        { t: 'No conversion tracking / not sure', s: 0, crit: true,
          f: ['No reliable conversion signal', 'Smart Bidding is guessing. Until a verified conversion fires, the platform optimises for cheap clicks rather than customers — this alone commonly accounts for 20–40% of wasted budget.'] }
      ]
    },
    {
      q: 'When did someone last add negative keywords?',
      help: 'Search-term hygiene, for Google Ads accounts.',
      weight: 12,
      opts: [
        { t: 'Within the last 30 days', s: 1 },
        { t: 'Within the last quarter', s: 0.6 },
        { t: 'Over six months ago', s: 0.2,
          f: ['Stale negative keyword list', 'Broad match and Performance Max expand into new queries every week. A list older than six months is no longer protecting the budget.'] },
        { t: 'Never / no idea', s: 0,
          f: ['No negative keyword governance', 'Without negatives, spend leaks into job seekers, DIY researchers, and competitor-brand curiosity clicks that will never convert.'] }
      ]
    },
    {
      q: 'How much of your budget sits in Performance Max or Advantage+?',
      help: 'Automated campaign types need guardrails, not blind trust.',
      weight: 10,
      opts: [
        { t: 'We use them with brand exclusions and asset-group segmentation', s: 1 },
        { t: 'We use them, mostly with default settings', s: 0.35,
          f: ['Unguarded automated campaigns', 'Default Performance Max absorbs branded search and reports it as new demand. Without brand exclusions you are paying a premium for traffic you already owned.'] },
        { t: "They're most of the account and we can't see inside them", s: 0.15,
          f: ['Black-box budget concentration', 'When one automated campaign holds most of the budget with no segmentation, there is no lever left to pull when performance slips.'] },
        { t: "We don't use them", s: 0.7 }
      ]
    },
    {
      q: 'Where does your ad traffic land?',
      help: 'Traffic quality can only ever be as good as the destination.',
      weight: 14,
      opts: [
        { t: 'Dedicated landing pages matched to each campaign', s: 1 },
        { t: 'A few key service pages, reasonably well matched', s: 0.6 },
        { t: 'Mostly the homepage', s: 0.2,
          f: ['Homepage as a landing page', 'A homepage asks the visitor to navigate; a landing page asks them to decide. Message-matched pages routinely convert two to three times better on the same traffic.'] },
        { t: 'Wherever the old campaigns were pointed', s: 0,
          f: ['Unowned destination strategy', 'Nobody is accountable for what happens after the click, which is where most of the conversion rate is won or lost.'] }
      ]
    },
    {
      q: 'How fast do you follow up with a new lead?',
      help: 'Speed-to-lead quietly decides your cost per sale.',
      weight: 12,
      opts: [
        { t: 'Under 5 minutes, automated', s: 1 },
        { t: 'Same business day', s: 0.5,
          f: ['Slow speed-to-lead', 'Inbound intent decays quickly. A lead contacted hours later competes against every other vendor the prospect messaged in the meantime.'] },
        { t: 'Next day or whenever someone gets to it', s: 0.15,
          f: ['Leads going cold in the inbox', 'You are paying full price for leads and then letting the cheapest part of the funnel — the follow-up — throw them away.'] },
        { t: 'No consistent process', s: 0, crit: true,
          f: ['No follow-up process', 'Increasing ad spend before fixing follow-up multiplies the leak rather than the revenue.'] }
      ]
    },
    {
      q: 'How often is ad creative or copy refreshed?',
      help: 'Especially critical on Meta, where fatigue is the default state.',
      weight: 10,
      opts: [
        { t: 'New concepts tested every 2–4 weeks', s: 1 },
        { t: 'Every couple of months', s: 0.55 },
        { t: 'Once or twice a year', s: 0.2,
          f: ['Creative fatigue', 'On Meta, frequency climbs and CPMs follow. Rising cost per result with flat spend is almost always a creative problem wearing a targeting costume.'] },
        { t: "It's the same set we launched with", s: 0,
          f: ['Static creative', 'The account has no testing engine, so performance can only decay from here.'] }
      ]
    },
    {
      q: 'What does your reporting actually show you?',
      help: 'What gets reported becomes what gets optimised.',
      weight: 12,
      opts: [
        { t: 'Revenue or booked jobs, tied back to campaigns', s: 1 },
        { t: 'Leads and cost per lead', s: 0.6 },
        { t: 'Clicks, impressions, CTR', s: 0.15,
          f: ['Vanity-metric reporting', 'Traffic metrics tell you the ads ran. They cannot tell you whether the money worked, so nobody can make a confident budget decision.'] },
        { t: 'We get a monthly PDF nobody reads', s: 0,
          f: ['No decision-grade reporting', 'A report that does not change a decision is an invoice with charts on it.'] }
      ]
    },
    {
      q: 'Do you know your cost per acquisition and your target?',
      help: 'The number that turns advertising into arithmetic.',
      weight: 12,
      opts: [
        { t: 'Both, including lead-to-sale close rate', s: 1 },
        { t: 'We know CPA but not what it should be', s: 0.45,
          f: ['No target CPA', 'Without a ceiling derived from margin and close rate, "expensive" is a feeling rather than a threshold.'] },
        { t: 'We know roughly what we spend', s: 0.15,
          f: ['Spend without unit economics', 'Budget decisions are being made on gut feel. That is survivable at small spend and expensive at scale.'] },
        { t: 'Neither', s: 0, crit: true,
          f: ['Unknown unit economics', 'There is currently no way to tell a profitable campaign from an unprofitable one, which makes every optimisation a coin flip.'] }
      ]
    },
    {
      q: 'Who touches the account week to week?',
      help: 'Ownership predicts consistency.',
      weight: 10,
      opts: [
        { t: 'A specialist, on a documented weekly cadence', s: 1 },
        { t: 'An agency, though we rarely hear from them', s: 0.4,
          f: ['Low-touch account management', 'Quiet accounts drift. If nothing has changed in the account this month, the platform defaults are running your budget.'] },
        { t: 'Me, between everything else', s: 0.3,
          f: ['Owner-managed under time pressure', 'The work is not hard so much as relentless. It is the first thing to slip in a busy week, and the account notices.'] },
        { t: 'Honestly, nobody', s: 0, crit: true,
          f: ['Unmanaged account', 'Spend is running on autopilot against auctions that change daily.'] }
      ]
    }
  ];

  var state = { i: 0, answers: [] };
  var elBody = root.querySelector('[data-tool-body]');
  var elFill = root.querySelector('[data-tool-fill]');
  var elProg = root.querySelector('[data-tool-progress]');

  function esc(str) {
    return String(str).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function renderQuestion() {
    var q = QUESTIONS[state.i];
    var pct = (state.i / QUESTIONS.length) * 100;
    elFill.style.width = pct + '%';
    elProg.textContent = 'Question ' + (state.i + 1) + ' of ' + QUESTIONS.length;

    var html = '<div class="q-num">Step ' + (state.i + 1) + '</div>' +
      '<h3 class="q-text">' + esc(q.q) + '</h3>' +
      '<p class="q-help">' + esc(q.help) + '</p><div class="opts">';
    q.opts.forEach(function (opt, idx) {
      html += '<button type="button" class="opt" data-opt="' + idx + '">' +
        '<span class="opt-key">' + String.fromCharCode(65 + idx) + '</span>' +
        '<span>' + esc(opt.t) + '</span></button>';
    });
    html += '</div><div class="tool-nav">' +
      (state.i > 0 ? '<button type="button" class="link-btn" data-back>&larr; Back</button>' : '<span></span>') +
      '<span class="small">No email required to see your score</span></div>';

    elBody.innerHTML = html;
    elBody.querySelectorAll('[data-opt]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.answers[state.i] = parseInt(btn.dataset.opt, 10);
        state.i += 1;
        if (state.i >= QUESTIONS.length) { renderResult(); } else { renderQuestion(); }
        elBody.scrollIntoView({ block: 'nearest' });
      });
    });
    var back = elBody.querySelector('[data-back]');
    if (back) back.addEventListener('click', function () { state.i -= 1; renderQuestion(); });
  }

  function grade(score) {
    if (score >= 85) return { label: 'Well run', tone: 'ok', note: 'Your fundamentals are in place. The remaining gains come from testing velocity and margin-level measurement rather than repair work.' };
    if (score >= 70) return { label: 'Solid, leaking', tone: 'ok', note: 'The account works, but a handful of fixable gaps are quietly taxing every dollar you spend.' };
    if (score >= 50) return { label: 'At risk', tone: 'warn', note: 'Enough of the foundation is missing that performance is being decided by platform defaults rather than by you.' };
    if (score >= 30) return { label: 'Leaking badly', tone: 'warn', note: 'Several compounding issues are present. Fixing measurement first will usually change the numbers faster than any bid adjustment.' };
    return { label: 'Critical', tone: 'bad', note: 'The account is spending without the feedback loop needed to improve. This is fixable, and the first 30 days usually move the most.' };
  }

  function renderResult() {
    elFill.style.width = '100%';
    elProg.textContent = 'Your result';

    var total = 0, max = 0, findings = [], critical = 0;
    QUESTIONS.forEach(function (q, idx) {
      var opt = q.opts[state.answers[idx]];
      max += q.weight;
      total += q.weight * opt.s;
      if (opt.f) findings.push({ title: opt.f[0], body: opt.f[1], tone: opt.s <= 0.2 ? 'bad' : 'warn' });
      if (opt.crit) critical += 1;
    });

    var score = Math.round((total / max) * 100);
    var g = grade(score);
    var ringColour = g.tone === 'ok' ? 'var(--ok)' : g.tone === 'warn' ? 'var(--amber)' : 'var(--ember)';

    var html =
      '<div class="center">' +
        '<div class="score-ring" style="background:conic-gradient(' + ringColour + ' ' + (score * 3.6) + 'deg, var(--line) 0);">' +
          '<div style="width:118px;height:118px;border-radius:50%;background:var(--surface);display:grid;place-items:center;">' +
            '<b>' + score + '</b><span>out of 100</span>' +
          '</div>' +
        '</div>' +
        '<div class="pill pill--' + g.tone + '">' + esc(g.label) + '</div>' +
        '<p class="lede mt-3" style="margin-inline:auto;">' + esc(g.note) + '</p>' +
      '</div>';

    if (findings.length) {
      html += '<h3 style="margin-top:2rem;font-size:1.2rem;">What we would look at first</h3>' +
        '<div style="margin-top:.75rem;">';
      findings.slice(0, 5).forEach(function (f) {
        html += '<div class="finding"><span class="finding-dot finding-dot--' + f.tone + '"></span>' +
          '<div><h4>' + esc(f.title) + '</h4><p>' + esc(f.body) + '</p></div></div>';
      });
      html += '</div>';
      if (findings.length > 5) {
        html += '<p class="small mt-3">' + (findings.length - 5) + ' further issue' +
          (findings.length - 5 === 1 ? '' : 's') + ' identified — included in your full teardown.</p>';
      }
    } else {
      html += '<div class="finding" style="margin-top:2rem;"><span class="finding-dot finding-dot--ok"></span>' +
        '<div><h4>No structural red flags</h4><p>Nothing in your answers points to a foundational problem. Your teardown will focus on scale: incrementality, creative testing cadence, and margin-level measurement.</p></div></div>';
    }

    html +=
      '<div style="margin-top:2rem;padding-top:1.75rem;border-top:1px solid var(--line);">' +
      '<h3 style="font-size:1.35rem;">Get the full teardown</h3>' +
      '<p style="margin-top:.5rem;max-width:52ch;">A senior strategist reviews your answers against your live account and sends back a written breakdown: what each issue is costing you monthly, the fix, and the order to do it in. Free, and yours whether or not we ever work together.</p>' +
      '<form class="form" style="margin-top:1.25rem;" name="scorecard" method="POST" data-netlify="true" netlify-honeypot="company-website" action="/thank-you/" data-attribution>' +
        '<input type="hidden" name="form-name" value="scorecard">' +
        '<input type="hidden" name="score" value="' + score + '">' +
        '<input type="hidden" name="grade" value="' + esc(g.label) + '">' +
        '<input type="hidden" name="answers" value="' + esc(state.answers.join(',')) + '">' +
        '<input type="hidden" name="flags" value="' + esc(findings.map(function (f) { return f.title; }).join(' | ')) + '">' +
        '<p class="hp"><label>Do not fill this in <input name="company-website" tabindex="-1" autocomplete="off"></label></p>' +
        '<div class="field-row">' +
          '<div class="field"><label for="sc-name">First name</label><input id="sc-name" name="name" required autocomplete="given-name"></div>' +
          '<div class="field"><label for="sc-email">Work email</label><input id="sc-email" type="email" name="email" required autocomplete="email"></div>' +
        '</div>' +
        '<div class="field"><label for="sc-site">Website <span class="hint">so we can look at the real account</span></label><input id="sc-site" name="website" placeholder="yourbusiness.ca" required></div>' +
        '<div class="field"><label for="sc-spend">Monthly ad spend</label><select id="sc-spend" name="spend">' +
          '<option>Under $2,000</option><option>$2,000 – $5,000</option><option>$5,000 – $15,000</option>' +
          '<option>$15,000 – $50,000</option><option>$50,000+</option><option>Not running ads yet</option>' +
        '</select></div>' +
        '<button class="btn btn--primary btn--lg btn--block" type="submit">Send my teardown</button>' +
        '<p class="form-note">One email with your teardown. No newsletter, no sequence, no reselling your details — see our <a href="/privacy/">privacy policy</a>.</p>' +
      '</form></div>';

    if (critical >= 2) {
      html += '<p class="small mt-3" style="text-align:center;">Two or more critical gaps came up. If you would rather talk it through, ' +
        '<a href="/contact/">book a 20-minute call</a> instead.</p>';
    }

    elBody.innerHTML = html;
    elBody.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }

  var start = root.querySelector('[data-tool-start]');
  if (start) {
    start.addEventListener('click', function () {
      start.closest('[data-tool-intro]').hidden = true;
      root.querySelector('[data-tool-shell]').hidden = false;
      renderQuestion();
    });
  } else {
    renderQuestion();
  }
})();
