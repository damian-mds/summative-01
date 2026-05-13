---
theme: default
colorScheme: dracula
favicon: "🍽️"
class: "text-justify"
lang: en-US
transition: fade-out
highlighter: shiki
---

<style>
  /* ===== GLOBAL TYPOGRAPHY ===== */
  h1 {
    font-weight: 800;
    letter-spacing: -0.02em;
  }
  h2 {
    font-weight: 700;
    letter-spacing: -0.01em;
  }

  /* ===== TITLE SLIDE ===== */
  .title-slide {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;
  }
  .title-slide .emoji {
    font-size: 80px;
    margin-bottom: 16px;
    animation: float 3s ease-in-out infinite;
  }
  .title-slide h1 {
    font-size: 64px;
    background: linear-gradient(135deg, var(--slidev-theme-primary), #7b68ee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .title-slide .subtitle {
    font-size: 22px;
    color: var(--slidev-theme-text-dim);
    max-width: 540px;
    line-height: 1.6;
    margin-top: 12px;
  }
  .title-slide .tagline {
    font-size: 15px;
    color: var(--slidev-theme-text-dim);
    margin-top: 32px;
    opacity: 0.6;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  /* ===== FLOAT ANIMATION ===== */
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
  }

  /* ===== PROBLEM BLOCK ===== */
  .problem-block {
    background: var(--slidev-code-bg);
    border-left: 4px solid var(--slidev-theme-primary);
    padding: 24px 28px;
    border-radius: 0 12px 12px 0;
    font-size: 20px;
    line-height: 1.7;
    margin: 16px 0;
  }
  .problem-list li {
    font-size: 18px;
    margin-bottom: 10px;
    line-height: 1.5;
  }

  /* ===== QUOTE SLIDE ===== */
  .quote-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;
  }
  .quote-slide blockquote {
    font-size: 24px;
    font-style: italic;
    line-height: 1.6;
    max-width: 700px;
    color: var(--slidev-theme-text);
    border: none;
    padding: 0;
  }
  .quote-slide .attribution {
    margin-top: 20px;
    font-size: 14px;
    color: var(--slidev-theme-primary);
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  /* ===== AUDIENCE GRID ===== */
  .audience-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-top: 20px;
  }
  .audience-card {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 24px;
    border-top: 3px solid var(--slidev-theme-primary);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .audience-card h3 {
    font-size: 17px;
    margin-bottom: 10px;
    color: var(--slidev-theme-primary);
  }
  .audience-card p {
    font-size: 15px;
    color: var(--slidev-theme-text-dim);
    line-height: 1.5;
  }

  /* ===== BRAINSTORM LAYOUT ===== */
  .brainstorm {
    display: grid;
    grid-template-columns: 1fr 1.3fr;
    gap: 24px;
    margin-top: 12px;
  }
  .brainstorm .insight {
    background: var(--slidev-code-bg);
    border-left: 3px solid var(--slidev-theme-primary);
    padding: 20px;
    border-radius: 0 10px 10px 0;
  }
  .brainstorm .insight .label {
    font-size: 13px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--slidev-theme-primary);
    margin-bottom: 8px;
  }
  .brainstorm .insight .quote {
    font-size: 18px;
    font-style: italic;
    margin-bottom: 12px;
  }
  .brainstorm .principles {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .principle-item {
    background: var(--slidev-code-bg);
    padding: 14px 18px;
    border-radius: 8px;
    font-size: 16px;
    display: flex;
    gap: 10px;
    align-items: center;
  }
  .principle-item .num {
    background: var(--slidev-theme-primary);
    color: white;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 700;
    flex-shrink: 0;
  }

  /* ===== APP CONCEPT ===== */
  .concept-hero {
    background: linear-gradient(135deg, var(--slidev-code-bg), rgba(194, 112, 63, 0.08));
    border: 1px solid rgba(194, 112, 63, 0.2);
    border-radius: 16px;
    padding: 28px;
    text-align: center;
    margin: 12px 0;
  }
  .concept-hero .emoji {
    font-size: 56px;
    display: block;
    margin-bottom: 8px;
  }
  .concept-hero h3 {
    font-size: 28px;
    color: var(--slidev-theme-primary);
    margin-bottom: 4px;
  }
  .concept-hero .desc {
    font-size: 16px;
    line-height: 1.5;
  }
  .concept-hero .tags {
    font-size: 14px;
    color: var(--slidev-theme-text-dim);
    margin-top: 8px;
  }
  .alt-names {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
    margin-top: 16px;
  }
  .alt-name {
    background: var(--slidev-code-bg);
    padding: 16px;
    border-radius: 10px;
    text-align: center;
  }
  .alt-name h4 {
    font-size: 18px;
    color: var(--slidev-theme-secondary);
    margin-bottom: 6px;
  }
  .alt-name .tags {
    font-size: 13px;
    color: var(--slidev-theme-text-dim);
  }

  /* ===== FLOW DIAGRAM ===== */
  .flow-diagram {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0;
    margin: 20px 0;
  }
  .flow-node {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 20px 24px;
    text-align: center;
    min-width: 160px;
    transition: transform 0.2s ease;
  }
  .flow-node .icon {
    font-size: 32px;
    display: block;
    margin-bottom: 6px;
  }
  .flow-node h4 {
    font-size: 16px;
    margin-bottom: 4px;
  }
  .flow-node small {
    font-size: 12px;
    color: var(--slidev-theme-text-dim);
  }
  .flow-arrow {
    font-size: 24px;
    color: var(--slidev-theme-primary);
    padding: 0 8px;
  }

  /* ===== OPPORTUNITY CARDS ===== */
  .opportunity {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 12px;
  }
  .opp-card {
    background: var(--slidev-code-bg);
    padding: 16px 20px;
    border-radius: 10px;
    font-size: 17px;
    line-height: 1.5;
    border-left: 3px solid;
  }
  .opp-card:nth-child(1) { border-color: var(--slidev-theme-secondary); }
  .opp-card:nth-child(2) { border-color: var(--slidev-theme-primary); }
  .opp-card:nth-child(3) { border-color: var(--slidev-theme.tertiary || '#50c878'); }

  /* ===== ONBOARDING STEPS ===== */
  .steps-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }
  .step-row {
    display: flex;
    gap: 14px;
    align-items: flex-start;
    padding: 10px 0;
  }
  .step-num {
    background: var(--slidev-theme-primary);
    color: white;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .step-text {
    font-size: 16px;
    line-height: 1.5;
  }
  .step-text strong {
    color: var(--slidev-theme-primary);
  }

  /* ===== FEATURE CARDS ===== */
  .feature-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 16px;
  }
  .feature-card {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 20px;
    border: 1px solid rgba(255, 255, 255, 0.04);
    transition: transform 0.2s ease;
  }
  .feature-card .icon {
    font-size: 24px;
    display: block;
    margin-bottom: 8px;
  }
  .feature-card h4 {
    font-size: 16px;
    margin-bottom: 6px;
  }
  .feature-card p {
    font-size: 14px;
    color: var(--slidev-theme-text-dim);
    line-height: 1.4;
  }

  /* ===== RESEARCH PLAN ===== */
  .research-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 12px;
  }
  .research-card {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 20px;
  }
  .research-card h3 {
    font-size: 17px;
    margin-bottom: 12px;
  }
  .research-card ul {
    font-size: 15px;
    color: var(--slidev-theme-text-dim);
    line-height: 1.6;
  }
  .research-card li {
    margin-bottom: 6px;
  }
  .research-full {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 20px;
    margin-top: 14px;
  }
  .research-full h3 {
    font-size: 17px;
    margin-bottom: 12px;
  }
  .research-tags {
    display: flex;
    gap: 16px;
    font-size: 14px;
    color: var(--slidev-theme-text-dim);
  }

  /* ===== INTERVIEW QUESTIONS ===== */
  .questions-list {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 12px;
  }
  .question-item {
    display: flex;
    gap: 10px;
    font-size: 16px;
    line-height: 1.5;
    padding: 6px 0;
  }
  .question-num {
    color: var(--slidev-theme-primary);
    font-weight: 700;
    flex-shrink: 0;
    width: 20px;
  }

  /* ===== NEXT STEPS / CHECKLIST ===== */
  .checklist {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 12px;
  }
  .check-item {
    display: flex;
    gap: 10px;
    align-items: center;
    font-size: 17px;
    padding: 8px 14px;
    background: var(--slidev-code-bg);
    border-radius: 8px;
  }

  /* ===== THANK YOU ===== */
  .thankyou {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 100%;
    text-align: center;
  }
  .thankyou .emoji {
    font-size: 72px;
    margin-bottom: 16px;
    animation: float 3s ease-in-out infinite;
  }
  .thankyou h1 {
    font-size: 56px;
    background: linear-gradient(135deg, var(--slidev-theme-primary), #7b68ee);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .thankyou .tagline {
    font-size: 20px;
    color: var(--slidev-theme-text-dim);
    margin-top: 8px;
  }
  .thankyou .sub {
    font-size: 14px;
    color: var(--slidev-theme-text-dim);
    margin-top: 24px;
    opacity: 0.6;
  }

  /* ===== FLAVOUR GRID ===== */
  .flavour-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
    margin-top: 12px;
  }
  .flavour-item {
    background: var(--slidev-code-bg);
    border-radius: 12px;
    padding: 20px 12px;
    text-align: center;
    border: 1px solid rgba(255, 255, 255, 0.04);
    transition: transform 0.2s ease;
  }
  .flavour-item .emoji {
    font-size: 28px;
    display: block;
    margin-bottom: 6px;
  }
  .flavour-item h4 {
    font-size: 14px;
  }
