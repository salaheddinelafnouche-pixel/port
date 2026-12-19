# Case study: Google Maps Hiking Mode

Senior UX case study + ready web tool. Hiking mode lives **inside** Google Maps patterns for serious backpackers / long-distance hikers, and stays open to day & weekend hikers via a lighter preset.

**Narrative site:** [`../..`](../..) — `npm run dev` from `case-studies/hiking-mode/` (port 5174).

> Research in this case study is **synthesized** for portfolio/product storytelling. Quotes and stats are labeled Hypothesis — not live fieldwork.

## Story arc

1. **Empathize** — Mixed survey + interviews (invented instruments & findings)  
2. **Define** — Backpacker-led problem: trail continuity, day-commit clarity, offline & bailouts  
3. **Happy path** — H1–H3 must-works inverted from edge themes T1–T3 (`#happy-path`)  
4. **Ideation (low-fi)** — WF01–08 as the build brief on Maps chrome (`#ideation`)  
5. **Solution** — H1–H3 ship as Google Maps Hiking Mode features (hi-fi on `#solution`)  
6. **Prototype** — Figma flow + working web tool implementing the same briefs  

## Decision

Optimize Hiking mode for **multi-day trail continuity and safety planning**, with a **Day / Weekend preset** — not a separate day-hike discovery product.

Linked clusters (designed party, not fielded survey %): **C1** handoff at the lot, **C2** night-before sheet, **C3** exits before scenery, **C4** lighter door. Retired F1–F6 survey storyboard lives in [`../ux-research/google-maps-hiking-mode/findings.md`](../ux-research/google-maps-hiking-mode/findings.md) only.

## Document map

### Empathize
| File | Purpose |
|------|---------|
| [analysis.md](../ux-research/google-maps-hiking-mode/analysis.md) | Problem, users, decision |
| [research-plan.md](../ux-research/google-maps-hiking-mode/research-plan.md) | Mixed methods plan |
| [survey-instrument.md](../ux-research/google-maps-hiking-mode/survey-instrument.md) | Survey questions |
| [interview-guide.md](../ux-research/google-maps-hiking-mode/interview-guide.md) | Interview themes |
| [findings.md](../ux-research/google-maps-hiking-mode/findings.md) | Retired survey storyboard (never fielded) |
| [empathy-map.md](../ux-research/google-maps-hiking-mode/empathy-map.md) | Maya (primary) |
| [personas.md](../ux-research/google-maps-hiking-mode/personas.md) | Maya + Jordan |
| [journey-map.md](../ux-research/google-maps-hiking-mode/journey-map.md) | Four-day section journey |

### Define, happy path & wireframes
| File | Purpose |
|------|---------|
| [define.md](define.md) | Problem statement, HMW, principles |
| [../ux-research/google-maps-hiking-mode/pain-points-and-edge-cases.md](../ux-research/google-maps-hiking-mode/pain-points-and-edge-cases.md) | Edge themes T1–T3 and happy paths H1–H3 (before Ideation / Solution) |
| [ideation-wireframes.md](ideation-wireframes.md) | Ideas on Maps chrome; low-fi WF index for live `#ideation` + Solution map |
| [wireframes/](wireframes/) | Low-fi SVG frames WF01–WF08 (shown on `#ideation`) |
| [`../../public/wireframes/`](../../public/wireframes/) | Served low-fi assets for the narrative site |
| [`../../public/solution/`](../../public/solution/) | Hi-fi Maps feature phones used by `#solution` |

### Prototypes
| Deliverable | Link |
|-------------|------|
| Narrative case study site | [`../..`](../..) — `npm run dev` → port 5174 |
| Figma hi-fi + prototype | [Google Maps — Hiking Mode Hi-Fi](https://www.figma.com/design/j4pcwkgYmAAmifmdROaYfQ) — frames pending MCP sync; see [figma-hifi-handoff.md](figma-hifi-handoff.md) |
| Clickable Hi-Fi prototype | [`../../web`](../../web) — `npm run dev` → port 5173 |

## Product capabilities (mapped to research)

| Capability | Cluster |
|------------|---------|
| Hiking travel mode | C1 |
| Trail-first map + waypoints | C1, C3 |
| Multi-day overview & day plan | C2 |
| Elevation & steep flags | C2, C3 |
| Safety strip (share / bailout / advisory) | C2, C3 |
| Offline pack | C3 |
| Backpacker vs Day/Weekend preset | C4 |

## How to present

Open the [case study site](../..) (`npm run dev` on port 5174) and scroll **Happy path → Ideation → Solution** to show low-fi as the build brief → click through Figma starting at **01 Home Search** (low-fi LF page when synced) → run the web app and enter **Hike** mode on the Sierra Crest demo corridor to verify H1–H3. Docs in this folder remain the research/spec source of truth.
