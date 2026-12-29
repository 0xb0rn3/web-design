# FitMe — brand interview record

Status: discovery in progress. This is an interview record, not an approved production design specification.

## Confirmed owner answers

### 01 · First impression / emotional register

**Answer:** A combination of a focused training instrument and a supportive coaching companion.

Interpretation to test in design exploration:
- Keep the product credible as a serious tool for training, measurement and progress.
- Make the experience approachable and encouraging rather than clinical, intimidating or aggressively gym-oriented.
- Pair precise information hierarchy and progress evidence with human, supportive language.
- Avoid treating "coach" as permission to use generic fitness stock photography, motivational clichés or an overbearing assistant persona.

This is a confirmed direction for the emotional balance, not yet approval of a specific layout, palette, imagery or component system. Existing FitMe foundations (AMOLED black / graphite, restrained violet and pink accents, angular three-ribbon F) remain reference constraints pending a full asset audit.

### 02 · Audience

**Answer:** All three groups — beginners, experienced home-workout users, and gym users.

Interpretation to test in design exploration:
- Treat these as equally valid audiences; do not make one group feel like an afterthought.
- Explain the product through clear entry points for experience level and training context, while keeping one coherent FitMe identity.
- Avoid language or imagery that assumes gym membership, advanced knowledge, or that every user trains at home.
- Keep beginner guidance approachable without making the product feel simplistic to experienced trainees.

This confirms audience breadth. It does not yet settle the exact site navigation, landing-page order, or which audience segment should receive the most prominent call to action.

### 03 · First-visit journey

**Answer:** Explore FitMe's features first, download the app second, then review the offline approach, followed by privacy details.

Design implications to test:
- Make feature exploration the first and clearest visitor action.
- Give the download action a prominent next step after the product's capabilities are understood.
- Explain how offline use works after the download path, without implying that an internet connection is required for ordinary app use unless verified.
- Make privacy details easy to inspect and factual; do not bury or overstate them.
- Preserve this order in the page's content hierarchy while keeping offline and privacy information straightforward to find.

This is the owner's preferred visitor sequence, not permission to make unverified feature, offline or privacy claims.

### 04 · Evidence / proof

**Answer:** A combination of real FitMe app screenshots, workout and progress examples, and posture-analysis demonstrations.

Design implications to test:
- Use genuine app screens to show the real interface and actual workflows.
- Use workout and progress examples to make tracking, history and improvement tangible.
- Use posture-analysis demonstrations to explain visual guidance and movement-related capabilities.
- Clearly label what is available in the current release, what is a controlled demonstration, and what remains planned or experimental.
- Do not fabricate screens, measurements, records, detection accuracy or outcomes. Do not present roadmap capabilities as shipped.

This confirms the preferred mix of evidence types. It does not establish that every posture-analysis capability is currently released or verified on supported devices.

### 05 · Imagery

**Answer:** Use realistic training photography alongside the product evidence.

Design implications to test:
- Use natural-looking, documentary-style training photography that feels credible, approachable and inclusive of beginners, experienced home trainees and gym users.
- Prefer real training environments, believable movement and practical clothing over staged bodybuilding poses, exaggerated physiques, glossy supplement advertising or generic gym-stock imagery.
- Keep photography in a supporting role: real app screens, workout/progress examples and clearly labelled posture-analysis demonstrations remain the primary evidence of what FitMe does.
- Use photography to communicate the human training context and emotional warmth, not to imply features, outcomes, athlete endorsements or user testimonials that have not been verified.
- Prefer owner-supplied or properly licensed images; record provenance and usage rights for every production asset. Do not use unlicensed stock or generated people as if they were real FitMe users.

This confirms the imagery direction, not any specific photograph, subject, shoot, licensing choice or final art direction.

### 06 · Brand exclusions

**Answer:** FitMe must never feel like an AI-hype landing page, a generic supplement brand, an intimidating bodybuilding brand, or a clinical health portal.

