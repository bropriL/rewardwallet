# RewardWallet v0.4.1 — Merchant & Template Expansion

This content update adds 200 built-in merchant search entries (240 unique built-in entries in total), prioritizing California and national chains. Merchant categories are lookup suggestions, not issuer merchant-category-code guarantees. Adds 10 credit card templates (30 total); the rewards engine, wallet schema and offline architecture are unchanged. See [v0.4.1 release notes](RELEASE-NOTES-v0.4.1.md).

RewardWallet is a free, iPhone-first static Progressive Web App (PWA) that compares rewards on credit cards you already hold. No accounts, bank connections, APIs, analytics, paid dependencies or backend. Your active wallet is stored on your device; the public app starts empty. The bundled catalog contains 30 public U.S. card configurations, not personal cards.

**Release status (local verification, December 11, 2026):** M1 and M2 accepted and closed. M3 local testing passed: 207/207 automated checks and 16/16 owner-reported browser scenarios (223/223 executed checks); all D01–D12 desktop requirements satisfied, including four carried forward from migration acceptance. Final documentation/candidate approval, commit and production release gates remain pending at this review. See [M3 acceptance, results and rollback plan](V0.4.1-M3-ACCEPTANCE.md).

## Install or update

Use your existing GitHub Pages HTTPS URL. The application identity, manifest, origin and `rewardwallet-v3` storage key are unchanged. Do not uninstall the existing PWA or clear website data to update.

