# The Pick — Food Delivery App, Curated by Flavour Profile

## Concept
A food delivery platform that goes beyond standard restaurant browsing by curating dish recommendations based on each user's unique flavour profile.

## Core Idea
Instead of forcing users to scroll through entire menus, the app learns what they like and surfaces the best matching dishes across all partner restaurants.

## App Name (Pencil-In Options)

### **Umami**
One of the five basic tastes (along with sweet, sour, salty, and bitter), referring to the deep, rich, savoury quality found in dishes like dashi, mushrooms, aged cheese, and slow-braised meats.
"Umami" (うまみ / 美味み) literally translates from Japanese as **"pleasant taste" or "savoury taste"**.

Conveys: savoury, depth, richness, flavour expertise.

(The decided app name is The Pick)

### **The Pick**
Evokes "chef's choice" or "house pick" — like a trusted restaurant host handing you a plate and saying "this one's for you."

Conveys: trust, curation, guidance, simplicity, calm decision-making.

## Target Audience
Gen Z and Millennials — seeking a highly personalised, engaging, and shareable food discovery experience.

**Special focus:** Designed for people with ADHD and decision fatigue — overwhelming menus are the enemy. The app removes choice paralysis by giving confident, personal picks instead of a wall of options.

## Onboarding Journey

### Guiding Principles
- **Conversational, not questionnaire** — feels like chatting with someone who knows food, not filling out a form
- **No wrong answers** — everything is gentle, no pressure to get it "right"
- **Progressive** — the profile is a starting point, not a final verdict. You'll learn from every order.
- **Visual, not text-heavy** — food photography and simple interactions over sliders and tick-boxes

### The Flow (Step by Step)

**1. Welcome — Low pressure, warm**
- "Hi. You don't have to scroll through a thousand dishes tonight. I've got you."
- Simple animation of a plate being set down
- One button: "Let's find something you'll like"

**2. The Dish Game — How we build your profile (without asking)**
- Show 5 dishes at a time, photographed beautifully
- Three options per dish: "I'm having this", "Maybe", "Not for me"
- Tap to swipe — fast, visual, no friction
- **The algorithm builds their entire flavour profile from this** — no sliders, no tags, no "rate your love of spicy food on a scale of 1–10"
- Mix of cuisines to discover patterns, not just categories
- "You're learning as we go — no rush"

**3. The One-Off Check — Dietary & logistical needs**
- "Any things you can't or won't eat?" (not "dietary restrictions")
- Toggles: vegetarian, halal, gluten-free, nut allergy, dairy-free, etc.
- "No worries if you eat everything — just tap 'none' and we'll skip this"
- "We'll honour these — no compromises"

**4. Vibe Check — Context for your order**
- "What's the mood tonight?"
  - Comfort food
  - Trying something new
  - Late night
  - Date night
  - Just hungry
- Allows the first pick to be context-aware

**5. The Reveal — First day of The Pick**
- "Here's your first day. These feel like you."
- One dish at a time, like a friend sliding plates across a table
- "This one's spicy, but in a good way"
- "This one's from that Korean place you said 'maybe' to"
- "Take your time. You can always say 'not today' and I'll pick again."

**6. Post-Onboarding — Growing the profile**
- After every order: "Was it as good as we thought?"
- Simple 3-emotion reaction: "Yes", "Meh", "Nope"
- Gentle follow-up: "Want me to adjust?"
- Profile grows and refines naturally over time

### Interaction Details
- One action per screen — never overwhelming
- Smooth, gentle animations (nothing jarring)
- Copy is warm, casual, occasionally self-aware ("This isn't great — skip?")
- No mandatory account creation before browsing — "Sign in when you're ready, not now"
- Always visible "Pick something else" button — never feels trapped

### Example Conversational Copy
- "Hmm, you skipped all the chilli ones. Less spice next time?"
- "You said 'maybe' to sushi — still curious, or just curious?"
- "It's 11pm and you want salt. I know the spot."
- "We tried something bold last week — seems like it worked."
- "No pressure — these are just ideas. Your call."

## Home Feed (Homepage)

### Guiding Principles
- **Spacious, not crowded** — generous whitespace, one thing at a time
- **Scrolvable but never overwhelming** — each section earns its place
- **Context-aware** — time of day, order history, and mood all shape what you see
- **Always a first pick** — "just one" is the default action

### Layout Structure (Top to Bottom)

**1. Greeting — Time & Mood Aware**
- "Good evening. Feeling bold or comforted?"
- "Morning coffee run? Or brunch?"
- "Late night. I know places that are still open."
- Subtle weather tie-in: "Rainy night = soup weather. Want me to find some?"

**2. Your Quickstart — The "Just Pick One" Section**
- One hero dish at a time, large photograph
- "This is today's pick for you" — based on time of day + flavour profile
- Heavy tap target — one action: "Order this" or "Show me more"
- "More like this" (2–3 alternatives) for when that one isn't quite right
- Example: 12pm → "Tracy's Lamian — you said it was your comfort food, and today feels like a comfort food day"