</style>

# Umami

## Food Delivery, Curated by Flavour Profile

<small class="text-[#888] mt-4">A simplified ordering experience for time-pressed, cognitively overloaded users</small>

<div class="text-[12px] text-[#666] uppercase tracking-widest mt-12">Research Proposal &mdash; 2026</div>

---

## The Problem

<div class="problem-block">

> Time-pressed and cognitively overloaded individuals (millennials and Gen Z) experience decision fatigue from unstructured, high-volume catalogues on food delivery apps, resulting in skipped meals, default choices, and reduced satisfaction.

</div>

<ul class="problem-list space-y-2 mt-6">
  <li>Users face overwhelming menus with hundreds of options</li>
  <li>Leads to skipped meals, defaulting to familiar orders, or lower satisfaction</li>
  <li>Especially acute for people with ADHD, busy schedules, or mental fatigue</li>
</ul>

---

<div class="quote-slide">

<blockquote>
"I have ADHD and am that guy who will sit with an unfamiliar menu in his hands while everyone slowly finishes their complimentary water."
</blockquote>

<div class="attribution">&mdash; Real user, real struggle</div>

</div>

---

## Who We're Designing For

<div class="audience-grid">

<div class="audience-card">
  <h3>Millennials & Gen Z</h3>
  <p>Active food delivery app users</p>
