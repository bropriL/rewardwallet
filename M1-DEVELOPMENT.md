# RewardWallet v0.4.0 — M1 development foundation

Development identifier: `0.4.0-dev.m1`. Not a production release. Target branch: `feature/v0.4.0`.

## Baseline and scope

Reconstructed from the original `RewardWallet-v0.3.1-PUBLIC.zip` plus the seven-file `RewardWallet-v0.3.2-HOTFIX.zip`. Published v0.3.2 release points to `25747bd` (https://github.com/bropriL/rewardwallet/releases/tag/v0.3.2). The exact feature branch could not be retrieved. Run the separately supplied baseline SHA-256 checker against a fresh, unmodified feature-branch download before applying the patch. If any file differs, do not overwrite it; reconcile first. Do not commit personal wallet backups, the checker, or test data.

M1 changes `index.html`, `styles.css`, `app.js`, `sw.js` and this document. The rewards engine, storage manager, public empty seed, merchant data, manifest, icons and existing tests are byte-identical to the reconstructed v0.3.2 baseline. No new dependencies or fees. The existing screens and editor remain functional; fresh lookup, cascading Wallet, wizard, drafts, templates, comparison enhancements and Settings redesign are later milestones. Dark appearance is now fixed per approved visual design; the prior automatic light-mode override is removed. The existing editor uses Back/Cancel and Save with main navigation hidden. Unsaved edit confirmation remains; autosaved drafts are not implemented yet.

## Source audit

| File | Responsibility | Planned work |
|---|---|---|
| index.html | Main page, five sections (four tabs and editor), forms, PWA links | M1 nav icons/editor back; M2/M3/M5 screen changes |
| styles.css | Shared layout and controls | M1 central tokens and responsive controls; later screen-specific styling |
| app.js | UI rendering, navigation, card editing, import/export, diagnostics, worker registration | M1 nav state; M2/M3/M5 interaction changes |
| rewards.js | Normalization, validation, cleanCard/cleanState, legacy conversion, evaluation/ranking | Targeted additions only where necessary; M3/M4 |
| storage.js | Schema validation, LocalStorage read/write/recovery, stale tab detection, diagnostics | M3/M5 versioned data and backup validation |
| seed.js | Empty public wallet and merchant directory | Keep personal wallet out; M4 public templates |
| sw.js | Scope-specific shell cache, controlled activation | M1 dev cache identifier; later include new assets as needed |
| manifest.webmanifest, icons | Installed PWA identity | Unchanged |
| test-engine.cjs, test-storage.cjs | Existing automated regression suites | Retain and extend during later milestones |

## Data contract (M1 audit, M3/M5 proposed implementation)

Current schema 3: `{schema:3,cards,merchants,mode}`. Card fields: id, name, issuer, network, program, unit, base, methods, preferred, cashMethod, rules, notes, source, reviewed. Method fields: id, name, type, value. Rule fields: id, kind, target, rate, apply, priority, category, channel, activation, start, end, cap, remaining, capPeriod, exclude, note, enabled. Merchant fields: name, category, brand. Mode: cash, estimated, native. Current `cleanState` and `cleanCard` explicitly project known fields; unrecognized fields are discarded. Do NOT just append new fields to the current schema and assume they persist.

Storage keys: `rewardwallet-v3` (primary), `rewardwallet-v3-recovery`, `rewardwallet-v3-meta`, `rewardwallet-v3-unreadable`. Current manager validates and verifies writes, preserves prior valid data, checks stale writes and blocks ordinary saves during recovery. Keep these safeguards and the primary key. M1 does not migrate or change any wallet data.

Proposed later versioned schema 4 (independent of app version), subject to implementation and tests:
- Keep active cards and merchants as validated records; preserve all schema 3 fields and IDs. Add optional template identity and verification month/year, structured benefits/source references and rule support metadata only when required. Unsupported rules must never be treated as confirmed eligible. Default missing metadata to no additional claims; do not guess account eligibility.
- Add `drafts` as separate records (ID, target card ID or null, step, form payload, update timestamp); allow incomplete input in draft payload only, validate finalized cards strictly. Drafts excluded from ranking, and existing active cards not replaced until confirmed save.
- Add `preferences` for wallet sort, comparison card selection and filter/highlight options. Existing mode preserved. Stale selected IDs ignored or reconciled; new cards included by default.
- Legacy import: validate original schema 3 (or supported Lite array), migrate in memory with safe defaults, validate full destination before any write. Keep original raw data as a recovery reference; no write on invalid import or on a read-only inspection. Test save failure, recovery failure, stale writes, malformed backups, old data and reload. Preserve recoverable original records; use a separately verified pre-upgrade external backup for rollback.
- Complete export: all active cards, rules, methods, merchants, preferences, drafts and supported metadata. Import is whole-wallet replacement only after preview and confirmation; never merge or import individual cards in v0.4.0.
- Legacy export: construct explicit schema 3 projection, report omitted metadata/preferences/drafts and any rules that cannot safely be represented. Omit or disable unrepresentable rewards rather than widening eligibility. Verify by decoding with original schema 3 engine and storage manager. Never overwrite current state during export. New schema is not promised to be directly readable by old app; rollback code and wallet data are separate operations.
- Unknown future schema: reject without writes unless a tested migration exists. Avoid silent field loss.

## Known engine limitations for M4

Current rule has one primary kind/target, optional category/channel/activation/dates/cap/exclusions. It cannot represent every conjunction (e.g. specific merchant AND payment method) without extension. Payment/merchant-specific rules with absent context are currently skipped, not surfaced as potential rates. Review for Apple Card and other conditional rewards before implementing templates. Do not invent eligibility or claim unsupported rules are accurate. Current cap amounts are manual, no automatic reset or transaction tracking. These are later work, not M1 changes.

## Rollback

Do not merge the feature branch until release candidate testing is complete. For a development rollback, revert the relevant development commit on the feature branch (or restore files from the known prior checkpoint); do not change production. For a later production rollback, revert the merged feature PR via a new PR into main, allow Pages to redeploy, and reopen the app after service worker activation. Back up the wallet externally before an upgrade; restoring old code does not restore old data. If a future schema is incompatible with v0.3.2, use a compatible backup or a tested legacy export before rollback, rather than clearing browser storage. M1 changes no schema or data.

## Tests performed

Baseline and M1: `node test-engine.cjs` 16/16 each; `node test-storage.cjs` 16/16 each. `node --check app.js` passed. In Chromium using an inline fixture with mock local storage (no service worker), eight checks passed: empty startup, fixed dark appearance, date/editor layout at 320/360/390/430/768/1280 CSS px, unsaved edit confirmation, save/return to Wallet, Lookup state preserved across tabs, four tabs and active indicators/no document overflow at six widths, no uncaught JS exceptions. All test cards were synthetic. Hosted browser navigation was blocked by environment policy, so actual offline service worker activation/reload and real iPhone rendering are NOT verified. No claim of production deployment.

## M1 manual acceptance (test locally, not on production)

1. Use a fresh feature-branch download and baseline checker before applying the five-file patch. Keep Pages on main. Use the existing `RewardWallet-SmokeTest.ps1` from the extracted app directory in a test-only browser profile. If the old local test origin already has cached v0.3.2, use a fresh profile or close old test windows and allow update; do not clear production wallet storage.
2. Launch at http://127.0.0.1:8765/; header shows `0.4.0-dev.m1`. Switch all four tabs. Active tab has mint icon and label; bottom nav remains visible while scrolling.
3. Create a fictional card, base 2%, dining 3%; ensure editor main nav is hidden, Back/Cancel warns on unfinished edits, and Save returns to Wallet. Check date fields in optional conditions on a narrow viewport. Lookup/Compare still show expected results. Return from another tab and check selection is preserved.
4. Refresh/reopen and confirm test card persists. Wait for offline cache, switch network off in test browser, reload and navigate tabs. Reconnect afterwards. Test actual iPhone safe-area/keyboard at release acceptance; desktop emulation isn't iOS WebKit.
5. If tests pass, commit only the five patch files to `feature/v0.4.0` with `refactor: establish shared navigation and styles` and record evidence on M1 issues. Do not merge or tag as v0.4.0. Issue #2/#4 exact baseline verification and local navigation/offline acceptance remain pending until confirmed. M1 data model is defined here; actual schema migration and complete/legacy export implementation are later milestones.