**3. Again & Again — Quick Select of Frequent Orders**
- "You've ordered these 5 times. Still good?"
- Horizontal scroll of 4–6 small thumbnails (not overwhelming)
- One tap to reorder exactly — no menus, no decisions
- "Add another" or "Order again"
- Fades out dishes they haven't ordered in a while (gradually)

**4. Try Something New — Gentle Discovery**
- "Since you liked that Thai curry last week, maybe this?"
- 3–4 dishes, larger photos than a grid, more like the Quickstart
- Each has a one-line reason: "You order spicy things on Fridays", "Your profile says you love sour — this lime salmon hits that"
- "Not quite" button on each — quietly learns and adjusts
- Only shows new cuisines or dishes outside the usual comfort zone

**5. Nothing Fits Right Now**
- "None of these feel right? I'll shake things up."
- Button to reshuffle the home feed
- "Show me more" expands into a slightly larger (but still calm) view
- Option to browse by restaurant (full menu) — always accessible, never pushed

### Interaction Details
- Sections appear on scroll — never all at once
- Each section has a clear visual break (spacing, subtle divider)
- No banners, no promos, no clutter
- Every dish has a single clear action (order, maybe, not today)
- "Pick something else" always visible, always accessible

## Matching Algorithm

### Guiding Philosophy
The algorithm is a **convenience tool first**. The user should never have to think — it should do the thinking. The flavour profile is the single most important signal. Diversity is a soft constraint, not a hard rule.

### Inputs

**Primary — User's Flavour Profile**
- 10 flavour dimensions (0–10): spicy, sour, sweet, bitter, salty, umami, rich, smoky, tangy, earthy
- Confidence score per dimension (based on how much data we have)
- Recent orders weighted more heavily than older ones
- Explicit dislikes (hard filters — never show those)
- Dietary requirements (vegetarian, halal, gluten-free, allergies, etc.) — folded into the flavour profile as hard filters. Users with no restrictions can skip this step during onboarding with one tap: "None — I eat everything."

**Secondary — Context**
- Time of day (breakfast, lunch, dinner, late night)
- Weather ("rainy night" → comfort food bias)
- Order history (frequent orders, abandoned items, "maybe" items)
- Day of week (Friday night behaviour vs Wednesday night)

**Tertiary — Soft Diversity**
- Last 5 orders — gently downweight cuisines/dishes they've already had
- Not a hard rotation — if they truly want that same Thai place for the third time, show it
- "Cuisine fatigue" detected when same cuisine appears 3+ times → gently push a different option

### The Ranking Logic (High Level)

1. **Hard filters first** — dietary restrictions, allergies, unavailable restaurants
2. **Flavour match score** — cosine similarity between dish flavour vector and user profile vector
3. **Context boost** — time of day, mood tags, recent patterns
4. **Diversity penalty** — minor deduction for cuisines recently ordered (not banished, just... quieter)
5. **Result** — ranked list of dishes, curated to the user

### Confidence Transparency

The app explains *why* a pick was made, briefly:
- "You love sour, and this som tam is perfectly sharp"
- "You've ordered ramen three times this week — wanted to stick with it"
- "New to that Korean place you marked 'maybe' — it's spicy and sour, like you like"
- "This isn't like what you usually get — feels like an adventure you'd take"

### Learning Loop

Every interaction feeds the algorithm:
- **Order** → flavour dimensions adjusted, confidence increases
- **"Maybe" then ordered** → weaker signal, but still counted
- **"Not today" → ordered anyway** → "user knows best" override (flagged, noted)
- **"Not for me"** → remove that flavour direction, reduce confidence
- **Browsed but didn't order** → partial signal, lower weight
- **No interaction (scrolling past)** → no signal, no penalty

### Special Rules

- **First order** — wider net, more conservative picks (stick to safe ground)
- **Mid-tier match** — occasionally boost a dish the user hasn't tried but fits their flavour vector (great for "Try Something New" section)
- **Takeover mode** — if a user hasn't used the app in a while, gently re-engage with "We missed you. Same tastes, new menu?"
- **Always keep fallback** — if no dish scores above a low match threshold, fall back to the user's "always keep" dishes. This is the "nothing matches, just give me something good" safety net

## Colour Palette — Calm Kitchen (Locked)

Designed for **eye comfort and cognitive ease** — especially for users under high cognitive load or decision fatigue.

| Role | Colour | Hex |
|------|--------|-----|
| Background (dark) | Warm near-black | `#1C1917` |
| Background (light) | Warm off-white | `#F5F2ED` |
| Primary accent | Muted clay / roasted walnut | `#B8876E` |
| Secondary accent | Softened sage | `#7A9473` |
| Text (primary) | Warm cream | `#E8E0D4` |
| Text (secondary) | Warm taupe | `#A89F96` |
| Surface / cards | Warm charcoal | `#2A2624` |
| Divider | Light separator | `#3D3834` |

