# RewardWallet v0.4.0 — M3 Card Management

**Development version:** `0.4.0-dev.m3`  
**Branch:** `feature/v0.4.0`  
**Baseline:** accepted `RewardWallet-M2-Local-Test.zip` (17 repository files). The GitHub commit has not been independently retrieved; verify the downloaded feature branch against the supplied SHA-256 script before applying the patch.  
**Status:** implemented; local acceptance pending. Production remains on v0.3.2.

## Issue implementation

| Issue | Implementation |
|---|---|
| M3-01 | Add Card entry, manual setup, disabled M4 template entry, resume/discard drafts |
| M3-02 | Four steps, required name/type/base (0 valid), optional identity/reference fields, final review/activation |
| M3-03 | Dedicated rule screen, type/target/rate, explicit replace/add, collapsed advanced conditions, reference-only unsupported rules |
| M3-04 | Cash/points/miles, multiple redemption methods, preferred and cash methods, effective base-value preview |
| M3-05 | Profile-level identity, base/type, redemption, benefits/source and individual rule editing |
| M3-06 | Persistent new-card drafts, step and pending-rule resumption, save & exit, confirmed discard |
| M3-07 | Immutable edit buffers, existing verified-write/recovery path, atomic draft activation, stale-edit rejection |
| M3-08 | Existing regression tests, new card-management tests and simulated Chromium checks; local acceptance pending |

## Storage and compatibility

The primary key remains `rewardwallet-v3`; the schema number remains 3. Recovery, quarantine and diagnostic keys and PWA identity are unchanged. No destructive migration or automatic write to the primary wallet is necessary at startup. Existing active card records without the optional additions normalize as before. The new fields are:

- Top-level `drafts` (optional, omitted when empty): array of `{id,step,card,pendingRule}`. The card has a stable future active ID; `step` is 1–4. The card and optional pending rule allow incomplete field values, and drafts are not passed to reward evaluation. Draft IDs cannot overlap active card IDs. The pending rule is only allowed during step 3.
- Active card optional `benefits` string and `annualFee` number in USD (reference only; does not affect recommendations).
- Optional rule `unsupportedReason` string. A nonempty reason forces `enabled:false`; matching contexts may show a reference-only notice, never an eligible bonus. This preserves the disabled state when an older compatible reader ignores new metadata. Unsupported rules must be recorded deliberately by the user; the app cannot infer arbitrary issuer terms.

The existing wallet storage manager validates the entire record and uses verified recovery and primary writes. Draft autosave writes on input/selection changes and wizard transitions; Save & exit retries the draft save. A rule in progress is also persisted. Active-card creation and removal of its draft use one candidate wallet write; only a successful verified save updates active state. Edits of existing active cards are isolated in memory until Save; they are not restart-resumable drafts. Cancel leaves the original untouched. If a save fails, the previous verified in-memory wallet stays active, an error is shown, and the current edit can be retried. A concurrent change detected by the existing raw-value comparison blocks a stale save; reopen to get the latest wallet. The local recovery copy remains the previous verified revision (not a historical archive or independent backup).

M3 exports include active cards, draft records, card metadata, reward mode and custom merchants. M3 restores replace these as a single wallet after confirmation; invalid imports are rejected before save. Wallet sort is still a separate local preference from M2 and is not in exports. The finalized full backup format, preview and legacy-compatible export remain M5. Older versions may load the active card fields but discard new metadata and drafts on any save/export. Before downgrade, export and retain an M3 backup privately, and use a pre-M3 backup for the older application if needed. Never upload backups to GitHub. Rollback of code does not automatically restore wallet data.

## Design decisions and limitations

- Manual setup defaults to Cash back; base rate must be explicitly entered, including 0. Templates remain disabled until M4.
- To avoid reinterpreting points/miles as percentages or another currency, changing reward type when rules/redemption methods exist explicitly asks whether to clear them. Cancel preserves them. The user must re-enter rules and valuations for the new currency before relying on recommendations.
- Unsupported rule references use the existing target/rate fields, plus a reason. Enter 0 when the rate is unknown. They are disabled regardless of the enabled checkbox until the reason is removed and the rule is enabled explicitly. No automatic unsupported-rule detection, tracking, rotating categories or cap reset. Potential same-target conflicting totals are flagged on a card; actual conflicts are still resolved by the existing engine at evaluation time.
- Existing engine fallback selects the first configured method if a preferred selection is absent; the first cash method is the fallback for cash comparison. No new assumed values.
- Existing card edits are explicit section saves, not persistent drafts. New-card drafts persist across restarts. The current editing buffer is not exported if a save failed; backups only include last verified state.
- The existing PowerShell smoke-test server can be reused because no new runtime assets were introduced. The new Node test file is not a served asset.

## Test evidence

Pre-change M2 baseline: 16 engine tests and 16 storage tests passed.

Post-change M3: `node test-engine.cjs` 16/16, `node test-storage.cjs` 16/16, `node test-card-management.cjs` 21/21. Tests cover older wallet data, incomplete/invalid drafts, multiple drafts, activation exactly once, final review guard, failed and silent writes, recovery write failure, stale edit/session protection, unsupported rules, optional metadata, legacy import and valuation calculations.

Simulated Chromium checks: 11/11. Actual HTML/CSS/JS injected into Chromium, with a simulated LocalStorage implementation. Checked empty launch, required name, zero base and draft exclusion, pending rule save/exit, simulated restart and activation, cancel, failed edit/retry, unsupported rule exclusion, multiple redemption methods, M2 lookup ties and six rule-editor widths (320, 375, 390, 430, 768, 1280 CSS px). No page errors reported in these scenarios. Normal HTTP navigation was blocked (`ERR_BLOCKED_BY_ADMINISTRATOR`), so live service worker, browser storage, import/export file interactions and device-specific iPhone checks are not certified by these tests. Actual desktop local acceptance is still required; installed iPhone acceptance remains in M6.

## Local acceptance

Use a separate browser profile with fictional test data only. Verify all 17 baseline file hashes before updating. Extract the full M3 local package separately, copy the existing smoke-test script, start it and confirm Settings → About displays `0.4.0-dev.m3`. If stale M2 shell appears, close all local clients, allow the service worker update, and reopen. To test an actual M2-to-M3 upgrade locally, first run M2 at the same loopback origin in the test profile, import the fictional M2 wallet, export a copy, stop M2, then run M3 at the same origin and close/reopen all tabs. Do not clear browser storage during the upgrade test. Do not import fictional data into the production wallet.

1. Add Card entry and manual wizard; template unavailable until M4.
2. Required validation and minimal cash back card including base 0; Back retains fields; final review required.
3. Points/miles and multiple valuations; check estimated/cash/native modes; unknown values unranked.
4. Multiple rules, replacement versus stacking; confirm advanced options and invalid caps/dates/rates.
5. Unsupported reference rule preserves base rewards and cannot become a guaranteed bonus.
6. Save & exit, reload and resume same step and unfinished rule; multiple drafts excluded from active wallet/Lookup/Compare.
7. Complete a draft once; confirm only that draft disappears. Discard another with confirmation.
8. Direct section editing, rule edit/removal, canceled edits and currency change confirmation.
9. Existing M2 wallet upgrades without losing data; valid restore, invalid import, draft/metadata backup round trip.
10. Repeat M1/M2 navigation, ties, merchant search, sorting, wallet/profile, responsive editor and offline reload.

Commit only after successful baseline verification and acceptance. Suggested message: `feat: implement guided card management and persistent drafts`. Do not merge to main until M6.
