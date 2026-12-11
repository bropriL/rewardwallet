# RewardWallet v0.4.1 — Merchant & Template Expansion

Proposed content update for the v0.4 release line.

- Adds 200 built-in merchant search entries, bringing the unique built-in directory from 40 to 240.
- Prioritizes California and national chains, with 65 dining, 24 gas/EV and 27 grocery additions.
- Preserves the existing 20 templates and adds 10 more: Citi Double Cash, Discover it Cash Back, U.S. Bank Altitude Go, Wells Fargo Autograph Journey, American Express Classic Green, Chase Freedom Rise, TD Double Up, PayPal Cashback Mastercard, Fidelity Rewards Visa Signature and Navy Federal cashRewards Plus.
- Preserves the rewards engine, wallet schema, storage key, custom merchant overrides and offline architecture.
- Updates the application version, backup source version and service-worker cache version to 0.4.1-dev.m2 during development; final release version 0.4.1 remains pending.
- Does not add location tracking, regional packs, APIs or dependencies.

The directory provides suggested purchase categories; actual issuer classifications and rewards can differ. Names represent brands or merchant services rather than individual physical locations. Regional availability and card-specific terms are not guaranteed.

## Validation

M1: 157 automated tests and owner local acceptance 10/10 passed. M2: 181 automated tests (157 regression and 24 new template tests, including existing simulated service-worker scenarios) passed on the local candidate. M2 user desktop acceptance, final acceptance, owner merge approval and production validation remain pending. Keep a private pre-update wallet backup and retain the v0.4.0 release for rollback.

Discover includes verified Q4 2026 and Q1 2027 rules with manual activation, synchronized remaining caps and explicit dates. Citi Double Cash repayment is a conditional projection, not a tracked payment. Altitude Go valuation requires user configuration; Fidelity estimated valuation assumes an eligible account deposit. Fees, credits, welcome bonuses and personalized offers are not calculated.

High-complexity cards (Freedom Flex, Custom Cash, Customized Cash Rewards and Cash+) and regional merchant packs remain deferred.