**Design rationale**
- **No pure white** — harsh on eyes in dark mode, triggers sensitivity for some ADHD users
- **No pure black** — too stark, creates harsh contrast. Warm near-black feels softer
- **Low saturation everywhere** — nothing fights for attention. The accent is the only thing that "does" something
- **Warm undertones throughout** — feel like food, like a kitchen, like a home. Not clinical like a tech app
- **Warm taupe secondary text** — readable but muted. It doesn't pull your eye away from content
- **Clay accent, not red/blue** — red triggers urgency (bad), blue triggers "tech" (wrong mood). Clay feels like a wooden plate being slid in front of you
- **Sage instead of green** — softer, less "success tick" energy
- **Warm surfaces, not cool** — maintains the feeling of warmth throughout all layers

**Goal:** Someone scrolling at 11pm with decision fatigue should feel like they're looking at something that *rests* on them, not *at* them.

## Key Features (Brainstorm)

### Flavour Profile System
- The profile is built **during onboarding through dish selection only** — no quizzes, no questionnaires, no sliders, no "set your spice level to 7" nonsense
- User selects dishes they like during onboarding (see "The Dish Game" in the onboarding flow) and the algorithm builds the flavour vector from that
- **"Always keep" dishes** — users pick 3–5 dishes they always want to see recommended. These act as anchor fallbacks when the algorithm can't find a good match (e.g. 11pm, limited restaurants, limited range)
- Learning over time as users order — the profile improves with each order

### Smart Curation
- Home feed shows curated dishes ranked by match score, not by restaurant
- "Matched to your taste" percentage on each dish
- Cross-restaurant discovery: find the perfect spicy ramen even if it's from a Thai place

### Personalisation & Engagement
- **Visual flavour profile** — radar chart or circular "flavour wheel" showing top taste notes
- **"Your flavour fingerprint"** — a shareable card showing their unique taste combo
- **Progress & achievements** — e.g. "First try on Sichuan pepper", "Full-stack umami explorer"
- **Flavour diary** — order history with mood tags ("comfort food", "date night", "spicy challenge")

### Tone & Voice
- Conversational, playful copy — like a food-savvy friend, not a corporate platform
- Personality-driven notifications: "You're due for something spicy today" or "That spicy noodle spot you liked? New menu drop."
- Celebrate personal milestones: "You've tried 42 dishes this month — your top note is still citric!"
- Onboarding frames the profile as evolving, not fixed — "Don't worry, we'll learn together"

### UI / Design Language
- Rich, warm imagery — food photography that feels editorial, not stock
- Dark mode as default — sleek, premium feel
- Micro-interactions on ratings (swiping, tapping dishes)
- Profile-centric homepage — always feels like "their" app
- Photo-based onboarding (tap dishes you'd eat, skip ones you wouldn't)

### Social & Sharing

**Privacy & Privacy Boundary**
Before any social feature is discussed: **all user data is generated on device and stays on device**. The app does not collect, transmit, or store personal dietary information, flavour profiles, or order history on any server. This is a firm boundary.

Dietary information is considered health data — deeply personal, non-negotiable, and never shareable. Even when a user shares their flavour profile, dietary toggles (allergies, restrictions, preferences) are automatically excluded. The user cannot accidentally share them.

What IS shareable:
- Flavour dimensions (spicy, sour, sweet, etc.)
- "Always Keep" dishes (user-controlled — individual dishes can be hidden from shared view)
- Shared flavour cards (visual, public-facing)
- Challenges with friends (opt-in only)

What is NEVER shareable:
- Dietary restrictions or allergies
- Order history (unless the user explicitly shares a specific order)
- Match scores or personal flavour data
- Anything from "The One-Off Check" during onboarding

### Flavour Card — Shareable Taste Profile
- A visual card showing the user's flavour profile as a radar chart or "flavour fingerprint"
- Styled like a trading card or art print — something worth sharing on Instagram or sending to a friend
- Shows only flavour dimensions and optionally "Always Keep" dishes (dishes can be individually excluded)
- "Show your taste" — one tap to generate
- Example captions: "80% sour, 60% spicy, 100% chaos" or "Your flavour says: comfort with an edge"
- Always excludes dietary information
- High-resolution export for social sharing

### Challenge Friends
- "I bet your spice score can't beat mine" — a playful way to compare flavour profiles with friends
- No social graph required — users share a link/code and compare in isolation (no ongoing social feed)
- "Who's spicier?" — a one-time comparison, not a persistent leaderboard
- Optional: "Collaborative flavour score" — two or more friends combine their profiles to find dishes they'd all agree on (for group orders)

