# RewardWallet v0.4.0 — Mobile Experience & Card Onboarding Update

Release notes draft — publish only after production desktop and installed iPhone acceptance pass. Tag the actual accepted main commit; do not tag an unaccepted candidate.

## What's new

- Mobile-first navigation and a shared dark mint interface; four tabs: Lookup, Wallet, Compare, Settings.
- Faster merchant/category lookup, editable purchase details and current versus potential reward rates.
- Expandable wallet cards, dedicated card profiles, four-step guided setup, persistent drafts and protected active-card edits.
- Twenty searchable offline credit card templates with public sources, review dates and eligibility conditions.
- Compact rule warnings, payment-method rewards, shared spending caps and explicit per-purchase eligibility confirmation.
- Responsive Compare chart with fixed purchase labels, sticky card headers, persistent card/category filters, reward explanations and optional highlighting.
- Five collapsible Settings sections, custom merchant management, readable storage diagnostics and update status.
- Versioned full-wallet backups with preview and confirmation, safe legacy exports, and concise searchable filenames.

## Updating safely

Export and verify your existing wallet before updating. Use the same installed PWA and existing GitHub Pages origin; no reinstall is required. Save unfinished work, check for updates, close all old app windows, reopen online and confirm v0.4.0 and your saved cards. The wallet storage key and manifest identity remain unchanged. The application remains free, local-only and offline-capable after caching.

## Compatibility and limitations

Complete backups include cards, drafts, merchants and supported preferences. The legacy export targets v0.3.1/v0.3.2, may omit or reduce advanced reward rules, and is not a lossless downgrade. Keep the original v0.3.2 backup and a separate complete v0.4.0 backup if rolling back. Do not import a full v0.4.0 backup into older versions. See M6-ACCEPTANCE.md.

Template research reflects public U.S. terms checked December 9, 2026, not individual account terms or ongoing issuer updates. Confirm merchant codes, purchase eligibility, cap balances and redemption assumptions; no transactions, fees, interest or personalized offers are tracked. Browser storage may be evicted; keep private backups. Safari and the installed iOS application may store separate wallets.

## Verification

Candidate development checks: 139 existing regression tests, 12 additional release tests (including four simulated service-worker scenarios), and nine simulated Chromium UI scenarios passed. Real desktop/offline and production iPhone acceptance must be recorded before publishing; do not represent the draft as a completed release until then.

## Future work (not in this release)

Category icons (FUT-006), customizable primary Quick Lookup categories (FUT-007), and more complex rotating/dynamic rewards templates are future candidates. No cloud sync, bank integrations, financial tracking or paid dependencies were introduced.
