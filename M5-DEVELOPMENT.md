# M5 — Compare & Settings

Development version: `0.4.0-dev.m5`. Accepted input: `0.4.0-dev.m4.2` (22 files). Work branch: `feature/v0.4.0`. Production remains untouched. No new runtime dependencies, network services, served files, or PWA identity changes.

## Issue mapping

| Issue | Implementation |
|---|---|
| #35 | Scrollable comparison table with sticky purchase column and card headers; long names wrap. |
| #36 | Card and category selection; select all/clear; persisted exclusions. New cards selected automatically; deleted identifiers pruned; drafts excluded. |
| #37 | Cell explanation dialog uses the exact same evaluated result, applied rules, valuation, warnings and potential scenario as its table cell. |
| #38 | Global display mode shared with Lookup, ties highlighted, optional highlighting; current and potential rates kept separate; unknown valuations unranked. |
| #39 | Six collapsible Settings sections; preferences and merchant editing/removal; accepted M4 usage help retained under About. |
| #40 | Versioned complete export and explicit conservative legacy export. |
| #41 | Validated import preview, counts, source metadata, explicit full replacement, and verified save with recovery. |
| #42 | Concise storage/recovery health, expandable diagnostics, update check timestamps and states; service worker still waits for old clients to close. |
| #43 | Baseline and regression results below; local acceptance pending. |

## Preference and wallet compatibility

The primary LocalStorage key `rewardwallet-v3` and schema 3 are unchanged. An optional `preferences` object contains `walletSort` (`original`, `name`, `issuer`), `highlight` (boolean), `excludedCards` (active card IDs) and `excludedCategories` (category IDs). The existing top-level `mode` continues to hold the global reward display mode. Exclusions make new cards visible by default and are cleaned when a card is removed. Existing M2–M4 standalone wallet sort is read as a fallback and included in the next verified wallet save or complete export. No startup rewrite is required. Old raw backups lacking preferences use defaults when restored. Last update check time belongs to device-local diagnostics, not wallet preferences. The old standalone key is no longer written.

Compare evaluates category-only rows and existing portal rows using the same engine as Lookup; merchant/brand specifics remain in Lookup. Filtering a category also filters its portal rows. Conditional scenarios are shown as yellow Up to amounts and never change confirmed-winner highlighting. Native mode does not declare winners. Comparisons use the M4 bounded potential search, not an exhaustive enumeration of complex custom rules.

## Backup format

Complete export is an envelope separate from the app version:

```json
{"format":"RewardWallet","backupVersion":1,"appVersion":"0.4.0-dev.m5","exportedAt":"ISO timestamp","wallet":{"schema":3,"cards":[],"merchants":[],"mode":"estimated","preferences":{"walletSort":"original","highlight":true,"excludedCards":[],"excludedCategories":[]}}}
```

The wallet also includes drafts when present, card metadata, redemption configurations and all advanced rule fields supported by schema 3. Runtime selection, search text, transient edits, last update check, and device-local recovery/diagnostic data are not user preferences and are not included. JSON is private, not encrypted. The preview validates the entire file before any write, identifies source/version/date (when available), and counts cards, drafts, merchants and preference fields. Restore is all-or-nothing. The storage manager preserves the previous verified primary as recovery, rejects stale writes, verifies read-back, and retains existing corruption quarantine. Valid old raw schema-3 backups and legacy Lite arrays are accepted. Unknown envelope versions and invalid required data are rejected. Import size limit: 10 MB to avoid attempting to parse an unexpectedly large file on mobile.

Do not restore complete M5 backups into v0.3.1/v0.3.2. Their engine ignores advanced eligibility fields. The separate legacy export produces a raw schema-3 wallet. If an active card has an enabled M4-only qualifier, required payment, shared cap, exclusive group or ExxonMobil alias rule, all bonus rules on that card are omitted; the base is conservatively reduced to the minimum of its existing base and enabled replacement rates. This is intentionally conservative because stripping only individual rules could expose other bonuses or lose a lower replacement rule. The export warning names affected cards. Other compatible enabled rules and native valuations are kept. Reference-only/disabled rules, drafts, new preferences and template structural metadata are omitted; benefits, extra sources and annual fee reference are copied into notes. A legacy export is not an exact downgrade of all rewards and may understate rewards; older engines cannot represent every newer conflict or restriction. Keep the complete backup and the original pre-M4 backup for rollback. Do not use an M4/M5 primary directly in an old app without restoring the correct old backup.

## Update behavior

The service worker cache changes to M5; the existing install/activate strategy does not call skipWaiting or force reload. It activates when prior clients close, preventing a mixed release. The Check for app update button distinguishes offline, checking, downloading, waiting, no newer version detected and failed check. It records a device-local last-check timestamp. Explicit instructions require saving/exiting drafts and finishing edits before closing tabs. A beforeunload warning is requested for unsaved writes or active-card edit sessions (browsers, especially iOS, may suppress it); no automatic reload is introduced. Drafts retain their verified autosave behavior. No new served files were added, so the existing PowerShell smoke server remains sufficient.

## Development test record

