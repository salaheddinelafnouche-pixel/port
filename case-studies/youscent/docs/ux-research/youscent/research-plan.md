# Research plan: YouScent

Status: **Research plan for the live n=12 rounds** — participant count and methods are confirmed; illustrative score tables in usability-tasks.md are not lab-published rates.

## Decision

Whether YouScent should optimize first for **emotion- and memory-led discovery** (story in → formula out, with explainable AI and user control over note weights) versus optimizing first for **ingredient-literacy customization** (note pickers, pyramid jargon, catalog matching).

## Research questions

1. How do people currently choose fragrance — and where does fragrance jargon block or help them? (RQ1)
2. What language do people actually use when they describe a scent they want (memory, mood, identity, gift story)? (RQ2)
3. Which moments in discovery create the most anxiety before purchase or commitment? (RQ3)
4. What would make someone trust an AI-generated formula enough to treat it as *theirs*? (RQ4)
5. How much control over ingredients do people need after generation — and what form should that control take? (RQ5)
6. Do the four curated archetypes share one primary job, or do they need divergent flows? (RQ6)

## Already believed

- Belief: Note names (bergamot, white musk, oud) do not help most buyers predict smell. Assumption (aligned with live problem statement).
- Belief: Memory and emotion are richer inputs than demographic quizzes. Assumption.
- Belief: Competitors either demand ingredient literacy (Waft) or match to existing catalogs (Scentbird) without personal narrative. Evidence (4-competitor audit on the case study page).
- Belief: Primary design should remove ingredient prerequisites and generate a 1-of-1 formula. Evidence (project brief / YouScent gap column).

## Must learn

- Actual selection struggle language and jargon failure modes (RQ1)
- Natural vocabulary for desired scent (RQ2)
- Ranked anxiety moments before buy/commit (RQ3)
- Trust conditions for AI explanation (XAI) (RQ4)
- Acceptable control surface after generation (RQ5)
- Whether one MPE flow serves all four segments (RQ6)

## Method

- Chosen: **Mixed qualitative** — Semi-structured discovery interviews (n=12) + 4-competitor audit + task-based usability tests on the Figma / AI Scent Lab prototype (n=12, same pool)
- Primary instruments: Interview guide (warm-ups + protocol themes A–D with probes); competitor comparison table; five usability tasks (T1–T5) with success / assist / fail scoring
- Why this method: The decision needs **why** fragrance language fails and what trust sounds like (interviews), **where** the market leaves a gap (audit), and **whether** the wizard, XAI layer, and note sliders are usable (tasks).
- Why a single method was not used alone: Interviews alone cannot validate the clickable flow; usability alone cannot surface recruitment archetypes or the problem framing.
- What this method cannot tell us: Real purchase conversion, smell accuracy of a physical formula, longitudinal trust after wearing a custom scent, or production A/B results.

## Participants

- Include: Adults who have bought or seriously considered fragrance in the last 24 months; distributed across four segments (Scent Enthusiasts, Emotional Seekers, Identity Crafters, Gift Givers); mix of high and low “buy unseen” comfort
- Exclude: People with no fragrance purchase intent; professional perfumers as primary participants (observed separately in discovery field notes, not counted in the 12)
- How many: **12** — 3 per segment; all completed discovery interview + usability test
- Detail: [participants.md](participants.md)

## Outline

### Interview themes (each maps to RQ)

1. Relationship to smell and earliest scent memory (RQ2)
2. Selection struggle with online / retail note language (RQ1, RQ3)
3. Emotional vocabulary — textures, temperature, time of day (RQ2)
4. Trust & AI — would explaining *why* each ingredient was chosen change trust? (RQ4)
5. Control after generation — what would you want to edit? (RQ5)
6. Segment-specific probe (gift story, personal brand, collector depth, comfort/judgment) (RQ6)

### Usability themes (each maps to task + RQ)

1. Start from a memory without jargon (T1 → RQ1, RQ2)
2. Express emotion / personality via MPE (T2 → RQ2, RQ6)
3. Set volume of presence (T3 → RQ5)
4. Read AI “why each ingredient” (T4 → RQ4)
5. Manually adjust note percentages before finalizing (T5 → RQ5)

## Ethics

- Tell participants the purpose and get consent.
- Collect only what answers the research questions.
- Anonymise people in the artifacts (P-codes only).
- Participant count and methods are from the live rounds; reconstructed quotes and illustrative task fractions elsewhere in this folder are not lab-published rates.

## How findings update the artifacts

- RQ1–RQ3 confirm or kill the jargon-trap problem statement and the memory-first onboarding
- RQ2 + RQ6 confirm personas (Layla / Karim / Amina) and segment recruitment criteria
- RQ4 confirms the XAI “why each ingredient” layer on the result screen
- RQ5 confirms manual note-percentage control before purchase
- Competitor gaps confirm removing ingredient prerequisites and generating a unique formula
