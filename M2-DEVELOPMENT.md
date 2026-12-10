# RewardWallet M2 — Quick Lookup & Wallet

Development version: `0.4.0-dev.m2` | Branch: `feature/v0.4.0` | Production remains v0.3.2.

## Baseline and scope

Built from the accepted M1 local-test archive (RewardWallet-M1-Local-Test-r1.zip). The user reported that its M1 patch was committed and the milestone closed. The live feature branch was not independently fetched. Run the included read-only M2 baseline verification script on a fresh download of the current feature branch; all 16 expected M1 files must match before applying the patch.

| Issue | Implementation |
|---|---|
| M2-01 | Fresh lookup, compact header, clear/new lookup, empty-wallet onboarding and session state |
| M2-02 | Six quick tiles, expandable full category list, offline suggestions and custom merchant saving |
| M2-03 | Results-focused view, compact alternatives, shared mode selector, change purchase and expandable context |
| M2-04 | Existing engine ranking, ties, native units, expandable calculations and conditional/cap/activation/valuation/conflict notices |
| M2-05 | Compact collapsed cards, one expanded at a time, generic illustrations and compact rule summaries |
| M2-06 | Dedicated full profile with details, existing editor, confirmation for removal and Back to Wallet |
| M2-07 | Local sort preference and individual notices for identifiable conditions |
| M2-08 | Existing automated suites and simulated browser scenarios passed; user local acceptance pending |

## Compatibility and intentional decisions

- Existing `rewards.js`, `storage.js`, `seed.js`, test suites, manifest and icons are byte-identical to M1. Public seed is empty. No live API or new dependency.
- Existing 14 purchase categories retained. The quick Shopping (retail) tile maps to the existing `retail` category; Online shopping and Wholesale clubs remain distinct. No category IDs or saved rules are migrated.
- Merchant suggestions require a user selection or manual category selection. Merchant coding remains approximate. Changing category clears old purchase conditions; selecting a known merchant restores its known brand and qualifying portal when applicable.
- Lookup uses the existing shared comparison mode, saved using the existing storage manager. Unvalued cards are unranked in monetary modes. Native mode does not declare winners. Unconfirmed brand/portal/payment bonuses are described as potential, not applied without matching context. Existing capped rate semantics are retained: the rate applies only to remaining eligible spend, not necessarily the whole purchase.
- Wallet sorting uses a separate local UI key `rewardwallet-ui-wallet-sort` (original/name/issuer), not the wallet schema. It does not reorder the stored card list. This preference is device-local and is not part of the schema 3 backup until backup/preferences work in M5. Full-wallet backup/restore remains unchanged.
- Individual warnings are derived from existing rule fields and redemption settings. There is no new unsupported-reward metadata yet; additional classifications are scheduled for M3/M4. No consolidated warning banner, individual card transfer, special cap controls, duplicate detection, or template management system.
- The existing Add/Edit form is retained. No draft saving or direct individual rule editing yet (M3). Saving or canceling edits from a profile returns to that profile. App version now appears in Settings > About rather than the header.
- The only changed runtime files are index.html, styles.css, app.js, sw.js. This document is the fifth patch file. Service-worker cache version advanced to dev.m2 without changing PWA identity or its activation policy.

## Tests executed in development environment

| Test | Result |
|---|---|
| Existing reward engine tests (M1 baseline and M2) | 16/16 pass on each |
| Existing storage tests (M1 baseline and M2) | 16/16 pass on each |
| JavaScript syntax check | Pass |
| Simulated browser scenarios | 16/16 pass |
| Actual browser navigation / service-worker cache | Blocked by environment (ERR_BLOCKED_BY_ADMINISTRATOR); not verified |
| User local acceptance and iPhone acceptance | Pending |

Simulated browser checks used headless Chromium with an injected HTML document, actual app JavaScript and CSS, synthetic wallet fixtures and an in-memory LocalStorage shim. The 16 scenarios were: empty startup; populated fresh startup and six categories; full category list/results/ties; details and tab state; native/cash/unknown valuation; merchant suggestions/correction/custom saving; conditional recalculation/reset; accordion/warnings; sorting and stored order; profile edit/dirty cancel/save; remove cancel/confirm; responsive checks at 320/350/390/430/768/1280px; simulated restart; invalid backup rejection; valid schema 3 backup restoration; narrow editor and fixed navigation. These are not substitutes for real persistent storage, service-worker or iPhone checks.

## Local acceptance checklist

Use a separate test browser profile and the existing PowerShell smoke server. If a test wallet exists, export it first. The optional fictional test backup in the distribution bundle replaces the local test wallet when imported; never import it into production. It is not part of the GitHub patch. Verify the current version in Settings > About. A service worker may serve M1 until all old local app tabs are closed.

| ID | Action | Expected |
|---|---|---|
| M2-AT-01 | Start in a fresh test profile, then import the optional test backup | Empty wallet has onboarding actions; populated startup shows no result and six quick categories |
| M2-AT-02 | Tap More categories, then Fewer | All 14 existing categories accessible; six initially visible |
| M2-AT-03 | Search Taco, select Taco Bell; Change category; search an unknown merchant and choose a category | Merchant suggestions work; corrected category reflects selection; unknown merchant can be saved |
| M2-AT-04 | New lookup > Dining, then Groceries | Dining: Alpha and Beta tied at 3%; groceries: Beta 2% highest, Alpha cap unknown; Gamma unranked |
| M2-AT-05 | New lookup > Travel, expand Purchase details, enter Test Portal, then clear portal and enter Test Pay | Alpha 5% with Test Portal; 4% with Test Pay after clearing portal; no unconfirmed bonus before entry |
| M2-AT-06 | Expand Reward breakdown; switch among all three modes | Native units and calculation explanation; Gamma unranked for monetary modes; no native winner |
| M2-AT-07 | Switch Wallet and back to Lookup; New lookup | Current lookup retained on tab change; New lookup clears merchant/category/context |
| M2-AT-08 | Open Wallet, expand Alpha, then Beta | All cards initially collapsed, one expanded at a time, base rates and rule counts visible |
| M2-AT-09 | Sort by name, issuer and wallet order; reload | Sort persists, stored card data not altered; individual manual/valuation notices only |
| M2-AT-10 | Open Alpha profile, inspect rule details, redemption, notes; edit name, save; cancel another edit | Accurate information; editor still works; profile return and discard protection |
| M2-AT-11 | Remove a disposable test card; cancel first, then confirm | Cancellation preserves card; confirmation removes it |
| M2-AT-12 | Export test wallet, restart, import backup; attempt invalid JSON import | Real storage persistence; valid restore succeeds; invalid import leaves cards unchanged |
| M2-AT-13 | Narrow window; check Lookup, Wallet, profile, Compare, editor date fields, bottom nav | No unintended horizontal overflow; navigation fixed; editor task controls work |
| M2-AT-14 | Wait for Offline cache ready, stop local server, reload; test Lookup and Wallet | Cached app and saved wallet remain usable offline |

After acceptance, upload only the five patch files to the existing feature branch. Do not merge or publish a release until M6. Suggested commit: `feat: redesign quick lookup and wallet`.
