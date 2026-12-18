# Decisions that changed: YouScent

Status: **Synthesized / Hypothesis** — traceability from representative findings to product decisions reflected on the live case study. Not live fieldwork.

Each row: **trigger finding(s)** → **decision changed** → **where it shows in the product / case study**.

## Traceability table

| ID | Trigger finding(s) | Decision changed | Where it shows |
| --- | --- | --- | --- |
| D1 | F1, U1, C1; Waft audit weakness | **Reject ingredient-literacy as the entry path.** Do not open with note pickers or floral/woody quizzes. | Welcome + memory-first AI Scent Lab; “Removes all ingredient prerequisites” gap vs Waft |
| D2 | F2, F6, C2 | **Adopt Memory · Personality · Emotion (MPE)** as the translation model instead of demographic quizzes or catalog tags. | Framework section; emotion → memory → archetype steps; Dec 2025 phase copy |
| D3 | F2, F3, Layla/Amina persona pains | **Replace fragrance jargon with memory-based prompts** in discovery copy and input fields. | Memory path microcopy; persona quotes; resume/key-results claim |
| D4 | F3, C5; Amina frustrations | **Design for emotional safety / low judgment** in onboarding tone (especially for low buy-unseen users). | IA Step 01 Onboarding — “emotional safety”; Nomad persona goals |
| D5 | Competitor audit (Scentbird, Philyra) | **Generate a unique 1-of-1 formula**, not a match to an existing designer catalog or trend-optimized stock formula. | Result / formula screens; gap column vs Scentbird & Philyra |
| D6 | Competitor audit (Wikiparfum) | **Treat subjective memories as primary input data**, not only objective note databases. | Memory as top-note path in MPE; gap vs Wikiparfum |
| D7 | F4, U4, C3 | **Add explainable AI (XAI)** — show *why* each ingredient was chosen from the user’s narrative. | Result screen explanations; Jan 2026 Validation focus on XAI |
| D8 | F5, U5, C4 | **Add manual note-percentage adjustment** before finalize / buy. | Formula result “control to edit weights”; Validation focus on adjusting note % |
| D9 | U2, C5 | **Scaffold archetype / personality in plain language** (examples, not perfume-school labels alone). | Personality Pulse / archetype step labeling and examples |
| D10 | U3, F5 | **Keep volume of presence with metaphor labels** (intimate → room), not sillage jargon alone. | Volume of presence step in the wizard |
| D11 | F6, C5 | **One shared wizard for all four segments**; tune depth at the result (XAI + sliders), not via four separate apps. | Single AI Scent Lab flow; four-segment recruitment without four UIs |
| D12 | F4 + U4 failure mode | **Echo the user’s memory language inside XAI copy**; avoid explanations that only restate note names. | Result “why” copy pattern described in solution / validation narrative |

## Decisions explicitly *not* taken (and why)

| Rejected direction | Why rejected | Linked finding |
| --- | --- | --- |
| Primary UX = custom note builder (Waft-like) | Blocks Emotional Seekers / Gift Givers; assumes literacy | F1, C1 |
| Primary UX = subscription catalog matcher (Scentbird-like) | No 1-of-1 ownership; weak “mine” feeling | F3, competitor gap |
| Locked AI output with no edit | Ownership collapsed without control | F5, U5 |
| Separate product per segment | Shared job; differences are tone and depth | F6, C5 |
| Skip explanation layer to shorten flow | Lowest usability success on T4; trust failed | U4, F4 |

## Mapping to published portfolio claims

These docs are meant to back — without contradicting — claims already on the site:

| Portfolio claim | Backed by |
| --- | --- |
| 12 participants interviewed and tested | [participants.md](participants.md), same-pool interviews + T1–T5 |
| Four user segments | Segment quotas in participants + F6 |
| Four competitors audited | methods + D5/D6 |
| Emotion-driven / memory-based prompts | D2, D3 |
| Usability focused on XAI + note percentages | D7, D8; [usability-tasks.md](usability-tasks.md) T4–T5 |

## Open decision (still assumption)

Whether a **physical sample step** is required before purchase for low buy-unseen users remains open ([findings.md](findings.md) — biggest assumption). The prototype optimizes narrative trust + control first; smell logistics are out of scope for this documentation set.
