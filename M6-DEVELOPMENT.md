# M6 — final candidate development record

Candidate application version: 0.4.0. Source: accepted M5 Revision 2, 0.4.0-dev.m5.2 (25-file local-test archive). Its nine-file patch was byte-identical to corresponding baseline files. No independent verification of the live GitHub branch; use the supplied 25-hash verifier on the committed branch. No deployment, tag or issue closure performed.

## Candidate changes

- index.html: final version and release label in About & updates.
- storage.js: final app version in full backup metadata; backup format 1, schema 3 and storage keys unchanged.
- sw.js: new cache version 0.4.0; same scope, shell and waiting strategy.
- test-compare-settings.cjs: updated expected full backup metadata version.
- README.md: updated installation, use, reward logic, migration, privacy and testing instructions.
- test-release.cjs: additional compatibility and simulated service-worker test suite, using original v0.3.2 files as an explicit argument.
- RELEASE-NOTES-v0.4.0.md, M6-ACCEPTANCE.md and this record: release documentation, outstanding gates and rollback.

No changes to reward engine, template catalog, app UI logic, stylesheet, manifest, icons or accepted five-section Settings layout. Short M5 backup filenames preserved. Existing milestone records retained. No new runtime dependencies.

## Executed tests

| Suite | Result |
|---|---:|
| test-engine.cjs | 16/16 |
| test-storage.cjs | 16/16 |
| test-card-management.cjs | 21/21 |
| test-templates.cjs | 55/55 |
| test-compare-settings.cjs | 31/31 |
| test-release.cjs | 12/12 |
| Simulated Chromium UI | 9/9 |

The first five suites also passed on the untouched baseline. All JS/CJS files passed Node syntax checks. 151 automated tests (including 4 simulated service-worker cases), plus 9 simulated browser scenarios, passed on candidate. Tests cover all 20 templates, each recorded rule in isolation and selected interactions, not every possible real-world account or purchase. Template research date remains Dec 9, 2026; no new issuer research in M6.

Original v0.3.2 test source was assembled from v0.3.1 public archive plus v0.3.2 hotfix. Actual original storage and reward modules were used with fictional data, not a live production wallet. Direct old storage writes load without changing primary bytes; first verified new edit preserves prior recovery bytes; old/new sample rates match across categories and modes. All 20 legacy template exports parse in old decoder. A legacy restore succeeds in old storage. Unsupported future format rejected. Service-worker tests use actual scripts in a mocked VM: precache, activation scope, request filtering and failed install preserve old cache. These are not live browser lifecycle tests.

Chromium tested the actual inlined app with simulated LocalStorage, captured downloads and mocked service-worker responses. Nine scenarios: public empty launch; existing fixture wallet/draft load; Nike potential/confirmed; Compare filters/modes/explanations; six widths 320/375/390/430/768/1280 and sticky column; five Settings/version/update check; complete/legacy download names and content; import cancel/invalid/restore; manual draft/template search. No page errors in the final run. HTTP navigation at localhost was blocked by administrator policy, so live persistence, network cache installation, offline reopening and the real update lifecycle are unverified here. Actual iPhone PWA testing remains outstanding.

## Source/privacy audit scope

Public seed has zero active cards and custom merchants. Candidate contains the approved public template catalog, historical milestone docs and fictional test code. No wallet backup JSON, private file, credentials or test archives are included in candidate or patch. No external runtime script or fetch endpoints; source references are user-openable links. Manifest and storage key match original v0.3.2. Scope is supplied archive only, not live repository history, GitHub Pages settings or user-device data. Preserve .gitignore and .nojekyll already on branch; do not upload local fixtures or archives.

## Release gates

#44–46 development checks pass; local baseline and actual migration/offline checks still pending. #47 local desktop acceptance pending. #48 PR review, #49 production backup, #50 deployment, #51 iPhone acceptance, #52 release publication, #53 feature branch cleanup all pending. Do not close or merge on the basis of simulated results alone. Use M6-ACCEPTANCE.md.