For a new installation, publish only the reviewed public application files at the repository root on GitHub Pages (main, root), then open the Pages URL in Safari and choose Share → Add to Home Screen. Open the installed app online to initialize its cache. See [GitHub Pages setup](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) and [Apple's installation help](https://support.apple.com/guide/iphone/iphea86e5236/ios).

For an existing installation: export and verify a private backup before updating. Finish active-card edits or save and exit a draft. In v0.4.0, go to Settings → About & updates → Check for app update (in v0.3.2, the button is in Settings). If a new version is waiting, close all app windows on the same origin and reopen online. Verify the version and card data before relying on it. Keep your old backup. A new service worker waits rather than forcing an immediate reload.

## Daily use

- **Lookup:** search the actual merchant or select a purchase category. In Purchase details, specify brand, booking portal, payment method or channel when relevant. Confirm a bonus only when its description matches your purchase. Green highlights the highest currently eligible comparable rate; yellow “Up to” shows a possible higher total, not extra cash on top or a guaranteed winner. Open Reward breakdown for the calculation. Save unknown merchants with a category for future searches.
- **Wallet:** expand cards for rates and compact rule warnings. Open a card profile to edit information, earning rules, redemption methods or references. Add a card from a template or use Manual setup. The four-step wizard supports persistent unfinished drafts; drafts do not count toward recommendations until activated. Canceling existing-card edits leaves the saved card unchanged.
- **Compare:** scroll the chart horizontally and vertically; purchase labels and card headers remain fixed within it. Select active cards and categories, toggle highlighting, and tap a reward cell for an explanation. Selections persist, new cards are included by default, and filtering never changes Lookup or Wallet. Compare uses general category or portal contexts, not confirmed merchant-specific purchase details.
- **Settings:** five collapsible sections: General preferences, Merchant management, Backup & restore, Storage & data health, About & updates. The last section includes practical usage examples and update controls.

## Rewards and templates

Enter the base earning rate as a percent for cash back or units per dollar for points/miles. For points/miles, configure optional redemption methods in cents per unit (e.g. 1.5 means 1.5 cents), selecting a preferred method and an actual cash method if available. Estimated value is units per dollar × cents per unit expressed as an equivalent percent. Cash back mode uses actual cash redemption; Native rewards shows original units without a cross-currency winner. Unknown valuations remain unranked, with the native rate shown when available.

Total replacement rules replace base earnings; explicitly stackable additional rules add to the chosen rate. Specificity, priority, activation, date ranges, category, channel, payment, eligibility, exclusions and caps can affect rewards. Conflicting rules may be unranked. Unsupported/reference-only rewards do not earn. Potential rates explore compatible missing conditions, with a bounded search for complex combinations; they are not confirmed earnings. Caps and remaining amounts require manual maintenance; the app does not track purchases or reset caps. Merchant category codes, account-specific offers, interest, fees and nonmonetary benefits are not calculated. Verify actual issuer terms before using a recommendation.

The offline template library covers 30 cards. Original terms were researched on December 9, 2026; the 10 new templates were reviewed December 10, 2026. See [M4-TEMPLATE-RESEARCH.md](M4-TEMPLATE-RESEARCH.md) and the source links in each template. Templates are starting configurations, not automatic issuer updates or personalized offers. A saved card is independent of its template. Apple Card has required payment-method rules; optional eligibility must still be confirmed. The app does not fetch card terms or automatically update existing cards.

## Backup, restore and privacy

In Settings → Backup & restore, export a **complete wallet** to preserve active cards, rules, redemption values, card metadata, unfinished drafts, custom merchants and supported preferences. Complete backup format 1 wraps wallet schema 3 with source app version and export date. File names use a short searchable convention, e.g. `RewardWallet-Full-v0.4-20261210-222316Z.json` (UTC timestamp).

To restore, choose Preview & restore backup, inspect counts and source, then explicitly confirm replacement of the entire wallet. Export the current wallet first. Valid earlier raw schema 3 and Lite array backups can be imported; missing preferences use defaults. Review converted legacy cards. Invalid or unsupported future formats are rejected. Selective restoration and merging are not supported.

Legacy-compatible export (`RewardWallet-Legacy-v0.3-...json`) is for v0.3.1/v0.3.2 only. It omits drafts, newer preferences and template metadata, and may reduce earnings to a conservative floor for advanced rules older engines cannot represent. Read the warning. Keep a full backup separately. **Never import a complete v0.4.x backup into v0.3.x or rely on old-engine calculations from an in-place downgrade.** For a v0.4.1 release rollback, retain a verified pre-update v0.4.0 complete backup; do not assume code rollback restores data. See [V0.4.1-M3-ACCEPTANCE.md](V0.4.1-M3-ACCEPTANCE.md).

The wallet uses verified local writes and a previous verified recovery copy; unreadable data is preserved when explicitly restoring. Diagnostics distinguish permission to persist storage from actual save failures. Recovery is not independent of browser storage eviction. Safari and the installed iPhone PWA may have separate wallets; export and restore in the intended environment. Deleting the app, clearing browser data or changing the origin may lose access to saved data. An export initiation is not proof the file reached Files: check the file exists and is readable.

Do not upload private JSON, screenshots, card account information or local test bundles to GitHub. `.gitignore` is a precaution, not a guarantee (web uploads can bypass it). Removing a file from a later commit does not remove it from Git history. No personal card data was used in the supplied candidate tests.

## Local testing and implementation

Static HTML/CSS/JavaScript, no build process. Core runtime files: `index.html`, `styles.css`, `app.js`, `rewards.js`, `seed.js`, `storage.js`, `sw.js`, `manifest.webmanifest`, and two icons. The service worker precaches same-origin shell assets, with scope-specific cache versioning. First install and updates need internet; after cache initialization, local calculations, templates and editing work offline subject to browser storage/cache retention.

For desktop testing use a disposable browser profile and the supplied PowerShell smoke test server, or run `python -m http.server 8765 --bind 127.0.0.1` from the application root and open `http://127.0.0.1:8765/`. Do not use the production wallet for destructive tests. Node 18+ is needed only to run the development tests:

```sh
node test-engine.cjs
node test-storage.cjs
node test-card-management.cjs
node test-templates.cjs
node test-compare-settings.cjs
node test-merchants.cjs
node test-templates-m2.cjs
node test-release.cjs /path/to/extracted-v0.3.2-app
```

The last test uses the original v0.3.1 public package with the v0.3.2 hotfix files overlaid, not production personal data. See [RELEASE-NOTES-v0.4.1.md](RELEASE-NOTES-v0.4.1.md) for the accepted M1/M2 scope and [V0.4.1-M3-ACCEPTANCE.md](V0.4.1-M3-ACCEPTANCE.md) for final release gates. The verified runtime and test files are unchanged by the final documentation reconciliation. The original local automated worker tests were simulated; actual local browser results are owner-reported. Local acceptance is not proof of production deployment or installed iPhone acceptance. The previous stable release remains [v0.4.0](https://github.com/bropriL/rewardwallet/releases/tag/v0.4.0); its historical testing documentation is retained in [M6-DEVELOPMENT.md](M6-DEVELOPMENT.md) and [M6-ACCEPTANCE.md](M6-ACCEPTANCE.md).
