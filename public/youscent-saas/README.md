# YouScent SaaS case study (built artifact)

This folder is the **production build** of the YouScent SaaS case-study app. The React source does **not** live in this portfolio repo (unlike `case-studies/hiking-mode`).

**Measurement copy:** do not edit hashed JS for honesty fixes. Use [COPY-HANDOFF.md](COPY-HANDOFF.md) in the source repo, then rebuild. Portfolio-wide outcome definitions: [docs/measurement-outcomes.md](../../docs/measurement-outcomes.md).

## Do not hand-edit hashed bundles

- `assets/index-*.js` and `assets/index-*.css` are Vite content-hashed outputs.
- Never append CSS or patch minified JS in place. That breaks the hash contract and forces `?v=N` cache-busting.
- Overlay styles that must ship without a full rebuild go in `work-record.css` (outside `assets/`) and are linked from `index.html` after the hashed CSS.

## Rebuild procedure

1. Open the YouScent SaaS case-study source repo (separate from this portfolio).
2. Build for the portfolio base path, for example:

   ```bash
   npm ci
   npm run build
   ```

3. Copy the fresh `dist/index.html` and `dist/assets/*` into `public/youscent-saas/`, replacing previous hashed files.
4. Keep `work-record.css` only if the rebuilt CSS does not already include those rules; otherwise delete the overlay link from `index.html`.
5. Update `index.html` script/link tags to the **new** hashed filenames. Do **not** add `?v=N` query strings.
6. From the portfolio root, run `npm run build` and verify `/youscent-saas` loads the SPA shell and the iframe study.

## Current exception

`assets/index-57423da4.js` includes temporary hero provenance (Who / When / Live); the Work Record section and Record nav were removed in-portfolio. Hero strip styles live in `work-record.css`.

The same bundle also carries an in-portfolio **usability ↔ barriers** narrative match (rewritten `Ji` findings + `G0` pairs, phase/session bridge copy, and `finding-pair` badges). Pair-badge styles live in `work-record.css`.

**From barriers to insights** also has an in-portfolio image jump strip and per-pair evidence stages (`G0.icon`: Pair 01 → `screenshots/feature-create.png` compose framing; Pair 02 → `usability-mockups/result.png` auditable formula; Pair 03 → `usability-mockups/volume.png` phone touch slider; `L0` jump + stages; finding badges as `#pair-0N` anchors). Stage styles live in `work-record.css`.

**Hidden by the overlay (2026-12-23):** the bundle still renders two strips that `work-record.css` hides with `display:none`: the image jump strip above the barrier pairs (`.barrier-jump`) and the three-phase tab strip under “How YouScent came to life” (`.lifecycle-tabs`). Phases stay reachable from the header nav, the mobile menu, and the in-page phase buttons. At the next full rebuild, remove both strips in source (including the `tabpanel` roles on the phase panels), then drop the overlay rules.

**Reveal fix (2026-12-23):** `work-record.css` also forces `.lifecycle-content.reveal` visible. The bundle's scroll reveal needs 12% of the block on screen, which the tall Research phase can never reach, so opening Research directly from the top showed a blank page. In source, take `reveal` off that wrapper (or use a threshold of 0), then drop the rule.

**Logic-break patch (2026-12-17):** in-portfolio string fixes on the same hashed-asset exception path — Pair 03 insight title corrected to Software-as-a-Service; barriers sub-copy no longer claims every frame is “evidence from the screens above”; Screen 07 finding cross-links Pair 03 touch follow-up; Phase 02 intro frames N=8 as a second round after the 12-participant prototype research. Bundle renamed `index-5610bf38.js` → `index-13413e4b.js` (sha256 prefix) so the immutable cache contract stays valid.

**Logic-break patch round 2 (2026-12-17, owner-confirmed facts):** added a 6th evaluation tile to the `Ji` array — Screen 05 “Sillage & strength” (Task 3 · Sillage calibration, `usability-mockups/volume.png`) badged `Pair 03 · Platform & touch barriers`, giving Pair 03 the same visual evidence trail as Pairs 01–02; mobile nav label updated `5-screen deck` → `6-screen deck`; Phase 02 framing upgraded to “a second, task-based round with 8 of the original 12 participants” (the round reused participants from the 12-participant consumer research). Bundle renamed `index-13413e4b.js` → `index-57423da4.js` (sha256 prefix).

**Measurement honesty patch (2026-12-19):** Phase 03 / nav **Impact** → **Product facts**; removed misleading proportional metric bars (Freemium 2/mo was drawn at 20% of Professional 500); protocol no longer claims unpublished “empirical success targets”; Phase 02 closer states task success fractions are not reported. Bundle renamed `index-57423da4.js` → `index-a7bb312b.js` (sha256 prefix). Track hide also in `work-record.css`. Apply the same edits in source via [COPY-HANDOFF.md](COPY-HANDOFF.md) at the next full rebuild, then drop this exception note.
