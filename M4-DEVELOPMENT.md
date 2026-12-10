# M4 — Template Library (0.4.0-dev.m4.1)

## Scope and source

Accepted M3 local test package (19 repository files) is the baseline. The accompanying verifier compares its SHA-256 hashes to the extracted feature branch; the remote commit has not been independently inspected. Production remains v0.3.2. Issues #26–34 retain their original titles and scope.

## Implementation

- #26–30: 20 approved US product templates researched in five batches. See M4-TEMPLATE-RESEARCH.md for exact configured rates, official links, dates and limitations.
- #31: searchable bundled catalog in seed.js, separate from the empty public wallet seed. Filter by issuer, search by card name/issuer/program, preview with sources, fallback to manual setup. Existing smoke server serves all required assets.
- #32: rule qualifiers, required payment, shared cap, exclusive group, conditional notices and Apple Card structural protection. Unknown values/caps are not guessed. Explicit purchase confirmations are ephemeral, reset on changed purchase context or wallet changes; no automatic spend tracking. Compare remains conservative without extra confirmations. Apple Card preset physical/Apple Pay rule structure is protected; rates editable. Other templates remain normally editable.
- #33: template selection copies a validated independent card into a persistent draft, opens final review, permits Back/customization, activates only on verified save. Existing cards are never auto-overwritten. No duplicate detection, automatic synchronization or template maintenance service.
- #34: regression and simulated browser checks below; local acceptance pending.

## Compatibility

Schema 3 and LocalStorage key rewardwallet-v3 remain unchanged. Optional templateId/sourceRefs card fields and qualifier/requiredPayment/sharedCap/exclusiveGroup rule fields are normalized and preserved in drafts and active records. Current export/import includes these fields. Wallet sort remains a separate local preference until M5. Existing M3 wallets require no startup rewrite. No new dependencies, API, server, account, tracking or fees. Manifest identity and app icons unchanged. Service worker cache revision updated.

**Rollback safety:** export a private pre-M4 wallet and keep it separate from M4 backups. Older engines do not understand the M4 eligibility gates; opening an M4 wallet in older code may strip constraints and overstate rewards. Do not restore M4 backups into older versions. If reverting, use the pre-M4 backup with the prior version. M5 will address safe legacy export. Never upload private wallets to GitHub.

## Test record

- Baseline M3: 16 rewards + 16 storage + 21 card management tests passed (53).
- M4: 16 rewards + 16 storage + 21 card management + 45 template tests passed (98 automated).
- 10 simulated Chromium scenarios passed (108 total automated/simulated scenarios), including catalog/filtering, source preview, wizard/draft behavior, Apple rule locks, eligibility and responsive widths 320/375/390/430/768/1280px. HTML, CSS and JS inlined; storage simulated; service worker disabled. Normal HTTP navigation was blocked by the environment. Actual persistence, service worker activation and offline reload are unverified until local acceptance. iPhone acceptance deferred to M6.
- Template tests cover all 20 base rates, activation, backup and independence, plus individual rules, eligibility gates, unsupported rules, unknown valuations, cap consistency and mutually exclusive conditions. These are software regression checks, not independent certification of issuer terms.

Run from repository root with Node.js if available:

```sh
node test-engine.cjs
node test-storage.cjs
node test-card-management.cjs
node test-templates.cjs
```

Local Windows acceptance uses the existing RewardWallet-SmokeTest.ps1 script; no installation needed. Use a fictional test browser wallet, export pre-M4 backup, verify baseline, test the full package before uploading patch files. Keep all M4 issues open until accepted and committed. Do not merge into main.

## M4 acceptance correction (0.4.0-dev.m4.1)

Initial user acceptance: baseline 19/19; 16/17 local checks passed, Apple Card merchant eligibility failed. The corrective build retains the original M4 scope and issue numbers. It supersedes the uncommitted M4 patch; apply the full revised patch to M3, not just the corrective differences.

