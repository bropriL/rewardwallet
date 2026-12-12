# RewardWallet v0.4.1 — Merchant & Template Expansion

Final-version release candidate for the v0.4 release line. Local testing completed December 11, 2026 (Pacific time); final documentation and candidate approval remain pending at the pre-commit review. No production deployment or official publication is claimed.

- Adds 200 built-in merchant search entries, bringing the unique built-in directory from 40 to 240.
- Prioritizes California and national chains, with 65 dining, 24 gas/EV and 27 grocery additions.
- Preserves the existing 20 templates and adds 10 more: Citi Double Cash, Discover it Cash Back, U.S. Bank Altitude Go, Wells Fargo Autograph Journey, American Express Classic Green, Chase Freedom Rise, TD Double Up, PayPal Cashback Mastercard, Fidelity Rewards Visa Signature and Navy Federal cashRewards Plus.
- Preserves the rewards engine, wallet schema, storage key, custom merchant overrides and offline architecture.
- Sets application, backup source and service-worker cache versions to 0.4.1. Updates Settings → About & updates wording to Merchant & Template Expansion (approved deferral from Issue #63).
- Does not add location tracking, regional packs, APIs or dependencies.

The directory provides suggested purchase categories; actual issuer classifications and rewards can differ. Names represent brands or merchant services rather than individual physical locations. Regional availability and card-specific terms are not guaranteed.

## Validation

M1: 157/157 automated checks and 10/10 owner local acceptance passed. M2: 181/181 automated checks and 10/10 owner local acceptance passed. Both milestones were accepted and closed; these are historical results, not additional M3 executions.

### M3 local verification — December 11, 2026 (Pacific time)

| Verification | Result |
|---|---:|
| Original regression checks (#66; eight suites, Node.js v22.16.0) | 181/181 |
| Supplemental release checks (#66) | 9/9 |
| Storage-level migration and rollback (#67) | 14/14 |
| Simulated cache upgrade and rollback (#67) | 3/3 |
| Owner local migration acceptance (#67) | 8/8 |
| Additional owner desktop checks (#68) | 8/8 |
| **Total executed checks** | **223/223** |

207 automated checks and 16 owner-reported browser scenarios passed. Desktop requirements D01–D12 were satisfied (12/12): eight newly executed scenarios and four carried forward from accepted #67 evidence (D01, D02, D09, D10). Carried-forward checks and earlier preliminary runs are not counted again. No observations or functional defects were reported. The verified stable v0.4.0 runtime matched 10/10 Git blobs; the v0.3.2 compatibility fixture matched 15/15. The tested candidate had 22/22 matching source hashes. Only three documentation files were revised after testing; all 19 runtime and test/fixture source files remained byte-for-byte identical. Documentation acceptance remains required.

Evidence: [Regression evidence (#66)](https://github.com/bropriL/rewardwallet/issues/66#issuecomment-7615253728), [automated migration evidence (#67)](https://github.com/bropriL/rewardwallet/issues/67#issuecomment-7615563346), [owner migration acceptance (#67)](https://github.com/bropriL/rewardwallet/issues/67#issuecomment-7635836339), and [desktop acceptance (#68)](https://github.com/bropriL/rewardwallet/issues/68#issuecomment-7636120593).

### Limitations and remaining gates

- Automated service-worker cases were simulated. A separate assistant Chromium browser attempt was blocked by administrator policy before app load; the actual local browser passes were subsequently reported by the owner. They were not independently observed by the assistant.
- Testing used fictional wallet data and verified compatibility fixtures. The stable runtime reconstruction is not a full historical repository archive. Local test bundles and private backups are not repository content.
- Discover rule-date checks tested committed terms, not fresh issuer research. Actual issuer eligibility, merchant codes and redemption values can vary.
- Final documentation and exact candidate acceptance, explicit commit/push approval, commit verification, Issue closure approval, PR review, Pages configuration verification, private production backups, authorized merge/deployment, production desktop and installed iPhone PWA acceptance, tag/publication and branch cleanup remain separate gates. No production acceptance or release publication is claimed.
- Keep private verified pre-update wallet backups and retain [v0.4.0](https://github.com/bropriL/rewardwallet/releases/tag/v0.4.0) for rollback. Code rollback is not data rollback. See [V0.4.1-M3-ACCEPTANCE.md](V0.4.1-M3-ACCEPTANCE.md) for the plan and results.

Discover includes verified Q4 2026 and Q1 2027 rules with manual activation, synchronized remaining caps and explicit dates. Citi Double Cash repayment is a conditional projection, not a tracked payment. Altitude Go valuation requires user configuration; Fidelity estimated valuation assumes an eligible account deposit. Fees, credits, welcome bonuses and personalized offers are not calculated.

High-complexity cards (Freedom Flex, Custom Cash, Customized Cash Rewards and Cash+) and regional merchant packs remain deferred.