### Collaborative Orders
- Group orders are rare but happen — friends ordering together, couples sharing, housemates splitting a meal.
- Collaborative flavour matching: the app finds dishes that work for multiple flavour profiles in the group.
- No social pressure. No "everyone can see what you ordered." Just a practical tool for when people want to order together.
- Each person's dietary restrictions are respected independently — the app never shows dishes that conflict with any participant's restrictions.

### Flavour Diary (Private)
- A personal, private log of all orders with mood tags ("comfort food", "date night", "spicy challenge")
- Not shareable by default. Only the user can access it.
- Shows patterns over time: "You order spicy things on Fridays" or "Your top note has shifted from sour to smoky this month."
- A personal reflection tool, not a social feature.

### Flavour Sharing (One-Way)
- Users can share a flavour card with a friend — but it is a one-way, non-interactive share. There is no "following", no "liking", no commenting. It is a static card, like showing someone your taste.
- No profiles. No bios. No avatars. No social feeds.
- No algorithmic amplification of shared content.

### Potential Features to Explore (Future)
1. **Flavour tags** — umami, smoky, citrusy, rich, light, etc. (covered in Matching Algorithm)
2. **Discover mode** — try something new within your flavour boundaries (covered in Discovery Preferences)

## Checkout Flow

### Guiding Philosophy
The checkout should feel like closing a conversation with someone who knows what you want — calm, reassuring, no friction. No countdown timers. No "adding urgency." Just: here's what's happening, and it's sorted.

### The Flow (Step by Step)

**1. Cart Review — Conversational Summary**
- "Here's what's in your cart:"
- Shows each dish with a small image, name, and price
- One line of context if relevant: "You've had this before — still your favourite"
- Editable: tap any item to adjust quantity or remove. No hidden menus.
- "Add something else" — always available, never pushy

**2. The Total — Simple, Transparent**
- "All in, it's [total price]."
- No hidden fees revealed at the last second
- Delivery fee shown inline, not as a surprise
- "That's [X] for food and [Y] to get it to you" — plain language

**3. Delivery Estimate — Calm Confidence**
- "All done. It'll be with you in roughly [time]."
- Range given gently: "Roughly 25–35 minutes"
- No "order now or it'll be late" pressure
- Trackable: "Want to watch it? We'll let you know when the driver's close."

**4. Order Confirmation**
- "Sorted. [Dish names] heading your way."
- One screen with:
  - What's being ordered
  - Estimated delivery time
  - Total price
  - "Track order" button (if they want to watch)
  - "Back to browsing" button (if they want to add something)

### Interaction Details
- Each step appears sequentially, like sentences in a conversation
- No checkboxes, no forms, no payment details cluttered on the same screen as food
- Payment is handled via a separate, minimal screen (Apple Pay / Google Pay preferred — one tap)
- The word "confirm" is avoided — "all done" or "sorted" is used instead
- No animations that feel rushed or urgent
- After order: "Anything else you're thinking about?" (not "add more items!")

### Example Conversational Copy

- "Looks like you're going well. Two bowls of miso ramen — solid choice."
- "That's $14.60 in total, delivery included."
- "Sorted. Should be at your door in 30 minutes or so."
- "Hungry sooner? There's a place 5 minutes closer that does something similar."
- "No rush — but if you want to add a side, now's the time."
- "Driver's on the way. We'll ping you when they're close."

## Restaurant Integration

### Guiding Philosophy
Restaurants are **not the primary unit of discovery** — dishes are. The app curates at the dish level, across all restaurants. But if a user wants to explore a restaurant, the full menu is always available. Dish-level recommendation is the default.

### Dish-First, Not Restaurant-First
- Every dish in the system has its own flavour vector (spicy, sour, sweet, etc.)
- Users discover dishes, not restaurants
- A single card shows: dish name, restaurant name, small image, match reason
- Restaurant name is visible but **not prominent** — it's context, not the focus

### Restaurant Pages — Optional Deep Dive
- Small "view full menu" link on any dish card
- Opens the full restaurant menu, browsable at the user's pace
- Still shows flavour tags on every dish in the menu
- "This one matches your profile" highlights appear on dishes within the full menu
- "Your picks from this place" — shows dishes they've ordered here before

### Dish Highlighting in Navigation
- **Home feed** — every dish card shows a match reason
- **Search results** — flavour tags on every dish, ranked by match, not popularity
- **Browse by cuisine** — still shows dishes, not just restaurants
- **Order history** — "the same dish" reorder option

### Restaurant Onboarding (Internal)
- Restaurants submit their menu with dish-level flavour tags
- The app's own tagging system fills gaps (manual review + ML-assisted)
- New restaurants start with a "learning curve" — dishes gain recommendations as users rate them
- "Soft launch" — a new restaurant's dishes are slowly tested against relevant user profiles

### Interaction Details
- Dish card is the primary interaction point everywhere
- Restaurant name is secondary text, not a clickable anchor (unless "view full menu" is tapped)
- No restaurant logos or banners on the main feed
- "View this restaurant's full menu" — clear but unobtrusive option

