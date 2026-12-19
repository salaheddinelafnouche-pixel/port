# Findings: YouScent

Status: **Live rounds + reconstructed wording** — n=12 confirmed; quotes and illustrative task fractions are reconstructed, not lab-published rates.

## Sample (synthesized)

- Discovery interviews: n=12 (3 per segment: Scent Enthusiasts, Emotional Seekers, Identity Crafters, Gift Givers)
- Usability tests: n=12 (same pool; tasks T1–T5)
- Competitor audit: Waft, Scentbird, Wikiparfum, Philyra (Puig)

## Discovery findings

### F1 — Note jargon predicts little for most buyers (RQ1)

Hypothesis: Across segments, fragrance note lists rarely helped people predict smell. Enthusiasts used notes as a *secondary* check after a story or sample; Emotional Seekers and Gift Givers experienced note copy as gatekeeping. Selection felt like “guesswork” at counters and in quizzes that force floral vs woody.

Hypothetical interview: “Those words don’t smell like anything until I’ve already smelled the bottle.”

### F2 — Natural vocabulary is memory, texture, and time of day (RQ2)

Hypothesis: When asked to describe a desired scent, participants led with autobiographical scenes, temperature, softness/sharpness, and time of day — not pyramids. This supports Memory and Emotion as primary inputs; Personality/archetype as a secondary shaping layer (MPE).

Hypothetical interview: “I’d say rain on a Thursday morning before I’d say bergamot.”

### F3 — Anxiety peaks at commitment without a sensory or narrative bridge (RQ3)

Hypothesis: Highest stress moments were: (1) buying unseen with only note copy, (2) retail judgment / sounding “stupid,” (3) gifting when the story can’t be explained to the recipient. Catalog matching reduced uniqueness anxiety but not “is this mine?” anxiety.

Hypothetical interview: “I’m not scared of perfume. I’m scared of looking foolish and guessing wrong.”

### F4 — Trust rises when the AI echoes the user’s story ingredient-by-ingredient (RQ4)

Hypothesis: Willingness to treat an AI formula as “theirs” hinged on a clear *why* tied to their narrative — not on model credentials. Explanations that only restated note names without the memory link did not move trust. Identity Crafters especially wanted the scientific *why*; Emotional Seekers wanted emotional fidelity.

Hypothetical interview: “If it tells me why this note is in *my* story, I’ll listen. If it just lists molecules, I don’t.”

### F5 — People want editable weights after generation, not a locked formula (RQ5)

Hypothesis: Most participants wanted some post-generation control. Enthusiasts preferred percentage-level note control; others preferred stronger/softer framing with percentages underneath. A black-box “take it or leave it” result reduced ownership even when the story matched.

Hypothetical interview: “Generate it for me — then let me turn one thing up before I commit.”

### F6 — One MPE flow can serve four segments with tone and depth, not separate products (RQ6)

Hypothesis: All four segments shared the job “turn something personal into a formula without jargon.” Differences were intensity of control (Enthusiasts / Identity Crafters) and need for judgment-free, gift-explainable language (Emotional Seekers / Gift Givers). Divergent full flows were unnecessary; shared wizard + tunable depth was enough.

Hypothetical interview: “Don’t give me a different app. Give me a path that doesn’t make me feel dumb — and let the collectors dig deeper at the end.”

## Usability findings

### U1 — Story-first entry works; jargon quizzes are expected and harmful (T1)

Hypothesis: 9/12 succeeded on memory start. Failures/assists clustered on expecting a traditional note quiz. Leading with story removed the elitist frame called out in personas (Layla / Amina).

### U2 — “Archetype” needs plain-language scaffolding (T2)

Hypothesis: Emotion step was faster than archetype. Gift Givers and low-jargon users needed examples. Personality pulse remains valuable but labeling and examples matter.

### U3 — Volume of presence is usable with metaphors (T3)

Hypothesis: 10/12 succeeded when intimate / room-scale language was available. Clarify projection vs longevity if both appear later.

### U4 — XAI is the weakest link when buried or jargon-heavy (T4)

Hypothesis: Lowest success (7/12). Trust dropped when reasons were hard to find or didn’t reuse the participant’s memory phrases. Validates the Validation-phase focus on explaining AI reasoning.

### U5 — Note-percentage edit increases ownership if safety is clear (T5)

Hypothesis: 8/12 adjusted weights successfully. Hesitation came from fear of “breaking” the perfume. Manual adjustment should stay; add balance/validity feedback.

## Affinity clusters

See [affinity-clusters.md](affinity-clusters.md) for C1–C5 grouping F1–F6 and U1–U5 into design implications.

## Decision implication

**Choose emotion- and memory-led discovery** (MPE wizard, no ingredient prerequisites, unique formula) with **explainable AI on the result** and **manual note-percentage control** before finalize. Reject ingredient-literacy customization and catalog-only matching as the primary optimization. Traceability: [decisions.md](decisions.md).

## Biggest assumption still to validate

Whether XAI + editable weights produce enough trust to buy **unseen**, or whether a physical sample / smell step remains mandatory for low buy-unseen segments (Amina-like) even after a perfect narrative match.
