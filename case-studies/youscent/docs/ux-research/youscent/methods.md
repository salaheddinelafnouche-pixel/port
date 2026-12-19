# Methods: YouScent

Status: **Methods for the live n=12 rounds** — write-up matches the published case; quotes elsewhere in this folder may be reconstructed.

## Overview

Three complementary methods informed the prototype:

1. Semi-structured **discovery interviews** (n=12)
2. **Competitive audit** (4 products)
3. Task-based **usability tests** on the clickable prototype (n=12, same pool)

Same participants completed interviews and usability. Interviews ran primarily in the Discovery phase (Nov–Dec 2025); usability ran in Validation (Jan 2026) after the MPE wizard and result screens existed in Figma / the AI Scent Lab.

## 1. Semi-structured discovery interviews

### Instrument

[interview-guide.md](interview-guide.md) — warm-ups + four core protocol themes already summarized on the live page:

- **A. Relationship** — earliest smell memory
- **B. The Selection Struggle** — whether note words predict smell
- **C. Emotional Vocabulary** — textures, temperatures, times of day
- **D. Trust & AI** — whether explaining *why* each ingredient was chosen changes trust

Plus probes for control after generation (RQ5) and segment-specific jobs (RQ6).

### Procedure (representative)

- 35–50 minutes; remote or in person
- Consent, purpose, no right answers
- Notes + optional recording; anonymised as P-codes
- Immediate hypothesis tag on each sheet (not elevated to a finding until affinity)

### Why this method

Needed language for the problem statement (“anxious transaction of guesswork”) and natural input vocabulary for MPE — not prevalence statistics.

### What it cannot tell us

Purchase rates, formula smell accuracy, or whether XAI copy works in the UI until tested.

## 2. Competitive audit

### Scope

Four competitors named on the live case study:

| Competitor | Primary focus | Core weakness (audit) | YouScent gap |
| --- | --- | --- | --- |
| Waft | Custom notes building | Requires heavy ingredient literacy | Remove ingredient prerequisites |
| Scentbird | Catalog subscriptions | Matches to existing designer scents | Generate a unique 1-of-1 formula |
| Wikiparfum | Analytical mapping | No emotional / narrative mapping | Use subjective memories as input |
| Philyra (Puig) | AI B2B engine | Optimizes for market trends, not individuals | Direct-to-consumer personalization |

### Procedure (representative)

Heuristic walkthrough of discovery / customize / result paths; capture required literacy, uniqueness of output, and presence/absence of narrative or explainability.

### Why this method

Grounds the product decision against real market patterns already cited on the case study page.

### What it cannot tell us

User preference between competitors; only structural gaps.

## 3. Task-based usability tests

### Instrument

[usability-tasks.md](usability-tasks.md) — five tasks aligned to the AI Scent Lab flow:

welcome → emotion → memory → archetype → volume of presence → generation → result (+ note edit)

### Scoring

Per task: **Success** (unassisted) / **Assist** (one prompt) / **Fail** (could not complete or wrong path). Friction notes tagged to screen.

### Focus (matches live Validation phase copy)

- Explaining AI reasoning (**XAI**)
- Adjusting note percentages manually before finalizing

### Why this method

Interviews proved the need for memory-led input and trust; usability checks whether the wizard, explanation layer, and sliders deliver that without new jargon traps.

### What it cannot tell us

Real money conversion, long-term wear satisfaction, or multi-session retention.

## Synthesis path

```
Interviews + audit  →  problem statement, segments, MPE hypothesis
        ↓
Prototype wizard + result (XAI + note %)
        ↓
Usability (T1–T5)  →  findings F / U  →  decisions.md
        ↓
Affinity clusters  →  design implications
```

See [findings.md](findings.md), [affinity-clusters.md](affinity-clusters.md), and [decisions.md](decisions.md).
