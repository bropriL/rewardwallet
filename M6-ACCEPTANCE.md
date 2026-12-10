# M6 — desktop and production acceptance / rollback

Target: v0.4.0. Do not merge until pre-deployment tests and the production backup have passed. Do not publish the release or delete the feature branch until production desktop and installed iPhone acceptance pass.

## Phase A — local desktop (Issues #44–47)

1. Download the committed feature/v0.4.0 branch, extract it and run `RewardWallet-M6-VerifyBaseline.ps1` from its root (PowerShell `Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass`). Expect 25/25 matches before applying the patch. The verifier checks expected files, not extra repository files; audit those separately.
2. Use a disposable browser profile for migration and backup tests. Export any existing test wallet first. Extract the supplied **original v0.3.2 test app** to a separate folder; copy the supplied `RewardWallet-SmokeTest.ps1` into it. Launch from that folder on `http://127.0.0.1:8765/`. Verify v0.3.2, create two fictional cards (cash and points), at least one additional rule, a redemption method and a saved custom merchant. Export and retain the raw older backup. Record the card count and representative reward results. Do not use private production data.
3. Stop the local server. Extract the release candidate into a separate folder; copy the same smoke script and run it from the candidate folder at the SAME URL and in the SAME disposable profile. Check for updates from the old app, then close all local tabs and reopen online after the new worker installs. Verify v0.4.0 in Settings → About & updates, not just the old cache. Do not clear browser data to force the change. Compare the original wallet and sample rates. Verify the original older backup imports through preview in the candidate (export first). Use the supplied fictional fixtures for the broader tests below.

| ID | Desktop test | Expected |
|---|---|---|
| D01 | Baseline and direct v0.3.2 → v0.4.0 update | 25 hashes match; original cards, rules, methods, merchants and mode preserved without clearing storage. |
| D02 | Navigation and responsive views | Four tabs; narrow widths, long names, sticky chart headers, Entertainment/Transportation labels and fixed navigation work. |
| D03 | Lookup eligibility | Apple Card/Nike: 1% unspecified, 2% Apple Pay, 3% with qualifying confirmation; potential visible separately. Target selling Nike does not receive Nike merchant bonus. Exxon/Mobil aliases work. |
| D04 | Wallet and template onboarding | Search 20-template catalog; review, save a fictional template; manual draft, save/exit/resume; canceled active edit does not change card; compact rule markers. |
| D05 | Compare | Card/category filters, refresh persistence, all modes, ties, unknown valuation, potential rates, cell explanations and highlighting toggle. |
| D06 | Settings | Five collapsed sections on fresh launch; sort/mode changes, saved merchant edit/remove, About & updates and readable help. |
| D07 | Backup formats and migration | Export full and legacy; short filenames and readable JSON. Preview and restore complete fictional fixture; verify cards, draft, merchant, preferences. Legacy fixture imports. Cancel and future-invalid fixture do not replace data. |
| D08 | Diagnostics and updates | Save status, recovery, timestamp, update check online/offline; preserve saved data. |
| D09 | Live offline and reopening | Wait for cache ready, stop server and set browser offline. Close/reopen same URL; navigate, calculate, save a fictional draft. Return online and verify persistence. |
| D10 | Public clean profile | New isolated profile starts empty, templates available, no private wallet loaded. |

Report failed IDs and observations. A failure blocks deployment until resolved or explicitly assessed and accepted as nonblocking. Do not perform destructive tests on the production wallet.

## Phase B — prepare PR and back up production (#48–49)

Only after Phase A passes: upload the candidate's **GitHub patch only** to the feature branch; review the complete PR diff from feature/v0.4.0 into main. Confirm that all changed files are expected, no private JSON or test bundles are committed, Pages still deploys main/root, and v0.3.2 remains available as a rollback reference. Verify the feature branch's candidate bytes against the supplied package. Keep PR unmerged.

On the existing installed iPhone PWA (not merely Safari), verify v0.3.2 and export the wallet. Save to private Files storage, verify that the downloaded JSON opens and contains the expected number of cards. Preserve a second private copy where practical. Repeat for any separate production Safari/desktop wallets. Record only non-sensitive counts/results; never paste private backups into GitHub. Keep these pre-release backups unchanged.

## Phase C — deployment (Issue #50)

After explicit approval and verified production backups: merge the reviewed PR into main, check Pages deployment and the exact main commit, then open production desktop and verify v0.4.0 and basic navigation. Do not change the origin, manifest or storage key. Keep feature branch and v0.3.2 tag. Do not publish/tag yet.

## Phase D — installed iPhone acceptance (Issue #51)

Use existing home-screen PWA; do not uninstall or clear website data. Finish edits, check for update, close all old app windows, reopen online. If old version remains, check the Pages deployment and wait for old clients to close; do not erase storage.

| ID | iPhone test | Expected |
|---|---|---|
| I01 | Update identity/version | Same installed application, v0.4.0. |
| I02 | Wallet preservation | Existing cards, rates, rules, redemption methods and custom merchants unchanged; compare against private pre-release backup. |
| I03 | Lookup | Search merchant and category; change purchase details, verify conditional rates and correct merchant/brand separation. |
| I04 | Wallet | Expand, inspect rule warnings; create temporary draft and resume after reopening. Do not overwrite real cards for testing. |
| I05 | Compare | Sticky labels, horizontal scroll, filters, modes, cell explanations; no page overflow or safe-area obstruction. |
| I06 | Settings | Five sections, preferences, storage status and updates. |
| I07 | Backup | Download full backup to Files and verify contents; preview it and cancel. Perform replacement only if needed and with verified independent backup. |
| I08 | Offline | Cache ready; airplane mode with Wi-Fi off; close/reopen PWA; lookup and Compare work, draft persists. |
| I09 | Online return | Restore connectivity, confirm saved data and remove only fictional temporary entries. |

If a critical/high-severity problem occurs, halt release publication; preserve backups and diagnose. When all pass, tag the accepted main commit v0.4.0, publish notes, close Issues #52–53 and delete the feature branch only after confirming no unmerged work remains. Close milestone last.

## Rollback safety

A code rollback is NOT a data rollback. The old rewards engine cannot interpret all new rules. Do not rely on the old app's reward recommendations until safe data has been restored. If the current v0.4.0 wallet is accessible, export a verified complete backup and a separate legacy-compatible export before reverting, retain the original v0.3.2 backup as well. If unavailable, preserve existing browser data and use the verified pre-release backup; do not erase or reinstall as a first step.

Use a reviewed revert of the production merge/change on main (or a corrective commit restoring the exact stable source) rather than force-pushing history. Verify the rollback cache version differs from the currently deployed cache, check Pages and close all old clients before reopening. Use the original pre-release v0.3.2 wallet backup or the explicitly reduced legacy export in the old app; never import the complete v0.4.0 envelope into the old app. Verify card counts and calculations before use. New v0.4.0-only changes are preserved in the full backup for restoration after a corrected upgrade, not automatically merged. If a save/restore fails, stop and preserve the backups and browser state for diagnosis. Keep release publication on hold until the corrected candidate passes.
