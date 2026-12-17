# Follow-ups (queued, not in this pass)

Separate reviewable changes — do not fold into the current fix commit.

1. **`src/styles/style.css` cleanup** — purge ~27% dead rules (~1,670 lines), dedupe ~213 duplicated lines, then split per page (`header`, `home`, `about`, `projects`, `contact`, `resume`, `case-study`).
2. **Shared MCP module for client** — point `src/lib/webmcp.ts` at `lib/mcp.ts` (or a thin shared package) so browser WebMCP and server/API stay in sync.
3. **`CaseStudyFrame` component** — replace the four near-identical iframe wrapper pages (`YouScent`, `YouScentSaaS`, `Tech4U`, `HikingMode`) with one data-driven component.
4. **Home scroll-hijack** — remove or gate auto-navigate to `/projects`; cancel the delayed `navigate()` on unmount / newer navigation.
5. **`ParticleCanvas` particle cap** — cap ~600 particles (or sprite `drawImage`) instead of ~1,700 arcs/frame.
6. **FormSubmit fallback decision** — drop the third-party contact fallback or document it in Terms (it bypasses server validation and rate limits).
