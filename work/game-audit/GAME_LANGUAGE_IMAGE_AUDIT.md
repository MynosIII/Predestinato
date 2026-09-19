# Game language, usability, and image audit

Completed 18 September 2026. Published to the existing Telemetry 1, F1 Telemetry Games, and Predestinato Vercel projects.

## Delivered

- Spanish/English controls across all 11 standalone games, their hubs, and Predestinato. The career dictionaries include setup, team offers, cards, sponsors, stories, minigame instructions, and results. Language switching updates text without recreating the game or resetting its state.
- Shared black, white, and red styling, rounded panels, readable headings, visible focus states, and consistent controls. Colors that communicate gameplay, including Stroop ink colors, remain distinct.
- Mobile fixes for Aim Trainer, Enduro, Stroop, and Four-in-line. All 11 standalone pages were checked at 390 × 844 in both languages after styles loaded: no page-level horizontal overflow. The driver's wide statistics table scrolls within its own container.
- Clearer driver-guess and Bingo instructions; Four-in-line now explains its two-player rules and supports keyboard input. Higher or Lower also supports keyboard choices. Bingo grid cells now have keyboard controls and labels.
- Corrected the homepage's misleading claims of five driver rounds and a timed circuit mode. Circuit guessing has three modes.
- Corrected driver-guess victory detection to require the actual driver, and circuit answer highlighting to compare stable IDs instead of translated names.

## Image findings and repairs

The initial catalog audit covered **817 unique references**: 308 returned or resolved successfully, 508 returned HTTP 429, and one timed out. The successful count included 24 local references. HTTP 429 means rate limiting; it does not prove that the images are permanently missing. A sampled Wikimedia portrait subsequently loaded in the browser.

**24 local catalog paths were incorrect from nested game URLs.** The files existed, but paths such as `shared/local_images/...` resolved inside a game's directory. The shared resolver now roots these paths correctly. A production guess using Alessandro Nannini verified the repaired portrait URL and successful image load.

**282 remote portraits were successfully downloaded and cached locally.** The resulting catalog has 306 distinct local image references, all present. The source manifest retains their original URLs. Remaining external images can still be rate-limited; this work does not guarantee every external source will remain available.

Higher or Lower now renders portraits as image elements with `object-fit: contain`, separate from card text. Telemetry's driver portraits, avatars, circuit images, and flags also use containment. This prevents container-driven cropping; it cannot restore content already cropped from the original source file. Career sprites intentionally retain their sprite-sheet positioning.

Missing-image fallbacks were added to game portrait rendering and Telemetry's Next Image wrapper. A deliberately missing local test image displayed the fallback correctly. The final bilingual accessibility-label addition was deployed but did not receive a final browser retest.

Local file checks found **zero missing files** among the 306 catalog images, 28 referenced career assets, and 160 SVG layouts belonging to 78 circuits. The production circuit game displayed an SVG and accepted a correct answer. Below-the-fold lazy images were treated as pending, not as broken images.

## Verification

- Telemetry production compilation, TypeScript checks, and all 14 generated pages passed.
- Career regression suite passed: identity validation, route protection, reload warning, form effects, training allocation, season closure, 200 standings consistency cases, and retirement navigation.
- Career rules suite passed, including 46 grids, age classes, store expiry, renewals, and capped effects.
- Re-ran simulations of all nine standard and seven crucial career minigames. Winning paths were found. Timing simulations at 250–500 ms passed for the six relevant crucial games; the tire game succeeded at 150–350 ms and failed at 500 ms. Memory won 9,940 of 10,000 seeded deals under perfect recall. Four-in-line had winning witnesses against opponent depths 3–5. These are modelled inputs, not human-subject usability evidence.
- Checked 27 distinct simulated result strings in English, including dynamic reaction times, counts, and contact results. Fixed two mixed-language result templates discovered by that check.
- Browser checks covered the English career setup through team/card selection, switching back to Spanish while preserving the selected card and funds, a correct Higher or Lower keyboard answer, portrait containment, driver guesses, circuit feedback, Stroop timeout feedback, and a keyboard Four-in-line victory.
- Verified English Bingo controls inside Telemetry's production iframe. The subsequent standalone production check of the newest Bingo keyboard change was blocked by automatic approval review because the usage limit was reached. That final browser check remains unverified.

## Production deployments

| Project | Production URL | Final ready deployment |
| --- | --- | --- |
| Telemetry 1 | https://telemetry-1.vercel.app | `dpl_JDFBKjH1pEt4vFmi8NCSNu8zPcQJ` |
| F1 Telemetry Games | https://f1-telemetry-games.vercel.app | `dpl_99nMDNuPRA6bYMhpjERpGmJHD7To` |
| Predestinato | https://predestinato.vercel.app | `dpl_8Fcnkm43wTBGozFXN52rEPGnw1sx` |

Remaining product limitation: Predestinato still has no saved careers; reloading resets progress, as its start-screen notice explains. No claim of an exhaustive human accessibility study or guaranteed availability of every third-party image is made.

Evidence is stored beside this report in `image-audit.json`, `image-sources.json`, `local-assets.json`, and `result-translations.json`. Career simulation and regression evidence is under the parent `work` directory.
