# RewardWallet v0.3.2 — public application

A free, iPhone-first, static Progressive Web App (PWA). No API, paid subscription, bank login, analytics, database server or backend. All rewards, settings and custom merchants stay in local browser storage. No card numbers are needed.

## Install on iPhone (free GitHub Pages)

1. Extract the ZIP on your computer. The ZIP contains the app files at its root.
2. Sign into GitHub (free) and create a **public** repository named `rewardwallet` at https://github.com/new. Do not upload personal wallet backups, screenshots or card account details. Only upload the supplied static application files. The public application starts with an empty wallet; private cards must be entered or imported on the device.
3. In the repository, choose **Add file > Upload files** (or the uploading an existing file link in an empty repo). Upload the extracted files, not the ZIP or the containing folder. `index.html` must be at the repository root. Commit to the `main` branch. The `.nojekyll` file is optional for this application.
4. Open **Settings > Pages**. Under Build and deployment, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save. Once published, open the URL shown in Pages, normally `https://YOUR-USERNAME.github.io/rewardwallet/`. Make sure the site uses HTTPS. GitHub Pages hosts static files for free in public repositories; there is no dedicated server to administer.
5. On your iPhone, open that exact HTTPS address in Safari. Tap Share > Add to Home Screen; enable **Open as Web App** if offered, then tap Add.
6. Launch RewardWallet using the new home screen icon while connected. On the welcome screen choose Add card or Import wallet. For a private wallet JSON, save it to the iPhone Files app and select it with Import wallet. Import replaces existing cards/preferences after confirmation; export first if you already have cards. Never upload wallet JSON to GitHub. In Settings, check that the offline cache is ready. Turn on airplane mode (Wi-Fi off) and close and reopen the app. Try Dining and Gas. Add a test card, close and reopen again, and confirm it remains. Remove the test card when done. The cache and storage are subject to iOS retention policies.

Official help: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site and https://support.apple.com/guide/iphone/iphea86e5236/ios

## Daily use