Design guardrails:
- Do not make AI the brand identity or rely on breathless claims, "magic" language, inflated capability promises, fake precision, or futuristic effects to create excitement.
- Avoid supplement-advertising conventions: aggressive transformation promises, glossy product-pitch layouts, hard-sell urgency, and generic performance slogans.
- Avoid intimidation: extreme physique imagery, competitive-bodybuilding posturing, hostile copy, or assumptions that users are already advanced.
- Avoid a cold medical-portal aesthetic. Keep measurements and safety-related explanations clear and responsible, but make the product experience human, practical and approachable.
- Let real product behavior, useful training guidance and honest evidence establish credibility.

These are explicit exclusions across copy, imagery, layout, motion and feature presentation. They do not prohibit accurate descriptions of AI-assisted features where they genuinely exist; such capabilities must be described plainly and verified against the shipped product.

### 07 · Writing voice

**Answer:** Quietly encouraging.

Voice principles:
- Be calm, clear and supportive; respect the reader's effort without overpraising ordinary actions.
- Encourage consistency and steady progress without pressure, guilt, shame or competitive bravado.
- Use plain, direct language. Explain metrics and training concepts accurately without making the whole product sound clinical.
- Keep prompts brief and useful. Let the user stay in control; do not make the coach persona needy, theatrical or overfamiliar.
- Avoid motivational clichés, exclamation-heavy slogans, forced slang, exaggerated praise and commands such as "no excuses".
- When a session is difficult or a user misses a goal, respond without judgement and offer a practical next step.

Tone examples (illustrative, not fixed interface copy):
- "Start where you are. Build from there."
- "Your session is saved. Keep going at your pace."
- "A lighter session may be a good fit today."

These examples define tone only; any training or recovery suggestion still needs to be supported by actual product logic and must not imply a medical assessment.

## Open questions

Ask one question at a time and update this file when the owner answers.

No remaining FitMe interview questions are currently recorded.

## Website design contract

The website-specific design direction is being kept separately from the Android interface contract. See [FitMe website design direction PR #36](https://github.com/0xb0rn3/fitme/pull/36). It translates the confirmed interview answers into page order, visual rules, evidence requirements, privacy-copy checks and implementation gates. It is documentation-only until reviewed and merged.

## Design implications (provisional)

- Use a dual register: instrument-grade clarity for metrics and product capability; warm, direct copy for guidance and onboarding.
- Address beginners, experienced home-workout users and gym users through clear pathways without splitting them into separate brand identities.
- Structure the journey as feature exploration first, download second, offline explanation third, and privacy detail fourth.
- Ground feature exploration in genuine app screens, workout/progress examples and posture-analysis demonstrations; visibly distinguish available, demonstration-only and planned capabilities.
- Use realistic, documentary-style training photography as supporting context, while the app UI and verified product examples remain the core proof.
- Explicitly avoid AI-hype landing-page language and effects, generic supplement-brand selling, intimidating bodybuilding presentation and cold clinical-portal styling.
- Use a quietly encouraging voice: calm, plain-spoken and respectful, with no pressure, guilt, motivational clichés or exaggerated praise.
- Build a distinct FitMe composition and navigation pattern; do not borrow the same hero, card grid, or visual rhythm from MetaClean, ArxOS or Stingray Security Labs.
- Keep mobile-first behavior, WCAG AA contrast, performance, reduced-motion support and honest privacy claims as shared quality requirements.

## Decision log

| Topic | State | Decision |
|---|---|---|
| First impression | Confirmed | Balanced performance-focused instrument + supportive coaching companion |
| Primary audience | Confirmed | Beginners + experienced home-workout users + gym users |
| First-visit journey | Confirmed | Features → download → offline approach → privacy |
| Evidence / proof | Confirmed | Real app screens + workout/progress examples + posture-analysis demonstrations |
| Imagery | Confirmed | Realistic training photography alongside real product evidence |
| Brand exclusions | Confirmed | No AI-hype landing page, generic supplement brand, intimidating bodybuilding brand or clinical health portal |
| Writing voice | Confirmed | Quietly encouraging: calm, clear, supportive and non-judgemental; no hype, pressure or clichés |
