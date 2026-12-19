# YouScent SaaS — measurement copy handoff

The React source for this case study lives in a **separate repo**. Do **not** patch `assets/index-*.js` for measurement fixes. Apply the copy below in source, rebuild, then replace `public/youscent-saas/` per [README.md](README.md).

## Confirmed facts (keep)

- Second usability round: **8 of the original 12** participants against the shipped compose flow (not 20 distinct people).
- Four core tasks: mood anchor, memory capture, archetype + sillage, formula review / ratio customize.
- Product facts: 5 complimentary credits; Freemium 2 briefs/mo; Professional 500 briefs/mo; plans from $0 to $19/month.
- Qualitative barriers → design changes (chips, visible ratios, phone-sized strength).

## Required copy changes

### 1. Phase 03 title

- Rename eyebrow / section from **Impact** → **Product facts** (or “Atelier facts” without an Impact phase label).
- Keep credits and plan limits as product configuration, not outcome metrics.

### 2. Metric bars (misleading scale)

Current UI draws Freemium `2 / mo` at ~20% width next to Professional `500 / mo` at 100%. That implies 2 is 20% of 500; it is **0.4%**.

**Fix (pick one):**

- Prefer: drop the fill bars; show plain labels `2 / mo` and `500 / mo` with no proportional track.
- Or: set Freemium bar width to `0.4%` (or a minimum visible 1px) and caption “Bar scale is absolute briefs/month; Freemium is 0.4% of Professional.”

### 3. Success targets without invented results

Protocol copy says “empirical success targets locked before sessions.” Do **not** invent completion %, time-on-task, or SUS unless logged.

Replace outcome claims with:

- What each barrier was.
- What changed in the product.
- That task success rates for the n=8 round are **not published** here (awaiting logged unaided / assisted / fail counts).

Suggested Phase 02 closer:

> Eight returning participants walked four compose tasks. Sessions surfaced rigid input, buried formula control, and desktop-bound strength. Chips, live ratios, and touch-sized sliders shipped from that round. Task success fractions are not reported on this page.

### 4. Primary outcome (proposed — do not publish as collected)

See [docs/measurement-outcomes.md](../../docs/measurement-outcomes.md):

> Unique first-time composers who reach a valid formula within 24 hours ÷ all first-time starters (exclude tests; wait for window close). Track brief claims within 7 days separately.

## Checklist after source rebuild

1. `npm ci && npm run build` in the SaaS case-study repo (portfolio base path).
2. Copy `dist/index.html` + `dist/assets/*` into this folder; update hashed tags; no `?v=N`.
3. Confirm Phase 03 says Product facts; bars are honest; no fake Impact lift.
4. Confirm n=8 is framed as a subset of the original 12.
5. Drop orphaned previous hash files.