- **Lookup**: tap a category or type a merchant. Taco Bell suggests Dining; Shell suggests Gas. Choose a category yourself for unknown merchants. Use More categories for less common purchase types. Results display the highest eligible rate and underlying reward reason. Open Purchase details only to supply brand, booking portal, payment method or channel when needed. Booking portals are suggested from your saved card rules; specify purchase channel when a rule requires it. You can save custom merchants for later. Actual merchant category codes and acceptance can vary; the app is not connected to a live network.
- **Wallet**: view, add, edit or delete cards. The public app starts empty. Add cards manually or import a private backup; enter verified reward rates and valuations yourself.
- **Compare**: category matrix. Merchant/brand/channel-specific rules require Lookup.
- **Settings**: choose estimated value (default, based on each card's preferred redemption), cash back only, or native rewards (no winner). Export/import JSON backups and manage saved merchants. The app does not automatically sync across devices.

## Add a card

1. Wallet > Add card. Enter the product name, optional issuer and payment network.
2. Choose cash back, points or miles and enter the base earning rate: 2 for 2%, or 1.5 for 1.5 points per dollar. Use 0 for no base earning.
3. For points or miles, optionally add any number of redemption methods, each with a name, type (cash or non-cash/estimate) and cents per unit. Choose the preferred method and the actual cash method if applicable. E.g., a hypothetical travel valuation of 1.5 cents per mile is entered as `1.5`, not `0.015`. No valuation is required to save, but unknown values cannot be ranked in monetary modes. Cashback cards do not need methods. Only use values you have verified or deliberately estimated.
4. Optionally add zero or more reward rules. Choose category, merchant, brand, portal or payment, enter a target and the earning rate in the card's currency. Select a total rate (replaces the normal rate) or additional bonus (only when explicitly stackable). Optional conditions include category, channel, activation, date range, spending cap and remaining amount, period label, exclusions, priority, notes and enable/disable. The app does not reset caps or track transactions. Check the purchase fits inside any remaining cap before using a capped rate.
5. Save. The new card is included in comparisons immediately. Edit rules or methods later in Wallet.

## Technical notes

- `index.html`, `styles.css`: responsive user interface; `app.js`: user actions; `storage.js`: validated local storage, recovery and diagnostics; `rewards.js`: pure rule and valuation engine; `seed.js`: empty wallet and generic merchant directory; `manifest.webmanifest`, `sw.js`, icons: PWA installation and offline caching.
- Each saved card has one native reward currency, base rate, zero or more methods and zero or more rules. The card's selected cash or preferred method determines its monetary rank. Multi-currency rewards on a single card are not supported in this version. There is no standalone conversion calculator.
- Total rate rules replace the base; merchant/brand/portal/payment rules outrank category rules at the same priority. Set an explicit higher priority to resolve an issuer-specific precedence. Conflicting equally specific total rules are flagged and unranked rather than guessed. Additive rules are assumed explicitly stackable with the winning rate and each other. Exclusions only remove the affected rule; other eligible rates or base may still apply. For a true zero-reward exception add a specific total-rate rule of zero. Unknown activation, channel or cap eligibility is not counted. Rules needing details that were not entered may not appear in a category-only result.
- Points/miles monetary comparison = earning units per dollar × cents per unit. This produces an equivalent percentage; no purchase amount or conversion calculator is required. Rankings exclude interest, surcharges, foreign transaction fees and nonmonetary benefits. They assume eligible domestic purchases; merchant codes, merchant acceptance and bank terms need manual verification. Notes do not automatically affect the engine.
- LocalStorage key `rewardwallet-v3`. JSON backup contains card data, saved merchants and default mode. Import replaces current data after confirmation. Older Lite array backups can be imported as cash-equivalent rules; review the converted cards and configure native point/mile values yourself. Import replaces the existing wallet, so back it up first if needed. The same storage key and schema 3 are retained for upgrades and compatible v0.3.1 exports. Unknown future schema versions are rejected rather than silently downgraded. The hotfix verifies writes, stores a previous valid recovery copy and prevents overwriting unreadable data except during explicit recovery/restore (the unreadable original is retained under a separate local key). Do not clear browser data. Safari and the installed iPhone PWA use separate storage. Export in one, import in the other. Persistent storage requests may be denied; local recovery copies are not independent of browser eviction. Export initiation is not proof the file reached Files.
- SW uses versioned scope-specific caches; all app files are precached. New versions wait until old clients close, rather than forcing a reload. Save/export first, then close every open app window and reopen. Update the cache version when releasing a new build. First install and future software updates need internet; after caching, calculations and wallet editing are offline. Deleting the home screen app, clearing website data, storage eviction or changing site origin may remove access to local data. Export backups.
- Source code has no third-party dependencies; no build tools required. For local developer testing, run `python -m http.server 8000` from the project root and open `http://localhost:8000` (not for phone installation). `node test-engine.cjs` runs 16 engine tests; `node test-storage.cjs` runs 16 storage tests (Node 18+).

## Verification

The public seed contains zero cards. Tests use fictional card profiles, not personal data. Existing saved wallets remain on the device. The 16 engine and 16 storage tests passed, plus mobile-width simulated-storage UI tests. Real service worker update/offline tests and actual iPhone storage remain unverified; browser navigation was blocked in the build environment. This package has not been deployed.

## Privacy and publishing

Only publish the public app package. Keep exported JSON files outside the repository. The app has no upload or sync function; import reads a file in the browser. A `.gitignore` is included as a precaution for Git command-line use, but browser uploads can bypass it. If private data was already committed, removing a file in a new commit does not remove it from Git history.

## v0.3.2 hotfix release notes

- HF-001: environment identification and separate-wallet explanation.
- HF-002: verified local writes, previous known-good recovery, persistent storage request.
- HF-003: distinguish empty from corrupted, block edits until recovery, explicit restore.
- HF-004: schema 3 compatible backups, reject unknown schema, validate before restore.
- HF-005: scope-specific offline cache; no forced update reload; same manifest and URL.
- HF-006: settings diagnostics for saves, export initiation, recovery and persistent storage.

No reward engine, catalog, wallet redesign, server or API changes.