</div>
<div class="audience-card">
  <h3>Time-Poor & Mentally Drained</h3>
  <p>Need fast, simple path to order</p>
</div>
<div class="audience-card">
  <h3>People with ADHD</h3>
  <p>Struggle with open-ended choice</p>
</div>
<div class="audience-card">
  <h3>Everyone who hates decision fatigue</h3>
  <p>Want fewer, better choices</p>
</div>

</div>

---

## Brainstorm Origins

<div class="brainstorm">

<div class="insight">
  <div class="label">The Inspiration</div>
  <div class="quote">"Uber Eats order bot"</div>
  <p style="font-size: 15px; color: var(--slidev-theme-text-dim); margin-top: 8px;">
    Too many choices paralyze decisions
  </p>
</div>

<div class="principles">
  <div class="label" style="font-size: 13px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--slidev-theme-primary); margin-bottom: 10px;">Guiding Principles</div>
  <div class="principle-item"><span class="num">1</span> Start with passions</div>
  <div class="principle-item"><span class="num">2</span> Solve a specific part, not the whole problem</div>
  <div class="principle-item"><span class="num">3</span> Keep it simple &mdash; no unnecessary complexity</div>
  <div class="principle-item"><span class="num">4</span> Interview the target audience</div>
</div>

</div>