### Example Conversational Copy
- "That Korean place you said 'maybe' to — they've got a new kimchi fried rice. It's spicy and sour, like you like."
- "If you want to see everything from that Thai place, tap below. Otherwise, this pad thai is your best bet."
- "They've got 12 dishes on the menu — 4 of them feel like you."

## Pricing Model

### Guiding Philosophy
The app is **free for the user, period**. No subscriptions, no premium tiers, no hidden costs, no "smart picks cost extra." The experience of finding food that feels like you should never be behind a paywall.

The app pays for itself through restaurant commissions — a small cut taken only when an order is successfully placed. No commission on no orders. The relationship is simple: the restaurant wins when a user finds something they love, and the app wins when the restaurant wins.

### Revenue Streams
- **Commission per order** — a small percentage of each completed order. This is the primary revenue source. The rate is negotiated with each restaurant, fixed, never dynamic. No "boosted visibility" fees. No "featured placement" upsells.
- **Restaurant onboarding** — free for restaurants. No pay-to-list. No subscription. No "starter package" upsell. If a restaurant wants their dishes in the system, they're in.
- **Self-funded initial launch** — early costs are covered externally, not by maximising commission. The goal is trust and user love, not margin. This means commission rates can stay low without the business being unviable.

### What This Means for the User
- **Always free to open, browse, or wander** — no account fee, no subscription friction, no "upgrade" prompts.
- **No paywalls on features** — the flavour profile, "always keep" dishes, match scores, order history — all free.
- **No "premium picks"** — there is no tier of dishes reserved for paying users. Every dish is available to everyone.
- **The app's commission is invisible** — the user never sees a charge from The Pick. They pay the restaurant's listed price and a clear delivery fee. The app's cut is absorbed silently.

### What This Means for Restaurants
- **Commission only on successful orders** — no upfront costs, no subscription fees, no "pay to appear."
- **Visibility is purely algorithmic** — paying more does not push a restaurant higher. If a restaurant's dishes do not match user profiles, paying more changes nothing. The only way to be seen is to serve food people actually want.
- **No "boosting" or "promoted" placements** — the feed looks identical whether a restaurant is a paying partner or not.

### What We Do NOT Do
- **No subscription tiers for users** — "The Pick Pro" does not exist.
- **No freemium model** — there is no "free" feature set designed to feel incomplete so you buy the rest.
- **No ads** — never. No banners, no sponsored placements, no "this dish brought to you by."
- **No dynamic commission** — rates are fixed per restaurant, never escalated by demand or order volume.
- **No data selling** — user flavour profiles are never sold to restaurants or third parties.

### Example Copy (If Ever Discussed)
- "That's $14.60 in total, delivery included." (clear, no hidden mark-up)
- "The restaurant gets $13.20. We keep $1.40 running the servers and curating." (optional transparency — never forced)
- "No hidden fees. The price you see is the price."

## Notifications Strategy

### Guiding Philosophy
Notifications are **messages about your order, not messages about using the app**. If you haven't opened The Pick, nothing should push you to. Notifications exist to keep you informed during an active order — nothing more. After that, silence.

The guiding principle: a notification should feel like a text from a friend who is helping you, not a salesperson chasing commission. If in doubt, don't send it.

### When Notifications Fire
- **Order placed** — "Sorted. Your order is with the kitchen."
- **Food is on the way** — "Driver's picked it up. Roughly 30 minutes."
- **Driver is close** — "They're two minutes away. Front door?"
- **Order delivered** — "Door is knocked. Eat well."

That is the entire lifecycle. No reminders. No "you forgot something." No "we miss you." No "your flavour card has new picks." The user opens the app when they want to — notifications never create an obligation to do so.

### When Notifications Do NOT Fire
- "Check out new dishes matched to your profile"
- "You haven't ordered in a while — want something?"
- "Your flavour card has updated"
- "A restaurant you like has a new menu"
- "Complete your profile for better picks"
- "10 dishes waiting for you" (the ultimate sin)
- Any urgency-adjacent language: "don't miss", "only 2 left", "limited time"

### Frequency Cap
- **Maximum one notification at a time** — never stacked, never bubbling.
- **Between orders, zero notifications** — the default state is silence.
- **Opt-in only** — notifications are disabled by default. The user must actively enable "order updates" and optionally "delivery tips."
- **No scheduled marketing blasts** — "your weekly flavour report" does not exist.

### Delivery Preferences (Per Order)
Each order can specify how updates arrive:
- **In-app only** — notification free, updates only appear when the app is open
- **Text (SMS)** — brief, calm messages (the default for opt-in users)
- **Push** — same content, delivered through the app's push system
- **None** — fully silent, no interruptions at all

This matters for ADHD users who may be sensitive to sound, vibration, or the anxiety of an unsettled notification badge.

