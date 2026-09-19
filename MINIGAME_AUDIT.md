# Human playability and winnability audit

Date: 2026-09-17. Scope: all 16 implemented minigames, including rare and prestige-event games.

## Verdict

**All 16 have an achievable successful outcome.** The controls and rules are substantially clearer after the fixes below. Browser checks support desktop and touch-layout usability. This is a conditional pass for human playability, not a claim that every person can win: fast visual challenges still lack an accessible alternative, and no recruited-player usability study was conducted.

Winning a minigame improves career performance; it does not guarantee a race victory or championship. Career outcomes also depend on attributes, equipment, strategy, incidents and other drivers. See `AUDIT.md` for the separate career audit and its balance limitations.

## Findings fixed

| Priority | Verified problem | Change |
|---|---|---|
| High | Simon kept accepting taps during the pause after a correctly completed sequence. An extra tap could falsely end the game. | Lock the pads immediately between rounds. |
| High | Clicking again during the gear-change pause restarted the challenge and reset progress. | Add a waiting state and disable the button until the next round. |
| High | Prestige victory checked score alone, allowing a failed objective to earn a victory; seven correct Stroop answers could qualify despite failing before ten. | Explicit completion flags now gate prestige wins. Existing score, position and incident requirements still apply. |
| Medium | Memory instructions promised twelve attempts, tire instructions described five laps, and telemetry implied a nonexistent time limit. | Match the copy to actual rules: five memory errors; six accumulated seconds within a nine-second tire stint; three untimed telemetry panels. |
| Medium | “Release the attack” suggested holding/releasing a control, but slipstream uses two clicks. | Explain the two-click interaction and rename the action “LANZAR ATAQUE.” |
| Medium | Crucial games omitted numerical goals and failure conditions; four-in-a-row never explained gravity or winning directions. | Add explicit goals, controls, timing, errors and examples. Explain racing-line terminology. |
| Medium | The wrapper prevented the intended grid layout, stacking the decorative map above the game. | Restore the desktop grid, collapse the map during mobile play and scroll to the play area when starting. |
| Medium | Random aim targets could extend beyond the mobile arena at its left edge. | Clamp target centers inside safe margins. |
| Medium | Tire control had no visible remaining-time countdown or useful explanation of heat per click. | Show remaining seconds, cumulative progress and a practical reheating hint. |
| Low | Enduro arrow keys could scroll the page, and lane-sequence games required pointer navigation. | Prevent arrow scrolling during Enduro; add 1/2/3 lane shortcuts to traffic and energy. |
| Low | Completed crucial games retained apparently active controls; the strategy HUD still said it was the player's turn. | Disable controls on completion and show the actual strategy-game outcome. |
| Low | The strategy board exposed only column numbers to assistive technology. | Include each column's bottom-to-top contents in accessible labels. This does not make the entire game accessibility-complete. |

## Game-by-game assessment

“Possible” means a valid successful execution was demonstrated, not a measured novice win rate.

| Game | Human control and comprehension | Successful outcome / evidence | Assessment |
|---|---|---|---|
| Clavá la largada | Choose strategy; start; click after lights go out. The green action also changes its text. | Actual timer/handler test at an assumed 200 ms reaction: about 8.15/10 and +3 positions. | Possible; reaction speed affects reward. |
| Clavá la frenada | Click start, then brake inside the visible green interval. Cursor repeats; no deadline forces the first pass. | Production cursor ticks stopped near center: about 9.7/10. | Possible; requires anticipation. |
| Las señales del ingeniero | Watch numbered flashes, repeat 3–6 signals over four rounds. Input has no deadline; one mistake ends the game. | Four correctly recalled sequences produce 10/10. Inter-round tap regression passes. | Possible; working-memory demand remains. |
| Memoria de box | Reveal two cards at a time; six pairs; fifth mismatch ends the game. No clock. | Real handlers reached six pairs. A separate 10,000-deal model, remembering only revealed cards, won 9,940 deals. | Possible; memory and deal order matter. The model assumes perfect recall. |
| Cambios al corte | Three clicks in the green timing window; button locks between rounds. | Production timer/handler test completed three clean changes with a score above 9. | Possible; repeatable cursor allows anticipation. |
| La trazada ideal | Three untimed multiple-choice racing situations; apex terminology is explained. | Three correct answers produce 10/10. | Possible; still assumes some racing judgment. Wrong answers lack detailed teaching feedback. |
| Cuidar para atacar | Tap to heat, wait to cool; accumulate six seconds at 90–101°C within nine seconds. | 400 simulated stints using only rounded displayed temperature; see timing analysis below. | Possible, but demanding. |
| Salir del rebufo | Click to start, click “LANZAR ATAQUE” inside green; no hold gesture required. | Production timer/handler test near center scored above 9. | Possible; timing instructions corrected. |
| La anomalía en los datos | Select the obvious numerical outlier on three untimed panels. | 10/10 in handlers; also completed 3/3 through browser controls using displayed numbers. | Possible and straightforward. |
| La carrera de tu vida | Steer between three lanes, pass 12 cars within 30 seconds; third contact ends the race. | 60 simulated runs succeeded using visible drawn vehicle positions, sampling controls every 250 or 500 ms. | Possible; this is a simple avoidance policy, not a human success-rate estimate. |
| Puntos de frenada | Click/tap 12 shrinking targets; three misses end the challenge. Targets last 1.18 down to 0.762 seconds. | 60 simulated runs succeeded with 250/500 ms click delays. | Possible; target acquisition and pointer travel are assumed within those delays. |
| Sobrevivir al tráfico | Avoid the lane labeled INCIDENTE for 14 sectors; three errors end the challenge. | 60 simulated runs succeeded at 250/500 ms response delays. | Possible; final sector allows 596 ms. |
| Ventana de energía | Choose RECUPERAR's lane; avoid ALERTA's lane; 14 signals, three-error limit. | 60 simulated runs succeeded at 250/500 ms response delays. | Possible; mixed collect/avoid rules demand attention. |
| Duelo en el muro | Untimed four-in-a-row against AI; player moves first. | Legal winning sequences found and replayed through handlers against AI depths 3, 4 and 5. A depth-3 win was also replayed through browser buttons. | Possible; search-generated witnesses do not establish beginner difficulty. |
| Tablero de emergencia | Tap the ● cell 12 times; three wrong/expired commands end the game. | 60 simulated runs succeeded at 250/500 ms delays; final target lasts 565 ms. | Possible; rapid keyboard-only navigation remains poor. |
| Código de banderas | Choose ink color rather than written word; ten answers, one-error limit; 1.7 down to 0.8 seconds. | 60 simulated runs succeeded at 250/500 ms delays. Failed partial sequences cannot earn prestige victories. | Possible for players who can distinguish the colors; accessibility remains a blocker for others. |