---

## The App Concept: Umami

<div class="concept-hero">
  <span class="emoji">🍜</span>
  <h3>Umami</h3>
  <div class="desc">One of the five basic tastes, referring to the deep, savoury quality.</div>
  <div class="tags">savoury &bull; depth &bull; richness &bull; flavour expertise</div>
</div>

<p style="font-size: 16px; line-height: 1.6; margin-top: 14px;">
  Instead of scrolling through entire menus, the app learns what you like and surfaces the best matching dishes across all partner restaurants.
</p>

<div class="alt-names">
  <div class="alt-name">
    <h4>Umami</h4>
    <div class="tags">savourite &bull; depth &bull; richness</div>
  </div>
  <div class="alt-name">
    <h4>The Pick</h4>
    <div class="tags">trust &bull; curation &bull; guidance</div>
  </div>
</div>

---

## The Core Issue: Abundance of Choice

<div class="flow-diagram">

<div class="flow-node">
  <span class="icon">⏰</span>
  <h4>Modern Life</h4>
  <small>Saturated with options</small>
</div>
<span class="flow-arrow">&#8594;</span>
<div class="flow-node">
  <span class="icon">📱</span>
  <h4>Massive Menus</h4>
  <small>Unstructured catalogues</small>
</div>
<span class="flow-arrow">&#8594;</span>
<div class="flow-node">
  <span class="icon">😵</span>
  <h4>Decision Fatigue</h4>
  <small>Analysis paralysis</small>
</div>

</div>

<div class="opportunity">
  <div class="opp-card">
    <strong>Build a tool</strong> that helps the user decide what to do in any given moment
  </div>
  <div class="opp-card">
    <strong>Narrow focus</strong> into a specific niche &mdash; flavour-based curation &mdash; for stronger product identity
  </div>
  <div class="opp-card">
    <strong>Curate</strong> from a set of preliminary options instead of showing every menu item
  </div>
</div>

---

## How It Works: The Onboarding Flow

<div class="steps-container">

<div class="step-row">
  <span class="step-num">1</span>
  <div class="step-text"><strong>Welcome</strong> &mdash; <em>"You don't have to scroll through a thousand dishes tonight. I've got you."</em></div>
</div>
<div class="step-row">
  <span class="step-num">2</span>
  <div class="step-text"><strong>The Dish Game</strong> &mdash; 5 dishes at a time. Tap "I'm having this", "Maybe", or "Not for me".</div>
</div>
<div class="step-row">
  <span class="step-num">3</span>
  <div class="step-text"><strong>Dietary Toggles</strong> &mdash; Vegetarian, halal, allergies. Or skip: <em>"None &mdash; I eat everything."</em></div>
</div>
<div class="step-row">
  <span class="step-num">4</span>
  <div class="step-text"><strong>Vibe Check</strong> &mdash; Comfort food, trying something new, late night, date night.</div>
</div>
<div class="step-row">
  <span class="step-num">5</span>
  <div class="step-text"><strong>The Reveal</strong> &mdash; <em>"Here's your first day. These feel like you."</em> One dish at a time.</div>
</div>

</div>

---

## Key Features

<div class="feature-grid">

<div class="feature-card">
  <span class="icon">🎯</span>
  <h4>Flavour Profile System</h4>
  <p>10 dimensions &mdash; built through dish selection, no sliders or questionnaires</p>
</div>
<div class="feature-card">
  <span class="icon">⭐</span>
  <h4>Always Keep Dishes</h4>
  <p>3&ndash;5 anchor dishes you always want to see recommended</p>
</div>
<div class="feature-card">
  <span class="icon">🏠</span>
  <h4>Smart Curation</h4>
  <p>Home feed ranked by match score, not by restaurant</p>