### Tone & Voice
Short sentences. No exclamation marks after the order is placed. No emojis in notifications (except optionally one calm food emoji if the user has enabled it — always optional, never forced). The tone is practical warmth:

- "Sorted. Your order is with the kitchen."
- "Food's on the way. 30 minutes, roughly."
- "Driver's close — two minutes out."
- "Delivered. Hope it's exactly what you were after."

No urgency. No hype. No "🔥🔥🔥" energy. The only emotion is quiet confidence that things are handled.

### Notification Badge
- **Default: badge disabled.** Zero, nothing, gone.
- If the user enables it, it only reflects unread order updates — never "new dishes" or "stuff you might like."
- The badge can be cleared by opening the app once. No persistent red dot hunting.

### Do Nots (Non-Negotiable)
- Never use scarcity: "only 2 left at this price"
- Never use urgency: "order in the next 15 minutes"
- Never gamify: "streak broken! reorder to keep it going"
- Never re-engage: "we noticed you haven't opened the app"
- Never assume intent: "want to add something to your order?" (this message may appear in-app only, never as a push/SMS)

### Exception: Re-engagement (Handled Gently)
If a user has not used the app in an extended period (30+ days), a single message may be sent — but it is not a sales pitch. It is a gentle check-in:

- "We've been quiet. No pressure at all, but if you're back, your tastes are still the same. Or maybe they've shifted — your call."
- No link. No deep-deep. No "see what's new." Just text. The user decides whether to open.

This message fires at most once per 30-day window. Never more.

## Discovery Preferences (User Autonomy Settings)

### Guiding Philosophy
The app's default mode is **guided** — The Pick picks for you. But if you want full control, it's available. Not pushed. Not highlighted. Just there, when you look for it.

Users can set their discovery style once during onboarding and change it anytime in settings. The setting is subtle, never nagging, never UI-consuming. The default is "guided" because that's why they downloaded the app — to stop making decisions from a wall of options.

### Discovery Tiers
Three modes, each shifting the balance between curation and autonomy:

- **Guided (default)** — the app picks. Home feed shows curated dishes, one at a time. No full menus visible. The "view restaurant's full menu" option is hidden until the user actively looks for it (tap-and-hold on a restaurant name, or a small gear icon).

- **Balanced** — a mix of curated picks and browsing options. Home feed still prioritises algorithmic picks, but you can optionally view full menus when interested. Flavour tags appear on every dish in full menus.

- **Free** — the user browses on their own terms. Full restaurant menus are visible by default. Flavour tags still appear on dishes, but curation takes a back seat. This is for when the user knows what they're looking for and just needs a tag system, not a curator.

### Where to Find It
- During onboarding: a single, calm screen: "How do you want to browse?"
  - "You want me to pick" (Guided)
  - "Mix — your picks, but I can browse too" (Balanced)
  - "I'll find my own — just tag my options" (Free)
- In settings: always available, labelled "Discovery Style" or "How I browse"
- No reminders to change it. No "we think you'd like more control?" prompts.

### How It Affects the App
- **Home feed layout** — guided shows one hero dish. Free shows more dishes per screen, closer to a grid. Balanced is in between.
- **Full menu visibility** — guided: hidden behind a subtle long-press. Free: always visible at the bottom of dish cards.
- **Flavour tags prominence** — guided: prominent, every dish has a reason. Free: present but smaller, more like labels than explanations.
- **Search results** — guided: ranked by match score. Free: ranked by relevance to the user's search terms, flavour tags still present.
- **Nothing changes about the algorithm** — the matching logic is identical regardless of mode. Only the UI presentation shifts.

## Match Score Metrics

### Guiding Philosophy
The app is a **discovery tool first, decision-making tool second**. The algorithm should make you curious about something new, not just confirm what you already know. But it should also know your comfort zone — because sometimes you just want that one dish again.

The balance is: discover boldly, return gratefully.

### Scoring Hierarchy (By Weight)

**1. Dish-Level Preferences (Highest Weight)**
- If the user explicitly ordered or liked a specific dish, it receives a base match bonus regardless of flavour profile position.
- This recognises that sometimes a user knows exactly what they want, and the algorithm should respect that beyond just "it matches the flavour vector."
- If a dish was ordered and rated positively ("Yes" reaction), it receives a small permanent bonus to future appearances in "Again & Again" sections.
- Explicit "maybe" tags on specific dishes act as a weak signal — they may reappear, but lower priority than an outright "yes."
- If a dish was marked "not for me," it is hard-filtered (never reappears).

**2. Flavour Profile Match (Second Highest)**
- Cosine similarity between the dish's flavour vector (10 dimensions) and the user's flavour vector.
- Weighted by confidence per dimension — a high spicy score with low confidence is worth less than a medium spicy score with high confidence.
- Recent orders are weighted more heavily — your flavour profile from last month may not be your flavour profile tonight.