- Accepted M4.2 archive extracted and baseline tests run: 16 engine, 16 storage, 21 card management, 55 template, all passed (108).
- Post-change tests: all 108 existing tests passed unchanged. `test-compare-settings.cjs`: 28 new tests passed (136 total automated tests).
- The legacy engine fixture is an exact copy of `rewards.js` from v0.3.1-PUBLIC, unchanged by the v0.3.2 hotfix. SHA-256: `af745812383b8ee51473c390713156629fed8d2a49b2a2c237f3a9623d0a178d`. The fixture is test-only, not loaded by the app or cached. The real v0.3.2 storage decoder was separately exercised against the 20-card legacy export; it accepted all 20. The automated legacy test compares all 20 templates over sampled contexts, not every possible user configuration.
- 12 simulated Chromium scenarios passed: six Settings sections and old-sort fallback; actual sticky-axis geometry; card/category selection; modes, ties, explanations and filtering; Lookup independence; import preview/cancel/restore; merchant edits/removal; complete and legacy export blobs; invalid and failed restore; mock offline/up-to-date/waiting/failed update statuses; saved preferences loaded into a fresh simulated page; template access and no page overflow at 320, 375, 390, 430, 768 and 1280 px.
- Normal HTTP navigation failed with `ERR_BLOCKED_BY_ADMINISTRATOR` in this environment. Chromium used actual inlined app HTML, CSS and JS with synthetic LocalStorage, service-worker registration and download capture. Real browser persistence, actual downloads, real service-worker activation/updates and offline reopen remain local acceptance checks; physical iPhone testing remains M6. Prior complete milestone browser suites were not rerun in full.
- No GitHub write or direct inspection of the latest branch commit was performed; the supplied 22-file SHA-256 verifier checks the accepted baseline before patching.

## Acceptance correction — Revision 1 (`0.4.0-dev.m5.1`)

The initial M5 acceptance reported a narrow-screen comparison label wrapping defect (M5-AT-02), requested searchable backup filenames, and requested combining About and Application Updates. These changes supersede the six-section Settings design above and amend Issues #35, #39, #40 and #42. The remaining scope and data protections are unchanged.

- Fixed purchase column width at 140 CSS pixels, with normal word wrapping and horizontal scrolling within the matrix. Standard category names Entertainment and Transportation fit on one line at the tested default font size. Multiword labels may wrap at spaces; unusually long custom portal names may wrap as necessary.
- Complete exports are named `RewardWallet-Backup-Complete-v0.4.0-dev.m5.1-format1-YYYY-MM-DD_HH-mm-ssZ.json` (actual source application version and backup format). Legacy exports are named `RewardWallet-Backup-Legacy-v0.3.1-v0.3.2-YYYY-MM-DD_HH-mm-ssZ.json` (target compatibility). UTC timestamps use filename-safe separators. Same-second downloads can be disambiguated by the browser. Existing filenames remain importable. Neither backup format nor legacy conversion rules changed.
- Settings now contains five initially collapsed primary sections: General preferences, Merchant management, Backup & restore, Storage & data health, and About & updates. The merged section retains version, update check, last-check timestamp, offline availability and M4 guidance, with all existing control IDs retained.
- Service-worker cache and complete backup source version advanced to `0.4.0-dev.m5.1`; manifest identity and storage key/schema are unchanged.
- Reran all 108 prior milestone regression tests and all 28 original M5 tests, plus three new filename tests: 139/139 passed. Node syntax checks passed for app and worker. Targeted inlined Chromium validation confirmed both labels use one line at 320, 375, 390, 430, 768 and 1280 CSS pixels with sticky axes and no document overflow. Five collapsed sections, merged About/update controls, usage guidance, and actual export action filenames were verified using simulated LocalStorage and captured download clicks; no JavaScript exceptions. Real download persistence, service-worker update/offline behavior and physical iPhone testing were not verified in this revision. Original M5 simulated browser suite not rerun in full. Local retest required before patch upload.

## Acceptance refinement — Revision 2 (`0.4.0-dev.m5.2`)

User reported all Revision 1 corrective and outstanding original tests passed; requested shorter backup names. Only the filename generator and its regression expectations change functionally. Full exports use `RewardWallet-Full-v0.4-YYYYMMDD-HHmmssZ.json`; legacy exports use `RewardWallet-Legacy-v0.3-YYYYMMDD-HHmmssZ.json` (supported targets v0.3.1 and v0.3.2, not a claim of compatibility with all older formats). Full application version, independent backup format version and timestamp remain in complete JSON metadata. Existing filenames remain importable; same-second downloads may receive a browser suffix. Backup content and legacy conversion logic are unchanged apart from the updated complete-export source application version. App and service worker versions advance together to avoid serving a stale filename generator.

All 139 automated tests passed (16 engine, 16 storage, 21 card management, 55 templates, 31 Compare/Settings); syntax checks passed for app, storage and worker. No new browser or physical iPhone tests were run in this filename-only revision. Local check: verify displayed version and download both backup types; preview and cancel or restore in the test wallet. This revision supersedes M5 Revision 1 patch; upload only the final nine-file patch to the unchanged M4.2 feature branch after the filename check.
