<!-- Global Style Block — The Pick "Calm Kitchen" Design System -->
<style>
  :root {
    --bg: #1C1917;
    --bg-light: #F5F2ED;
    --clay: #B8876E;
    --sage: #7A9473;
    --cream: #E8E0D4;
    --surface: #2A2624;
    --muted: #A89F96;
    --border: rgba(184, 135, 110, 0.25);
    --card-radius: 16px;
  }

  /* ── Base ── */
  .slidev-page {
    background: var(--bg);
    color: var(--cream);
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
  }

  h1 {
    color: var(--clay) !important;
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
  }

  h2 {
    color: var(--sage) !important;
    font-weight: 600;
    letter-spacing: -0.02em;
  }

  h3 {
    color: var(--cream);
    font-weight: 600;
  }

  p {
    color: var(--cream);
    font-size: 1.1rem;
    line-height: 1.7;
  }

  /* ── Section (Chapter) Slides ── */
  .slidev-page[data-layout="section"] {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  .slidev-page[data-layout="section"] h1 {
    font-size: 6rem;
    font-weight: 800;
    color: var(--clay);
    letter-spacing: -0.04em;
    line-height: 1;
  }

  .slidev-page[data-layout="section"] h2 {
    font-size: 1.5rem;
    color: var(--sage);
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    margin-top: 0.5rem;
  }

  /* Chapter number circle */
  .chapter-num {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    border: 2px solid var(--clay);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 4rem;
    font-weight: 800;
    color: var(--clay);
    margin-bottom: 1.5rem;
  }

  /* ── Center Layout ── */
  .slidev-page[data-layout="center"] {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .slidev-page[data-layout="center"] h1 {
    font-size: 3.5rem;
  }

  .slidev-page[data-layout="center"] h2 {
    font-size: 1.5rem;
  }

  /* ── Two-Col Layout ── */
  .slidev-page[data-layout="two-cols"] .left {
    padding-right: 2rem;
  }

  .slidev-page[data-layout="two-cols"] .right {
    padding-left: 2rem;
    border-left: 1px solid var(--border);
  }

  /* ── Two-col list styling: bullet dots ── */
  .slidev-page[data-layout="two-cols"] ul {
    list-style: none;
    padding-left: 0;
    margin: 0;
  }

  .slidev-page[data-layout="two-cols"] ul li {
    padding: 0.5rem 0 0.5rem 1.75rem;
    position: relative;
    line-height: 1.6;
  }

  .slidev-page[data-layout="two-cols"] ul li::before {
    content: '';
    position: absolute;
    left: 0.25rem;
    top: 0.8rem;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--clay);
    opacity: 0.7;
  }

  /* Sub-level bullets */
  .slidev-page[data-layout="two-cols"] ul ul {
    list-style: none;
    padding-left: 0.5rem;
    margin-top: 0.25rem;
  }

  .slidev-page[data-layout="two-cols"] ul ul li {
    padding: 0.2rem 0 0.2rem 1.25rem;
    position: relative;
  }

  .slidev-page[data-layout="two-cols"] ul ul li::before {
    top: 0.5rem;
    width: 6px;
    height: 6px;
  }

  /* ── Tables ── */
  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    margin: 1.5rem 0;
    font-size: 1rem;
    border-radius: var(--card-radius);
    overflow: hidden;
    border: 1px solid var(--border);
  }

  thead th {
    background: var(--surface);
    color: var(--clay);
    font-weight: 600;
    padding: 1rem 1.25rem;
    text-align: left;
    border-bottom: 1px solid var(--border);
  }

  tbody td {
    padding: 0.85rem 1.25rem;
    color: var(--cream);
    border-bottom: 1px solid rgba(184, 135, 110, 0.12);
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  tbody tr {
    transition: background 0.2s;
  }

  tbody tr:hover {
    background: rgba(184, 135, 110, 0.06);
  }

  tbody td strong {
    color: var(--sage);
  }

  /* ── Comparison Table (3-col) ── */
  table.comparison {
    font-size: 0.95rem;
  }

  table.comparison thead th:first-child {
    color: var(--muted);
  }

  table.comparison thead th:nth-child(2) {
    color: var(--muted);
  }

  table.comparison thead th:nth-child(3) {
    color: var(--clay);
  }

  /* ── Quotes ── */
  blockquote {
    border-left: 3px solid var(--sage);
    padding: 1rem 1.5rem;
    margin: 1.5rem 0;
    color: var(--cream);
    font-style: italic;
    font-size: 1.15rem;
    line-height: 1.6;
    background: transparent;
  }

  /* ── Quote Layout ── */
  .slidev-page[data-layout="quote"] {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }

  /* ── Palette Swatches ── */
  .palette {
    display: flex;
    gap: 1rem;
    justify-content: center;
    margin: 2rem 0;
    flex-wrap: wrap;
  }

  .swatch {
    width: 100px;
    height: 100px;
    border-radius: 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    padding: 0 10px 10px;
    font-size: 0.65rem;
    color: var(--cream);
    border: 1px solid rgba(255,255,255,0.08);
    font-family: 'SF Mono', 'Fira Code', monospace;
    letter-spacing: 0.02em;
  }

  .swatch span.label {
    font-family: 'Inter', system-ui, sans-serif;
    font-size: 0.6rem;
    color: var(--muted);
    margin-top: 2px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  /* ── Footer / Tagline ── */
  .tagline {
    color: var(--muted);
    font-size: 1.1rem;
    margin-top: 2rem;
    letter-spacing: 0.02em;
  }

  /* ── Steps (ordered list with circles) ── */
  ol.steps {
    padding-left: 0;
    list-style: none;
    counter-reset: step-counter;
  }

  ol.steps li {
    counter-increment: step-counter;
    padding: 1rem 0 1rem 3.5rem;
    position: relative;
    color: var(--cream);
    line-height: 1.6;
    font-size: 1.05rem;
    border-bottom: 1px solid rgba(184, 135, 110, 0.1);
  }

  ol.steps li::before {
    content: counter(step-counter, decimal-leading);
    position: absolute;
    left: 0;
    top: 0.85rem;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    border: 2px solid var(--clay);
    color: var(--clay);
    font-weight: 700;
    font-size: 1.1rem;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* ── Algorithm formula ── */
  .formula-block {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--card-radius);
    padding: 2rem;
    margin: 1.5rem 0;
    text-align: center;
    font-size: 1.1rem;
    line-height: 2;
    color: var(--cream);
    overflow-x: auto;
  }

  /* ── Strikethrough for "What We Do NOT Do" ── */
  .crossed-out {
    text-decoration: line-through;
    color: var(--muted);
    opacity: 0.5;
  }

  /* ── Highlight label ── */
  .highlight {
    color: var(--clay);
    font-weight: 600;
  }

  .highlight-sage {
    color: var(--sage);
    font-weight: 600;
  }

  /* ── Responsive ── */
  @media (max-width: 768px) {
    .slidev-page[data-layout="two-cols"] .right {
      border-left: none;
      border-top: 1px solid var(--border);
      padding-left: 0;
      padding-top: 2rem;
    }

    .slidev-page[data-layout="two-cols"] .left {
      padding-right: 0;
    }

    .slidev-page[data-layout="section"] h1 {
      font-size: 4rem;
    }
  }
</style>

---
layout: center
class: 'text-center'
---

# The Pick
## Food Delivery, Curated by Flavour Profile

A food delivery platform that goes beyond restaurant browsing — it learns what you like and surfaces the best matching dishes, across every restaurant.

---
layout: center
class: 'text-center'
---

# The Pick
## Food Delivery, Curated by Flavour Profile

<div class="tagline">
Dish-first. Algorithm-first. Always free.
</div>

---
layout: section
---

<div class="chapter-num">1</div>
## The Problem

---
layout: two-cols
---

# The Problem

::left::

::
- 200+ dishes per restaurant
- Swiping through walls of menus is exhausting
- People with ADHD experience this most acutely
- **Decision fatigue kills conversion**
::

::right::

::
- Restaurants are the unit of discovery — not dishes
- You pick a restaurant, THEN scroll 50 items
- No personalisation — popularity-based ranking
- Every user sees the same feed
::

---
layout: quote
---

> "The problem isn't finding food. It's finding *your* food."

---
layout: section
---

<div class="chapter-num">2</div>
## The Solution

---
layout: two-cols
---

# The Solution

::left::

::
- The Pick learns **what you like** — not what restaurants you visit
- 10-dimension flavour profile: spicy, sour, sweet, bitter, salty, umami, rich, smoky, tangy, earthy
- Dishes ranked by **match score**, not popularity
- One dish at a time — never overwhelming
::

::right::

::
- One action per screen
- No countdown timers. No urgency. No banners.
- "Pick something else" — always visible, always accessible
- Designed explicitly for ADHD users
::

---
layout: center
class: 'text-center'
---

# How It Works

<div class="steps">
<li><strong>The Dish Game</strong> — swipe dishes, profile builds itself</li>
<li><strong>One-Off Check</strong> — dietary needs (optional — one tap to skip)</li>
<li><strong>Vibe Check</strong> — what's your mood tonight?</li>
<li><strong>The Reveal</strong> — one dish at a time, like a friend serving you</li>
</div>

---
layout: two-cols
---

# The Dish Game

::left::

::
- 5 dishes shown at a time
- Beautiful food photography
- Three options per dish: **I'm having this**, **Maybe**, **Not for me**
- Entire flavour profile built from this — no sliders, no questionnaires
::

::right::

::
- Feels like chatting, not filling out a form
- No wrong answers — gentle, no pressure
- Mix of cuisines discovers patterns, not categories
- "You're learning as we go — no rush"
::

---
layout: center
class: 'text-center'
---

# Your First Day

> "Here's your first day. These feel like you."

One dish at a time, like a friend sliding plates across a table.

- "This one's spicy, but in a good way"
- "This one's from that Korean place you said 'maybe' to"
- "Take your time. You can always say 'not today'."

---
layout: center
class: 'text-center'
---

# Post-Order Learning

After every order:

> "Was it as good as we thought?"

Simple 3-emotion reaction: **Yes** · **Meh** · **Nope**

Gentle follow-up: "Want me to adjust?"

> Profile grows and refines naturally over time

---
layout: section
---

<div class="chapter-num">3</div>
## The Algorithm

---
layout: two-cols
---

# The Matching Algorithm

::left::

::
1. **Hard filters** — dietary restrictions, allergies
2. **Flavour match** — cosine similarity (dish vector vs user profile)
3. **Context boost** — time of day, mood, weather
4. **Diversity penalty** — gently downweight recently ordered cuisines
5. **Result** — ranked list, curated to you
::

::right::

::
match_score =
&nbsp;&nbsp;dish_bonus × 0.35
+ flavour_sim × 0.30
+ cuisine_pref × 0.15
+ frequency_pen × 0.15
+ context_boost × 0.05
::

---
layout: two-cols
---

# Confidence Levels

::left::

::
| Orders | State |
|--------|-------|
| 0–5 | Conservative, safe picks |
| 5–20 | Profile sharpens |
| 20+ | Profile is precise |
::

::right::

::
- "You love sour, and this som tam is perfectly sharp"
- "You've ordered ramen three times this week"
- "This isn't like what you usually get — feels like an adventure"

The app explains <span class="highlight">why</span> — briefly, without jargon.
::

---
layout: center
class: 'text-center'
---

# The Home Feed

<table>
<thead>
<tr><th>Section</th><th style="width: 65%;">Purpose</th></tr>
</thead>
<tbody>
<tr><td><strong class="highlight-sage">Greeting</strong></td><td>Time & mood aware</td></tr>
<tr><td><strong class="highlight-sage">Your Pick</strong></td><td>One hero dish — "Order this" or "Show me more"</td></tr>
<tr><td><strong class="highlight-sage">Again & Again</strong></td><td>Your 5 repeat favourites — one tap reorder</td></tr>
<tr><td><strong class="highlight-sage">Try Something New</strong></td><td>Gentle discovery — 3-4 dishes with reasons</td></tr>
</tbody>
</table>

> Sections appear on scroll. Never all at once. Always calm.

---
layout: section
---

<div class="chapter-num">4</div>
## Design Language

---
layout: center
class: 'text-center'
---

# Calm Kitchen Palette

<div class="palette">
  <div class="swatch" style="background:#1C1917">#1C1917<span class="label">Background</span></div>
  <div class="swatch" style="background:#F5F2ED;color:#1C1917">#F5F2ED<span class="label">Light BG</span></div>
  <div class="swatch" style="background:#B8876E">#B8876E<span class="label">Accent</span></div>
  <div class="swatch" style="background:#7A9473">#7A9473<span class="label">Sage</span></div>
  <div class="swatch" style="background:#2A2624">#2A2624<span class="label">Surface</span></div>
</div>

> **No pure white. No pure black.** Warm tones throughout — like a kitchen, not a tech product.

---
layout: two-cols
---

# Design Principles

::left::

::
- <span class="highlight">No pure white</span> — harsh on eyes, triggers sensitivity
- <span class="highlight">No pure black</span> — too stark, harsh contrast
- <span class="highlight">Low saturation</span> — nothing fights for attention
- <span class="highlight">Warm undertones</span> — feel like food, like home
- <span class="highlight">Clay accent, not red/blue</span> — wooden plate, not urgency
::

::right::

::
- WCAG AA for all text
- Screen reader support
- Dynamic type to 200%
- 44×44pt minimum touch targets
- No colour-only information
- ADHD-friendly: one action, no timers

<span class="highlight">Not a feature. The foundation.</span>
::

---
layout: section
---

<div class="chapter-num">5</div>
## Privacy & Ethics

---
layout: two-cols
---

# Your Data Stays On Your Device

::left::

::
- <span class="highlight">Flavour profile</span> — built and stored on device
- <span class="highlight">Dietary restrictions</span> — never transmitted
- <span class="highlight">Order history</span> — never stored on servers
- <span class="highlight">Match scores</span> — computed locally
::

::right::

::
- Aggregate, anonymous metrics only
- How many orders today (across all users)
- Which dishes are popular (dish name + restaurant)
- Feature usage patterns (no user association)

"Your data stays on your device. Period."
::

---
layout: two-cols
---

# What Is Shareable vs Not

::left::

::
- Flavour dimensions (spicy, sour, sweet...)
- "Always Keep" dishes (user-controlled)
- Shareable flavour cards
- Challenges with friends (opt-in)
::

::right::

::
- Dietary restrictions / allergies
- Order history
- Match scores
- Anything from onboarding

<span style="color: var(--clay);"><strong>**Dietary information = health data. Non-negotiable.**</strong></span>
::

---
layout: section
---

<div class="chapter-num">6</div>
## Business Model

---
layout: two-cols
---

# How We Make Money

::left::

::
- <span class="highlight">Commission per order</span> — a small, fixed percentage
- Restaurants pay only when an order is placed
- No subscriptions, no pay-to-list, no "starter packages"
::

::right::

::
<span class="crossed-out">No subscription tiers for users</span>
<span class="crossed-out">No freemium model</span>
<span class="crossed-out">No ads. Ever.</span>
<span class="crossed-out">No dynamic commission</span>
<span class="crossed-out">No data selling</span>
<span class="crossed-out">No "premium picks"</span>
::

> **Free for users. Commission-only for restaurants.**

---
layout: two-cols
---

# Why Restaurants Should Care

::left::

::
- "That's $14.60 total, delivery included."
- "The restaurant gets $13.20. We keep $1.40."
- Optional transparency — never forced
::

::right::

::
- <span class="highlight">Visibility is purely algorithmic</span> — paying more changes nothing
- <span class="highlight">Dish-first discovery</span> — not restaurant-first
- Users discover **dishes**, not restaurants
- <span class="highlight">Every dish has a match reason</span>
::

> If your food matches user profiles, you get seen. No exceptions.

---
layout: section
---

<div class="chapter-num">7</div>
## Why Now

---
layout: two-cols
---

# The Gap in the Market

::left::

::
- Restaurant-first discovery model
- Walls of menu items
- Popularity-based ranking
- One-size-fits-all feed

This approach is broken for decision-fatigued users.
::

::right::

::
- Dish-first, not restaurant-first
- One dish at a time
- Personalised by flavour profile
- Built for decision fatigue
- <span class="highlight">Free for users. Period.</span>

The first food platform built for the psychology of how people actually make food decisions.
::

---
layout: center
class: 'text-center'
---

# Key Differentiators

<table class="comparison">
<thead>
<tr><th></th><th>Other Apps</th><th>The Pick</th></tr>
</thead>
<tbody>
<tr><td>Discovery</td><td>Restaurants</td><td><strong>Dishes</strong></td></tr>
<tr><td>Ranking</td><td>Popularity</td><td><strong>Flavour match</strong></td></tr>
<tr><td>Personalisation</td><td>None</td><td><strong>10-dim profile</strong></td></tr>
<tr><td>Accessibility</td><td>Afterthought</td><td><strong>Foundation</strong></td></tr>
<tr><td>Privacy</td><td>Data collected</td><td><strong>On-device only</strong></td></tr>
<tr><td>Cost</td><td>Subscriptions</td><td><strong>Always free</strong></td></tr>
<tr><td>Voice</td><td>Corporate</td><td><strong>Conversational</strong></td></tr>
</tbody>
</table>

---
layout: center
class: 'text-center'
---

# The Pick
## Food Delivery, Curated by Flavour Profile

---
layout: center
class: 'text-center'
---

<div style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">

<h1 style="font-size: 3.5rem; margin-bottom: 0.5rem;">Thank You</h1>

<h2 style="font-size: 1.3rem; margin-bottom: 2rem;">Food Delivery, Curated by Flavour Profile</h2>

<div class="tagline">
Dish-first. Algorithm-first. Always free.
</div>

</div>