**3. Cuisine Preference (Third Highest)**
- Soft signal from historical order patterns across cuisines.
- If a user has ordered Thai dishes 40% of the time, Thai cuisines receive a mild bonus — but not enough to override a stronger flavour match from a different cuisine.
- This is not a hard filter. If the only dish that matches their flavour vector right now is Japanese and they "usually" order Thai, show them the Japanese dish — but mention it: "You've been Thai-heavy lately. This Japanese ramen is your best match."

**4. Frequency (Diversity Signal)**
- A dish the user has ordered many times receives a diminishing returns penalty — each re-order reduces its score slightly.
- This is NOT a ban. If a user wants to order the same dish 10 times, they can. The algorithm just gently discourages it through a soft scoring penalty.
- "Again & Again" section exists specifically for this — a user who wants to re-order something easily can, without the algorithm having to fight to surface it.
- The penalty is low enough that a dish can reappear naturally if it's their absolute best match — but high enough that the "Try Something New" section always has room for different dishes.
- No hard cap on re-orders. The user is always in control.

**5. Contextual Boost (Low Weight)**
- Time of day, weather, mood tags, day of week, and season — all contribute a small boost (±5% max).
- Never enough to override higher-weighted signals. Context tilts, it does not steer.
- Examples:
  - Rainy Friday night → comfort food bias
  - 2pm on a Wednesday → light, quick options
  - Late night → salty, warm, comforting foods
  - "Date night" mood from Vibe Check → richer, shareable dishes
  - Winter → warming, soup-heavy, broth-forward picks
  - Summer → lighter, fresher, chilled options

### Score Calculation (High Level)

```
match_score = (dish_bonus * 0.35) + (flavour_similarity * 0.30) + (cuisine_pref * 0.15) + (frequency_penalty * 0.15) + (contextual_boost * 0.05)
```

These are **starting weights**, not fixed values. They can be adjusted as the algorithm learns more about real user behaviour. The hierarchy matters more than the exact numbers: dish > flavour > cuisine > frequency > context.

### Confidence-Aware Scoring

The algorithm adjusts confidence based on data quality:

- **< 5 orders** — wider net, conservative picks. The algorithm does not overcommit to any single flavour dimension. Results are more conservative — it sticks to broadly popular dishes within the user's rough preferences.
- **5–20 orders** — profile sharpens. Flavour dimensions gain confidence. "Try Something New" section becomes more adventurous.
- **20+ orders** — the profile is mature. The algorithm is bolder with discoveries, and the "Again & Again" section becomes more specific (individual dishes, not just categories).

### Transparency

The user always knows why a dish was picked:
- "You ordered this before and loved it — still good?" (dish bonus)
- "You love sour, and this som tam is perfectly sharp" (flavour match)
- "Your profile says you like tangy — this lime salmon hits that" (flavour match)
- "You've been Thai-heavy lately. This Japanese ramen is your best match" (cuisine override)
- "This isn't like what you usually get — feels like an adventure you'd take" (discovery pick)

### The Balance: Discovery vs Comfort

The algorithm is designed to strike this balance:

| User State | What Happens |
|---|---|
| New user (< 5 orders) | Conservative, safe picks. Heavy reliance on The Dish Game onboarding data. "Try Something New" is mostly mild, approachable dishes. |
| Learning user (5–20 orders) | Flavour profile sharpens. "Try Something New" gets bolder. "Again & Again" starts filling with repeatable favourites. |
| Returning user (20+ orders) | Profile is precise. The algorithm can make precise discoveries. The user trusts it. "Again & Again" is a small, curated list of absolute favourites. "Try Something New" might surprise them with something from a cuisine they've never tried. |

## Accessibility

### Guiding Philosophy
The app must work for **everyone**, not just users with ADHD. Accessibility is not a feature — it is the foundation. If it does not work for a screen reader user, a motor-impaired user, or someone with low vision, it does not ship.

Every design decision has an accessibility consideration baked in from the start, not retrofitted later.

### Visual Impairments
- **Screen reader support** — all dish images have descriptive alt text. No icon-only navigation. Every interaction has an accessible label.
- **Dynamic type** — text scales to at least 200% without breaking layouts. All dynamic type is tested.
- **Colour contrast** — all text meets WCAG AA contrast ratios against its background. The warm cream text on warm charcoal surface maintains sufficient contrast without using pure white.
- **High contrast mode** — when the user enables their device's high contrast mode, the app respects it fully. Accent colours may be replaced with higher-contrast alternatives.
- **Colour blindness** — no information is conveyed by colour alone. Flavour matches use text labels alongside colour indicators. Radar charts use patterns, not just colours.