## Timing and fairness

The tire policy waits until the **displayed rounded temperature is 92°C or lower**, then clicks after a fixed delay. Each profile used 100 seeded stints with the production timer and heat handlers:

| Assumed response delay | Reached the full six-second goal |
|---|---:|
| 150 ms | 100/100 |
| 250 ms | 100/100 |
| 350 ms | 100/100 |
| 500 ms | 0/100 |

These are assumptions for sensitivity testing, not measurements of people. The slowest policy still earns partial credit. The new hint makes the tested strategy discoverable; an optional relaxed mode would be the appropriate next improvement for slower input.

At attributes of 50 and neutral form, the green window is approximately 339 ms in braking, 264 ms in shifting and 257 ms in slipstream. These are traversing, repeating markers: a player may anticipate a crossing and wait for another pass. The center-stop tests demonstrate feasibility rather than realistically variable human timing.

The memory-deal model has no access to unrevealed identities when deciding its next move. Its 99.4% success rate is conditional on flawless recall and its particular reveal policy. It is not a claim that all deals are impossible/possible for every strategy or that humans will reproduce that rate.

## Browser verification

- All 16 entry screens checked at 390×844 and 1440×900: correct selected game, exactly one visible game panel, no horizontal overflow.
- Mobile Enduro: the road and all three steering controls fit simultaneously; the controls were 48 px high in the measured layout.
- Mobile aim: inspected a 72 px target fully within the arena; code now clamps random edge positions.
- Completed telemetry 3/3 by reading the numbers and clicking the outlier.
- Replayed a complete legal four-in-a-row win using browser buttons; winning result and continuation action appeared.
- No browser console errors reported in the final inspected session.

This was desktop-browser viewport testing, not a physical phone/device lab. Not every timed game was won manually in the browser; their successful paths were exercised with a deterministic clock and a small DOM/canvas substitute.

## Remaining limitations

1. **Accessibility:** Stroop relies on color perception; timed grid/aim games and canvas racing lack equivalent nonvisual play. Reduced-motion preferences do not provide a relaxed timing mode. Do not advertise universal accessibility.
2. **Beginner difficulty:** Six-choice Stroop at 0.8 seconds, the single-error Simon/Stroop rules, and higher-level strategy AI need testing with actual new players. Simulated wins do not validate onboarding or enjoyment.
3. **Pause/resume:** These challenges have no explicit pause control. Switching tabs or opening another interface can affect timer behavior. A full interrupted-play test matrix remains outstanding.
4. **Feedback:** Racing-line answers could explain why each choice was right or wrong; the current result gives only the total. Several games still duplicate the title/instructions above their play area.
5. **Career scope:** Winning a minigame does not by itself prove a career, championship or Triple Crown is easy to win. The earlier career simulations are separate and used assigned performance profiles.

## Reproduce

```powershell
node work/minigame-audit.cjs --verify
node work/runtime-smoke.js
node work/audit-regressions.cjs
node work/audit-rules.cjs
node work/build-minigame-preview.cjs
node work/audit-server.cjs
```

Open `http://127.0.0.1:4173/work/minigame-preview.html` for the isolated practice selector. It uses synthetic career data and is a development fixture, not a player-facing save or practice mode. If the local server is already running, reuse it.

Machine-readable results: `work/minigame-audit.json`. Before-fix inter-round regressions: `work/minigame-audit-baseline.json`. Source: `app.js`, `crucial-games.js`, `styles.css` and the existing UI in `index.html`.
