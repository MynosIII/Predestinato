# Predestinato — gameplay, UX and UI audit

Audit completed 2026-09-17. The core career loop is playable in the tested scenarios, including losing a minigame, closing a season, changing contracts, developing the driver and reaching retirement. Several rules and interface bugs were corrected. This is a playable prototype, not a release-readiness or full-accessibility certification.

## Corrected issues

| Impact | Finding | Result |
|---|---|---|
| High | F1 and other professional grids could contain karting teams. | Local race fields now contain the selected championship's teams and fictional competitors from that category. All 46 contract-team grids have eight teams and sixteen drivers. |
| High | Drivers could still be racing in Mini Rookie at age 40; opponents could freeze at age 22. | Karting progresses through Mini, Junior, Senior and Master classes. Local opponents keep aging. These age bands are game design, not official competition regulations. |
| High | Changing the player's wins left an impossible total number of victories in the field. | Rival wins are reconciled against the race count, with point-based limits and stable repeated rendering. No inconsistent field-win totals in 8,825 tested seasons. |
| High | Championship adjustment could leave a champion with too few points for their wins and podiums. | Points now respect the minimum implied by those results. |
| High | Staff described as seasonal remained owned and their stat boosts persisted. | Staff support expires; it can be rehired next season. Temporary consumables expire. Permanent learning purchases are explicitly labeled and limited to one per season. Physio's accumulated career protection remains. |
| High | Going back to setup could reset capital or other career state. | Active careers redirect setup/home navigation back to the career screen. Returning home after the career ends still works. |
| Medium | Repeated season-finalization calls could shorten contracts twice. | Season finalization is idempotent. |
| Medium | Form changed displayed stats but was omitted from the main event's performance calculation. | Event scoring, starting position and consistency-based incident risk use effective stats. |
| Medium | Training showed “+ PT” without a number and could preview an applied improvement twice. | Allocations are real text, and applied values are displayed without adding the plan again. |
| Medium | Preseason tables showed simulated final points before any dates were played. | The player's preseason grid now shows zero points and no final ranking until results are available. |
| Medium | Temporary boosts appeared as permanent stat progression. | Permanent-stat arrows exclude temporary modifiers; capped temporary effects only reverse the amount actually applied. |
| Medium | Fractional racing numbers such as 3.5 were accepted. | Both form submission and route validation require an integer from 1 to 99. |
| Medium | Dialogs lacked accessible names; the country control lacked its field label. | Added dialog names and the country label relationship. The grid minigame's active target has a symbol and an accessible state label. |
| Medium | Refresh could silently lose a long career. | Added a visible no-save notice and a before-unload guard. Persistence itself remains unimplemented. |
| Low | Repeated victories were described as the first win, skill labels repeated, and unrelated incidents were called starting-line incidents. | Corrected the report copy. |

## Simulations

270 seeded careers; 8,825 completed seasons. Three difficulty levels × three starting-team price tiers × three skill profiles × ten seeds. Careers stop at financial elimination or age 55. In addition, the original smoke suite passes its 180 formula-progression scenarios; these are a different, narrower test and should not be pooled into the balance sample.

| Difficulty | Careers | Reached retirement | Financial elimination | Reached F1 |
|---|---:|---:|---:|---:|
| easy | 90 | 90 | 0 | 59 |
| normal | 90 | 80 | 10 | 58 |
| hard | 90 | 8 | 82 | 8 |

Interpretation: normal mode supports complete careers under the tested policy. Hard mode is substantially more restrictive, especially with more expensive initial contracts. This is a balance finding, not proof that every human player will see these rates. Prices and starting capital were not broadly retuned in this audit.

The policy uses a German-origin Calculador driver, picks the lowest-risk available card, favors money-preserving story choices, accepts original sponsor terms, uses default training and selects the highest available formula level with lower seat cost as a tiebreaker. It does not buy shop upgrades. Minigame results are injected as novice (score 4, −2 positions), steady (7, +2) or expert (9.5, +5); those results have no skill-induced crash, while ordinary game randomness can still cause incidents. This measures career-system behavior rather than human reaction skill or fun. Market choices are assigned through game data/functions rather than browser form automation. Ten-country offer coverage is checked separately.

Invariants checked per season: no stalled interaction loop, a selectable card, valid stats and budget, one history entry per season, matching report/table points and position, wins ≤ podiums ≤ races, victories supported by points, homogeneous grid disciplines and no childhood karting class for adults. The dataset records field-win totals; its failure count is 0.