### Motor & Dexterity
- **Large touch targets** — minimum 44×44pt touch areas on all interactive elements. Hero dish cards have tap targets that fill the card.
- **Assisted touch** — works seamlessly with VoiceOver, TalkBack, switch control, and other assistive technologies.
- **Reduced motion** — animations respect the user's system motion preferences. No animations play if the user has "reduce motion" enabled.
- **No gestures that require precision** — no swiping as the only interaction method. Every swipeable action has a tap alternative.

### Cognitive & Neurodivergent Users
- **ADHD-friendly** — one action per screen, no timers, no urgency, no countdowns.
- **Dyslexia-friendly** — clear, simple language. No jargon. No ambiguous icons without labels.
- **Predictable layouts** — consistent navigation structure. Users never need to guess where things are.
- **No flashing or rapid animations** — nothing that could trigger seizures or discomfort.

### Hearing Impairments
- **Visual-only design** — the app does not rely on sound for any information. All order updates have visual equivalents alongside any audio alerts.

### The Colour Palette & Accessibility
The chosen palette was designed with accessibility in mind:

- **Warm cream text (#E8E0D4) on warm charcoal surface (#2A2624)** — passes WCAG AA for body text and meets WCAG AAA for large text.
- **Warm taupe secondary text (#A89F96)** — checked against background for legibility. If a user enables high contrast mode, it is replaced with a more legible alternative.
- **Primary accent (#B8876E)** — never used as the sole indicator of status. Paired with text labels at all times.
- **Secondary accent (#7A9473)** — same treatment. Colours supplement information; they never carry it alone.

### Implementation Principles
- Test with real assistive technology users during development.
- Accessibility is reviewed in every design iteration, not after the fact.
- No "accessibility settings" hidden deep in menus — the app works by default for everyone.
- Accessibility is baked into the product, not a toggle.

## Privacy & Analytics

### Guiding Philosophy
**Your data stays on your device. Period.** The app collects nothing about you, your orders, or your flavour profile. What we do collect is aggregate, anonymous, and transparent — explained in plain language during onboarding and always available in a full "Privacy & Data" section inside settings.

### Onboarding Disclosure (Concise)
During onboarding, before any data is processed:
- "Your flavour profile is built and stored only on your phone. We never see it."
- "We don't collect your orders, your dietary info, or your preferences."
- "If you're curious what data we do collect, it's all explained in settings — 'Privacy & Data'."
- One tap to continue. One tap to skip. No fine print.

### In-App Privacy Section ("Privacy & Data")
A dedicated, clearly labelled section inside Settings. Always accessible. Always comprehensive. Never hidden.

This section explains:
- **What stays on your device** — flavour profile, dietary restrictions, order history, match scores, "Always Keep" dishes, all onboarding data. None of this is transmitted anywhere.
- **What we can see** — aggregate, anonymous metrics: how many orders today across all users, which dishes are being ordered, which restaurants are active. No individual data. No user identifiers.
- **What we never collect** — your flavour dimensions, your dietary toggles, your orders, your match history, your device ID, your location.
- **How we make money** — restaurants pay a commission per order. The app is always free for users. No data is sold. Ever.
- **Your rights** — delete your data (it's already all on your device). Export your flavour profile. Block all tracking (already blocked by default).
- **No trackers** — no analytics SDKs that fingerprint devices. No ad networks. No third-party data collection.

### Business Analytics (Minimal)
The app collects aggregate, anonymous metrics for business purposes only:
- **Order volume** — how many orders placed today, per restaurant
- **Popular dishes** — which dishes are ordered most frequently (dish name + restaurant name, no user association)
- **Feature usage** — which sections of the app are used most (home feed, full menus, flavour cards) — no user association
- **Error rates** — failed orders, crashed sessions — used to fix bugs, never associated with users

No user-level tracking. No session replay. No device fingerprinting. No ad networks. No data sales. Period.

### External Data Processing
If the app ever needs server-side processing (e.g., dish image analysis for flavour tagging):
- Images are processed on the server and immediately discarded. No user data is stored.
- The user is informed before any server-side processing occurs: "This image is sent to our tagging service and immediately deleted."
- The user can disable any server-side processing and it will not break core app functionality.

## Seasonal Curation (Baked into Algorithm)

Not a feature. Not a UI section. A small contextual boost within the matching algorithm (covered in "Contextual Boost").

- Dishes tagged with seasonality (spring, summer, autumn, winter) receive a mild boost during their season.
- No user-facing "seasonal" section. No marketing. No maintenance burden.
- Just the algorithm prefers seasonal dishes when they are close matches — never overriding stronger signals.
- Zero UI cost. Zero feature creep. A one-line addition to the dish flavour vector: `{ season: "winter" }`.
- If seasonal dishes never match well, the boost does nothing. It's a gentle tilt, not a guarantee.

## Questions to Resolve

Restaurants with limited menus are not a problem — the dish-first approach treats all dishes equally regardless of menu size. The algorithm does not care whether a restaurant has 3 or 30 dishes. This is resolved by design.

---
*Last updated: 2026-05-11*