- Merchant input is editable in Purchase details and independent from Brand. Merchant name changes clear prior brand, channel, portal and eligibility confirmations while retaining payment selection. Rule-based merchant suggestions include active card merchant targets; unknown categories require a choice. Nike, Exxon/Mobil, Whole Foods and Prime Video have offline examples. Booking portal suggestions use active portal rules.
- Payment method is a select with Not specified, Apple Pay, Physical card and saved rule payment names. Switching purchase details invalidates old confirmations. Purchase details is before results, with an automatic expansion on initial results when possible conditions are detected, visible instructions and potential-rate notices; unconfirmed bonuses stay out of rankings. Prime membership is not persisted or assumed.
- Wallet/profile notices identify affected rules and fields (e.g. Lyft expiration/channel qualification on Freedom Unlimited). Rule details show the explanations. A short offline How to use guide is in Settings.
- New Apple templates use one ExxonMobil rule with Exxon/Mobil/Exxon Mobil/ExxonMobil aliases. Existing saved cards are not rewritten; old separate Exxon and Mobil entries remain valid for their exact names. To test the new template configuration, create a fresh fictional instance. Brand-only matches cannot qualify merchant-specific rules.
- New Venture Rewards templates include 1 cent/mile for eligible travel, based on Capital One's published 52,800-mile / $528 travel illustration. No cash value is guessed. Existing saved Venture cards are not overwritten; review their redemption methods manually. Missing valuations display native rates marked unranked in Compare, with no monetary winner; Lookup also shows native rate and a valuation notice.
- No change to storage schema, storage key, storage code, manifest or icons. Cache revision updated to m4.1. Prior eligibility/rollback cautions still apply.

Final correction checks: 16 rewards + 16 storage + 21 card management + 48 template tests = 101 automated checks passed. Seven targeted simulated Chromium scenarios passed: Nike search/payment switching, merchant edit and reseller exclusion, Prime eligibility/exclusivity, Mobil alias, Lyft warning detail, Venture value/native fallback/help, and six responsive widths. No browser page errors. HTTP navigation was blocked by the test environment; simulated storage was used and live service-worker/offline checks still require local retesting. Original 10 M4 browser scenarios were reported passing on the prior build, not rerun as that same suite. User should repeat affected acceptance tests and smoke-test offline/backup/navigation before committing.

## Second M4 acceptance correction (0.4.0-dev.m4.2)

User retest on m4.1: 7/10 passed. ExxonMobil aliases, merchant/brand test and help were marked failed. User requested visible potential earning rates and compact rule warning markers. No GitHub commit yet; full M4 patch supersedes both prior patches.

- Lookup displays the current eligible rate prominently, with a yellow `Up to` total beneath it when a higher evaluated scenario is available. The same engine evaluates hypothetical missing payment, portal, channel and confirmation options; existing selections remain fixed. Potential rates never participate in ranking. No guessed merchant/brand, valuation, cap balance or activation. Excludes expired/unsupported rules and conflicting scenarios. Bounded scenario search (64 compatible-context combinations target, with individual rule scenarios retained; 256 confirmation combinations plus individual alternatives) is not an exhaustive optimizer for arbitrarily complex custom wallets. A potential rate represents a calculated possible scenario, not a guarantee. A link opens Purchase details.
- ExxonMobil: canonical rule accepts four aliases. Old split Apple template replacement rules also match aliases without rewriting saved records or stacking two replacement rates. The original local failure was not independently reproduced; actual cause remains unconfirmed. Known merchant changes in Purchase details now update the suggested category, clear stale eligibility, and retain selected payment. Brand remains independent. Merchant eligibility check labels explicitly identify the actual rule target.
- Apple official source https://support.apple.com/en-us/120400 confirms Uber is itself a participating merchant. Target (merchant) + Nike (brand) is the correct negative test. Uber 3% is valid only if its own qualifying Apple Pay purchase is confirmed; a Nike-only confirmation cannot activate Uber's rule.
- Condensed notices at the top of each expanded Wallet card and profile; warning markers beside affected rules with expandable Conditions; missing valuation marked at the redemption section. No repeated full warning panels in Wallet.
- Replaced help with three numbered steps and expandable examples (Nike, Amazon, travel, comparison modes, notices and card management). No mandatory tutorial. Help remains available offline.
- No storage migration, schema/key change, template overwrite or new served file; current template data remains unchanged. Cache bumped to m4.2.

Validation on this build: 16 engine + 16 storage + 21 card management + 55 template tests = 108 automated passes. Nine targeted simulated Chromium scenarios passed (Nike current/potential/winner; four alias searches; Target vs Nike/payment switching; independent Uber; Prime alternatives; compact warning markers/profile; rewritten help; portal potential; six responsive widths). Used actual inlined HTML/CSS/JS with simulated LocalStorage, no page errors. Not a live HTTP/service-worker/iPhone test. Prior browser suites not rerun in their entirety. Local acceptance required; keep M4 open. Original M3 baseline hash check 19/19 was reported by user.
