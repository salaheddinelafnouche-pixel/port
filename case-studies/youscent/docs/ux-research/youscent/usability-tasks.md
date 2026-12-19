# Usability tasks: YouScent

Status: **Live tasks + illustrative score tables** — the five tasks were run with n=12 on the Figma flow; Success/Assist/Fail counts below are reconstructed illustrations, not published lab rates.

**Prototype:** Clickable AI Scent Lab / Figma flow (editable note % and XAI focus). The portfolio HTML demo shows fixed weights and expand-to-read “why” — do not treat that demo as the tested artifact.  
**Screens in order:** welcome → emotion → memory → archetype → volume of presence → generation → result (with note edit)  
**Participants:** n=12 (same pool as discovery interviews)  
**Focus:** Explaining AI reasoning (XAI) and adjusting note percentages manually before finalizing

## Scoring

| Code | Meaning |
| --- | --- |
| Success | Completed without help |
| Assist | Completed after one clarifying prompt |
| Fail | Abandoned, wrong path, or could not complete |

Counts below are **illustrative** reconstructions of friction patterns. The live case study publishes task objectives and design decisions instead of these fractions.

---

## T1 — Start from a memory

**Goal:** From welcome, reach memory input and describe a personal scent memory without using note jargon.

**Maps to:** RQ1, RQ2 · Screens: welcome, memory

**Scenario:** “You want a perfume that feels like a real place or moment from your life. Start creating one. Use your own words — you don’t need perfume vocabulary.”

### Synthesized outcomes (n=12)

| Result | Count |
| --- | --- |
| Success | 9 |
| Assist | 2 |
| Fail | 1 |

**Friction (Hypothesis):** One participant waited for a “floral / woody / fresh” picker and stalled on welcome. Assists were “you can type a story here” prompts. Enthusiasts sometimes typed note names anyway; flow still accepted narrative.

**Implication:** Keep welcome and memory as story-first; do not lead with note taxonomies.

---

## T2 — Express emotion and personality (MPE)

**Goal:** Complete emotion and archetype (personality) steps so the system has Memory · Personality · Emotion inputs.

**Maps to:** RQ2, RQ6 · Screens: emotion, archetype

**Scenario:** “Continue the creation. Choose how the scent should feel emotionally, and pick the personality direction that fits you (or the person you’re gifting).”

### Synthesized outcomes (n=12)

| Result | Count |
| --- | --- |
| Success | 8 |
| Assist | 3 |
| Fail | 1 |

**Friction (Hypothesis):** “Archetype” label felt abstract for Gift Givers and for Amina-like low-jargon users until examples clarified. Emotional Seekers moved quickly; Identity Crafters wanted clearer “this becomes my signature” framing.

**Implication:** Soften archetype language; keep emotional anchors concrete (textures / moods already in interviews).

---

## T3 — Set volume of presence

**Goal:** Set sillage / strength (volume of presence) before generation.

**Maps to:** RQ5 · Screen: volume of presence

**Scenario:** “Decide how strongly this scent should show up around you — intimate, moderate, or filling a room — then continue.”

### Synthesized outcomes (n=12)

| Result | Count |
| --- | --- |
| Success | 10 |
| Assist | 2 |
| Fail | 0 |

**Friction (Hypothesis):** “Volume of presence” was clearer with metaphor (intimate / room) than with perfumery “sillage.” Two assists asked whether higher meant longer lasting vs. louder projection.

**Implication:** Keep metaphor labels; optional microcopy distinguishing projection vs. longevity if both are controlled later.

---

## T4 — Read the result and the AI’s “why”

**Goal:** Open the generated formula and explain in their own words why at least one ingredient was chosen (using the XAI explanation).

**Maps to:** RQ4 · Screens: generation, result

**Scenario:** “Your formula is ready. Read how the AI connected your story to the ingredients. Tell me why one of these notes is in your scent.”

### Synthesized outcomes (n=12)

| Result | Count |
| --- | --- |
| Success | 7 |
| Assist | 4 |
| Fail | 1 |

**Friction (Hypothesis):** When “why” copy was skimmed or buried, trust flattened — participants treated the result as a black box. Assists were “scroll to the reason under each note.” One fail abandoned when explanation reused note jargon without tying back to their memory phrase.

**Implication:** Surface XAI next to each ingredient; echo the user’s memory language in the explanation. This was a Validation-phase priority on the live site.

---

## T5 — Manually adjust note percentages

**Goal:** Change at least one note percentage on the result, then confirm readiness to finalize (no real purchase).

**Maps to:** RQ5 · Screen: result (edit weights)

**Scenario:** “Before you would buy or save this, adjust the formula — make one note stronger or quieter using the percentages — then say when you’d be done.”

### Synthesized outcomes (n=12)

| Result | Count |
| --- | --- |
| Success | 8 |
| Assist | 3 |
| Fail | 1 |

**Friction (Hypothesis):** Sliders without live total / balance feedback caused hesitation (“Will this break the perfume?”). Enthusiasts wanted precise control; Emotional Seekers wanted fewer numbers and more “stronger / softer.” One fail refused to touch percentages without smelling.

**Implication:** Keep manual note-percentage control (published Validation focus); add reassurance that edits stay within a valid composition, and consider softer language alongside numbers.

---

## Cross-task summary (Hypothesis)

| Task | Success rate (synth.) | Dominant friction |
| --- | --- | --- |
| T1 Memory start | 9/12 | Expectation of jargon quiz |
| T2 Emotion / archetype | 8/12 | Abstract “archetype” |
| T3 Volume of presence | 10/12 | Sillage vs. longevity |
| T4 XAI read-back | 7/12 | Buried or jargon-heavy “why” |
| T5 Note % edit | 8/12 | Fear of breaking the formula |

Lowest success on **T4** reinforces the published emphasis on explainable AI. **T5** confirms control must exist but needs safety framing. Full findings: [findings.md](findings.md). Decisions changed: [decisions.md](decisions.md).