| Difficulty | Skill profile | Starting tier | Retirement | F1 | Seasons played |
|---|---|---|---:|---:|---|
| easy | novice | budget | 10/10 | 0/10 | 48–48 |
| easy | novice | mid | 10/10 | 0/10 | 48–48 |
| easy | novice | top | 10/10 | 1/10 | 48–48 |
| easy | steady | budget | 10/10 | 10/10 | 48–48 |
| easy | steady | mid | 10/10 | 9/10 | 48–48 |
| easy | steady | top | 10/10 | 9/10 | 48–48 |
| easy | expert | budget | 10/10 | 10/10 | 48–48 |
| easy | expert | mid | 10/10 | 10/10 | 48–48 |
| easy | expert | top | 10/10 | 10/10 | 48–48 |
| normal | novice | budget | 10/10 | 0/10 | 48–48 |
| normal | novice | mid | 2/10 | 0/10 | 6–48 |
| normal | novice | top | 9/10 | 1/10 | 6–48 |
| normal | steady | budget | 10/10 | 10/10 | 48–48 |
| normal | steady | mid | 9/10 | 8/10 | 6–48 |
| normal | steady | top | 10/10 | 9/10 | 48–48 |
| normal | expert | budget | 10/10 | 10/10 | 48–48 |
| normal | expert | mid | 10/10 | 10/10 | 48–48 |
| normal | expert | top | 10/10 | 10/10 | 48–48 |
| hard | novice | budget | 0/10 | 0/10 | 3–5 |
| hard | novice | mid | 0/10 | 0/10 | 2–2 |
| hard | novice | top | 0/10 | 0/10 | 1–1 |
| hard | steady | budget | 1/10 | 1/10 | 3–48 |
| hard | steady | mid | 0/10 | 0/10 | 2–2 |
| hard | steady | top | 0/10 | 0/10 | 1–3 |
| hard | expert | budget | 7/10 | 7/10 | 5–48 |
| hard | expert | mid | 0/10 | 0/10 | 2–2 |
| hard | expert | top | 0/10 | 0/10 | 1–5 |

## Browser and interface review

Reviewed the live interface at approximately 1440px desktop and 390px mobile. Played setup, a preseason card, a timed grid-minigame failure, the track report, annual settlement and entry into the following season. Checked training allocation/confirmation/reopening, shop and standings dialogs, fractional-number rejection, and protected home navigation. Isolated synthetic browser fixtures verified professional grids and a 40-year-old's Master karting class. These fixtures are explicitly test states, not claims of manually playing a whole career.

No page errors were recorded in the inspected live flows. The tested mobile setup and dialogs had no page-level horizontal overflow; shop and standings dialogs fit inside a 390px viewport. Racing identity, red primary actions, cards and financial grouping remain consistent. Small secondary text, dense mobile dashboards and time-sensitive minigames still warrant human usability testing. No formal contrast measurement or complete screen-reader pass was performed.

## Remaining limitations

1. **High: no save/resume.** A reload warning helps prevent accidents but does not recover from a closed tab, browser crash or device change. A versioned save format plus explicit new-game/reset flow is the most valuable next feature for a 48-season career.
2. **High: timed-game accessibility is incomplete.** Canvas, color-recognition and rapid-target games are not proven fully usable with keyboard/screen reader input. The grid improvement alone does not solve this. Provide input alternatives and an assist mode, then test every minigame manually with those inputs.
3. **Medium: financial difficulty needs deliberate tuning.** Expensive hard-mode starts frequently end before sponsors/professional salaries become available. The mid-tier option is not necessarily safer than a stronger short contract. Use the tier-level table above to decide the intended challenge; do not assume “balanced” means low financial risk.
4. **Medium: standings remain an aggregate season model.** Points, titles and wins are reconciled summaries, not a stored race-by-race ledger. The player's local field is separate from the international reference championships. The fixed invariants improve coherence but do not prove every championship could be reconstructed as an exact schedule of race finishes.
5. **Medium: browser coverage is representative.** A full manual pass of all minigames, real touch devices, background-tab timer behavior and sponsor/market keyboard flows remains outstanding.

## Reproduce

Run from the repository root with Node.js:

```powershell
node work/runtime-smoke.js
node work/audit-regressions.cjs
node work/audit-rules.cjs
node work/audit-simulations.cjs
node work/build-audit-preview.cjs
node work/audit-server.cjs
```

The local server binds only to 127.0.0.1:4173. Visual fixtures are /work/audit-preview.html?case=f1, ?case=karting and ?case=store. Regenerate the fixture after changing markup.

Evidence: work/audit-simulations.json (season traces), work/audit-simulation-summary.json, work/audit-rules.json, work/audit-regressions.json, work/audit-final-smoke.json. work/audit-open-findings.json records the earlier, now-corrected category/staff problems. Production changes are in app.js, index.html, styles.css and crucial-games.js.

Regression result: PASS. Rules result: PASS. JavaScript syntax and git diff whitespace checks were also run.
