# RewardWallet v0.4.1 — Merchant Directory Expansion

Proposed content update for the v0.4 release line.

- Adds 200 built-in merchant search entries, bringing the unique built-in directory from 40 to 240.
- Prioritizes California and national chains, with 65 dining, 24 gas/EV and 27 grocery additions.
- Preserves the existing 20 credit card templates, wallet schema, storage key, custom merchant overrides and offline architecture.
- Updates the application version, backup source version and service-worker cache version to 0.4.1.
- Does not add location tracking, regional packs, APIs or dependencies.

The directory provides suggested purchase categories; actual issuer classifications and rewards can differ. Names represent brands or merchant services rather than individual physical locations. Regional availability and card-specific terms are not guaranteed.

## Validation

151 existing automated regression tests and six new directory tests passed on the local candidate (including simulated service-worker tests). User desktop and installed iPhone acceptance, owner merge approval and production validation remain pending. Keep a private pre-update wallet backup and retain the v0.4.0 release for rollback.

Additional card templates and regional merchant packs are outside this update.