</div>
<div class="feature-card">
  <span class="icon">🧭</span>
  <h4>Discovery Tiers</h4>
  <p>Guided (app picks everything) &rarr; Balanced (mix) &rarr; Free (user browses)</p>
</div>

</div>

---

## Research Plan

<div class="research-grid">

<div class="research-card">
  <h3 style="color: var(--slidev-theme-secondary);">Primary Research</h3>
  <ul>
    <li>Interview current food delivery app users</li>
    <li>Identify pain points and friction zones</li>
    <li>Explore feasibility of personalised ordering</li>
  </ul>
</div>
<div class="research-card">
  <h3 style="color: var(--slidev-theme-primary);">Secondary Research</h3>
  <ul>
    <li>Psychology behind decision fatigue</li>
    <li>Real-world experiments on choice overload</li>
    <li>Existing UI case studies that avoid fatigue</li>
  </ul>
</div>

</div>

<div class="research-full">
  <h3 style="color: var(--slidev-theme.tertiary || '#50c878');">Design Considerations</h3>
  <div class="research-tags">
    <span>🎨 Calm Kitchen colour palette</span>
    <span>♿ Accessibility as foundation</span>
    <span>🔒 Privacy-first &mdash; on device only</span>
  </div>
</div>

---

## Interview Questions

<div class="questions-list">

<div class="question-item"><span class="question-num">1.</span> How often do you open a food delivery app each week?</div>
<div class="question-item"><span class="question-num">2.</span> Do you ever feel overwhelmed by the number of options?</div>
<div class="question-item"><span class="question-num">3.</span> What's your immediate reaction when scrolling through massive catalogues?</div>
<div class="question-item"><span class="question-num">4.</span> How long does it take you to decide what to order?</div>
<div class="question-item"><span class="question-num">5.</span> How much faith do you have in an algorithm to pick something you'll enjoy?</div>
<div class="question-item"><span class="question-num">6.</span> Have you ever skipped a meal because you didn't know what to eat?</div>
<div class="question-item"><span class="question-num">7.</span> What times of day do you find yourself ordering from delivery apps most?</div>
<div class="question-item"><span class="question-num">8.</span> Do you prefer trying new dishes or ordering something you know?</div>

</div>

---

## Next Steps

<div class="checklist">

<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Conduct user interviews with target demographic</div>
<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Build list of existing food delivery app competitors</div>
<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Identify which features/approaches stand out</div>
<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Define product scope for minimum viable experience</div>
<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Prototype the Dish Game onboarding flow</div>
<div class="check-item"><span style="color: var(--slidev-theme-primary); font-size: 18px;">&#9744;</span> Prototype the home feed (curated, one dish at a time)</div>

</div>

---

<div class="thankyou">

<div class="emoji">🍜</div>
<h1>Thank You</h1>
<div class="tagline">Food Delivery, Curated by Flavour Profile</div>
<div class="sub">Umami &mdash; Simplifying the path to what tastes right</div>

</div>

---

## Backup: 10-Point Flavour Profile

<div class="flavour-grid">

<div class="flavour-item"><span class="emoji">🌶️</span><h4>Spicy</h4></div>
<div class="flavour-item"><span class="emoji">🍋</span><h4>Sour</h4></div>
<div class="flavour-item"><span class="emoji">🍯</span><h4>Sweet</h4></div>
<div class="flavour-item"><span class="emoji">☕</span><h4>Bitter</h4></div>
<div class="flavour-item"><span class="emoji">🧂</span><h4>Salty</h4></div>
<div class="flavour-item"><span class="emoji">🍖</span><h4>Umami</h4></div>
<div class="flavour-item"><span class="emoji">🧈</span><h4>Rich</h4></div>
<div class="flavour-item"><span class="emoji">🔥</span><h4>Smoky</h4></div>
<div class="flavour-item"><span class="emoji">🫙</span><h4>Tangy</h4></div>
<div class="flavour-item"><span class="emoji">🌿</span><h4>Earthy</h4></div>

</div>
