# RewardWallet M4 — Template research reference

**Research date:** December 9, 2026 (U.S. consumer products).

This record describes the bundled configurations based on official issuer public product summaries and linked issuer guidance reviewed on the research date. It is not a comprehensive benefits agreement or a verification of any individual account. Terms can differ for existing accounts, product variants, membership status and geography. Confirm your own terms before activating a template. No welcome bonuses or personalized offers are included. Unknown fixed redemption values are deliberately omitted. Qualifying net purchases are assumed for base rates; returns, fees and non-earning transactions are excluded by issuer terms.

## Interpretation and limitations

- Native rate is the total rate unless an explicitly additional rule says otherwise. Manual eligibility confirmation is required where a rule has an eligibility qualifier; this is per lookup, not a permanent assertion.
- Capped rewards start with unknown remaining spend. Enter actual remaining spend and confirm the purchase fits the cap. No spending is tracked automatically. Costco gas/EV rules share one cap: both balances must be updated to the same amount before the bonus is available.
- Portal booking distinctions and mutually exclusive conditions are explicit. Compare has no extra eligibility confirmations and is conservative.
- Unsupported conditions are reference-only, not guaranteed bonuses. Credits and benefits are not ordinary earnings. No partial-purchase cap or split-tender calculations.
- Apple Card preset physical and Apple Pay rules are structurally protected only for Apple template-based cards; rates remain editable. Selected merchant bonuses require matching Apple Pay and merchant eligibility. The issuer transition announcement is linked; check your own agreement.
- Source verification is of published public summaries and relevant guidance, not every benefit restriction or individualized reward agreement. Unknown redemption values remain unranked in monetary modes. Transfer-partner values are not presumed.
- Keep pre-M4 backups for rollback: older versions may drop M4 eligibility metadata and overstate rewards. Do not restore M4 backups into earlier versions.

## Catalog overview

| Product | Native base | Annual fee (USD) | Rules |
|---|---:|---:|---:|
| Chase Freedom Unlimited | 1.5 pts/$ | $0 | 4 |
| Chase Sapphire Preferred | 1 pts/$ | $95 | 11 |
| Chase Sapphire Reserve | 1 pts/$ | $795 | 6 |
| Chase Prime Visa | 1 pts/$ | $0 | 11 |
| Wells Fargo Active Cash | 2% | $0 | 0 |
| Wells Fargo Autograph | 1 pts/$ | $0 | 6 |
| Capital One Quicksilver | 1.5% | $0 | 2 |
| Capital One Savor | 1% | $0 | 6 |
| Capital One Venture Rewards | 2 mi/$ | $95 | 2 |
| Capital One Venture X | 2 mi/$ | $395 | 3 |
| American Express Blue Cash Everyday | 1% | $0 | 3 |
| American Express Blue Cash Preferred | 1% | $95 | 4 |
| American Express Gold Card | 1 pts/$ | $325 | 6 |
| American Express Platinum Card | 1 pts/$ | $895 | 2 |
| Citi Costco Anywhere Visa | 1% | $0 | 5 |
| Citi Strata Premier | 1 pts/$ | $95 | 5 |
| Bank of America Unlimited Cash Rewards | 1.5% | $0 | 1 |
| Bank of America Travel Rewards | 1.5 pts/$ | $0 | 2 |
| Discover it Miles | 1.5 mi/$ | $0 | 0 |
| Apple Card | 1% | $0 | 13 |

## 1. Chase Freedom Unlimited

- **Identity:** Chase / Visa / Ultimate Rewards
- **Base:** 1.5 pts/$; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Purchase and travel protections; see issuer terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Cash-back marketing rates are earned as Ultimate Rewards points. Lyft promotion ends September 30, 2027.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: dining | 3 pts/$ | Standard eligible purchases |
| category: drugstore | 3 pts/$ | Standard eligible purchases |
| portal: Chase Travel | 5 pts/$ | Category: travel |
| merchant: Lyft | 2 pts/$ | Category: transit; Channel: direct; Confirm: Qualifying Lyft app ride, not excluded products or fees; Ends: 2027-09-30 |

**Official sources**

- <https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited>
- <https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works>

## 2. Chase Sapphire Preferred

- **Identity:** Chase / Visa / Ultimate Rewards
- **Base:** 1 pts/$; annual fee $95 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Travel and purchase coverage, $100 Chase Travel hotel credit, partner benefits subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. June 15, 2026 refresh reflected. Credit-covered hotel purchases earn no points; exclude them from lookup. Points Boost and transfers vary; not modeled. Other eligible vacation-home brands may need manual rules.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Chase Travel | 5 pts/$ | Category: travel; Confirm: Eligible travel purchase, not a non-earning credit-covered amount |
| category: dining | 3 pts/$ | Standard eligible purchases |
| category: gas | 3 pts/$ | Confirm: Eligible gas station or EV charging as defined by issuer |
| category: streaming | 3 pts/$ | Confirm: Eligible streaming provider listed by issuer |
| category: groceries | 3 pts/$ | Channel: online; Confirm: Eligible online grocery order; excludes Target, Walmart and wholesale clubs |
| category: travel | 2 pts/$ | Confirm: Eligible travel purchase, not a non-earning credit-covered amount |
| merchant: Airbnb | 3 pts/$ | Category: travel; Confirm: Eligible vacation home at qualifying brand; not credit-covered |
| merchant: Vrbo | 3 pts/$ | Category: travel; Confirm: Eligible vacation home at qualifying brand; not credit-covered |
| merchant: Lyft | 5 pts/$ | Category: transit; Channel: direct; Confirm: Qualifying Lyft app ride, not excluded products or fees; Ends: 2027-09-30 |
| merchant: Peloton | 5 pts/$ | Channel: direct; Confirm: Qualifying U.S. equipment/accessories directly from Peloton over $150, excluding HSA/FSA checkout; purchase fits remaining promotion cap; Starts: 2025-04-01; Ends: 2027-12-31; Cap: $5000 Promotion total; remaining unknown |
| category: travel | 0 pts/$ | Confirm: This entire purchase qualifies for the $100 Chase Travel hotel credit; Priority: 100 |

**Official sources**

- <https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred>
- <https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works>
- <https://media.chase.com/news/Meet-the-New-Chase-Sapphire-Preferred>
- <https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve>

## 3. Chase Sapphire Reserve

- **Identity:** Chase / Visa / Ultimate Rewards
- **Base:** 1 pts/$; annual fee $795 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Travel credit, The Edit credit, travel and lounge benefits subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Purchases qualifying for $300 travel credit or The Edit credit earn zero points. Exclude such amounts from lookup. Variable Points Boost and transfers not valued.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Chase Travel | 8 pts/$ | Category: travel; Confirm: Eligible Chase Travel booking; exclude credit-covered purchases and excluded agencies |
| category: travel | 4 pts/$ | Channel: direct; Confirm: Flight booked directly with airline or hotel booked directly; no credit-covered amount |
| category: dining | 3 pts/$ | Standard eligible purchases |
| merchant: Lyft | 5 pts/$ | Category: transit; Channel: direct; Confirm: Qualifying Lyft app ride, not excluded products or fees; Ends: 2027-09-30 |
| merchant: Peloton | 10 pts/$ | Channel: direct; Confirm: Qualifying U.S. equipment/accessories directly from Peloton over $150, excluding HSA/FSA checkout; purchase fits remaining promotion cap; Starts: 2025-04-01; Ends: 2027-12-31; Cap: $5000 Promotion total; remaining unknown |
| category: travel | 0 pts/$ | Confirm: This entire purchase qualifies for the travel credit or The Edit credit; Priority: 100 |

**Official sources**

- <https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve>
- <https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works>

## 4. Chase Prime Visa

- **Identity:** Chase / Visa / Amazon Rewards
- **Base:** 1 pts/$; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** No annual card fee; eligible Prime membership required for elevated rate.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. If Prime lapses eligible 5% categories may earn 3%; confirm applicable non-Prime purchase condition. Personalized or delivery bonuses excluded. Membership not assumed.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| merchant: Amazon | 5 pts/$ | Confirm: Eligible Prime membership and qualifying purchase directly from listed merchant; Exclusive group: prime-Amazon; Priority: 2 |
| merchant: Prime Video | 5 pts/$ | Confirm: Eligible Prime membership and qualifying purchase directly from listed merchant; Exclusive group: prime-Prime Video; Priority: 2 |
| merchant: Whole Foods Market | 5 pts/$ | Confirm: Eligible Prime membership and qualifying purchase directly from listed merchant; Exclusive group: prime-Whole Foods Market; Priority: 2 |
| portal: Chase Travel | 5 pts/$ | Category: travel; Confirm: Eligible Prime membership; Exclusive group: prime-Chase Travel; Priority: 2 |
| category: gas | 2 pts/$ | Confirm: Eligible gas station; EV charging not assumed |
| category: dining | 2 pts/$ | Standard eligible purchases |
| category: transit | 2 pts/$ | Confirm: Eligible local transit, commuting or rideshare |
| merchant: Amazon | 3 pts/$ | Confirm: No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase; Exclusive group: prime-Amazon; Priority: 1 |
| merchant: Prime Video | 3 pts/$ | Confirm: No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase; Exclusive group: prime-Prime Video; Priority: 1 |
| merchant: Whole Foods Market | 3 pts/$ | Confirm: No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase; Exclusive group: prime-Whole Foods Market; Priority: 1 |
| portal: Chase Travel | 3 pts/$ | Category: travel; Confirm: No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase; Exclusive group: prime-Chase Travel; Priority: 1 |

**Official sources**

- <https://creditcards.chase.com/cash-back-credit-cards/amazon-prime-rewards>
- <https://digprjsurvey.amazon.com/csad/help/node/GGLVZAP2LJJYRHWQ>

## 5. Wells Fargo Active Cash

- **Identity:** Wells Fargo / Visa / Wells Fargo Rewards
- **Base:** 2%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Cell phone coverage, rental damage waiver and travel assistance subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. 

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

No additional earning rules; base rate applies to eligible purchases.

**Official sources**

- <https://creditcards.wellsfargo.com/active-cash-credit-card/>

## 6. Wells Fargo Autograph

- **Identity:** Wells Fargo / Visa / Wells Fargo Rewards
- **Base:** 1 pts/$; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Travel and phone benefits subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Cash rate based on issuer’s stated cash conversion.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: dining | 3 pts/$ | Standard eligible purchases |
| category: travel | 3 pts/$ | Confirm: Eligible travel per issuer |
| category: gas | 3 pts/$ | Confirm: Eligible gas station or EV charging as defined by issuer |
| category: transit | 3 pts/$ | Confirm: Eligible transit, parking, tolls or rideshare |
| category: streaming | 3 pts/$ | Confirm: Eligible streaming provider listed by issuer |
| category: phone | 3 pts/$ | Confirm: Eligible landline or cell phone plan |

**Official sources**

- <https://creditcards.wellsfargo.com/autograph-visa-credit-card/>

## 7. Capital One Quicksilver

- **Identity:** Capital One / not specified / Capital One Rewards
- **Base:** 1.5%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Issuer travel and entertainment access; see terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Portal bonus requires qualifying booking type.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Capital One Travel | 5% | Category: travel; Confirm: Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel |
| portal: Capital One Entertainment | 5% | Category: entertainment; Confirm: Eligible ticket purchased directly through Capital One Entertainment |

**Official sources**

- <https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/>

## 8. Capital One Savor

- **Identity:** Capital One / not specified / Capital One Rewards
- **Base:** 1%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Issuer travel and entertainment access; see terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Portal bonus requires qualifying booking type.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Capital One Travel | 5% | Category: travel; Confirm: Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel |
| portal: Capital One Entertainment | 8% | Category: entertainment; Confirm: Eligible ticket purchased directly through Capital One Entertainment |
| category: dining | 3% | Standard eligible purchases |
| category: groceries | 3% | Confirm: Eligible supermarket; excludes warehouse clubs and superstores |
| category: entertainment | 3% | Confirm: Eligible entertainment category |
| category: streaming | 3% | Confirm: Eligible streaming provider listed by issuer |

**Official sources**

- <https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/>

## 9. Capital One Venture Rewards

- **Identity:** Capital One / not specified / Capital One Rewards
- **Base:** 2 mi/$; annual fee $95 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Issuer travel and entertainment access; see terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Travel credits, if applicable, are not ordinary rewards. Travel estimate: 1 cent per mile based on issuer travel illustration (52,800 miles = $528). Cash and transfer values not configured; confirm actual quote in your account. Capital One’s product page and general guide differ in how explicitly they list activities; confirm activity eligibility before selecting the bonus.

**Redemption configuration**

Eligible travel redemption: 1 cent per mile (preferred estimate), from the issuer product page travel example of 52,800 miles for $528. Cash and transfer values remain unconfigured; cash mode remains unranked.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Capital One Travel | 5 mi/$ | Category: travel; Confirm: Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel |
| portal: Capital One Entertainment | 5 mi/$ | Category: entertainment; Confirm: Eligible ticket purchased directly through Capital One Entertainment |

**Official sources**

- <https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/>
- <https://www.capitalone.com/learn-grow/money-management/ways-to-redeem-venture-miles/>
- <https://www.capitalone.com/credit-cards/venture/>

## 10. Capital One Venture X

- **Identity:** Capital One / not specified / Capital One Rewards
- **Base:** 2 mi/$; annual fee $395 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Annual travel credit, anniversary miles and lounge benefits subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Travel credits, if applicable, are not ordinary rewards. Travel value 1 cent/mile from issuer anniversary-mile example; cash and transfer values not configured. Confirm activity eligibility against account terms; public product summary does not list every booking subtype.

**Redemption configuration**

- Travel redemption (issuer reference): 1 cents/unit (estimate) — preferred

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Capital One Travel | 10 mi/$ | Category: travel; Confirm: Eligible hotel or rental car booking; not credit-covered; Exclusive group: travel-booking-type; Priority: 2 |
| portal: Capital One Travel | 5 mi/$ | Category: travel; Confirm: Eligible flight, vacation rental or activity; not credit-covered; Exclusive group: travel-booking-type; Priority: 1 |
| portal: Capital One Entertainment | 5 mi/$ | Category: entertainment; Confirm: Eligible ticket purchased directly through Capital One Entertainment |

**Official sources**

- <https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/>
- <https://www.capitalone.com/learn-grow/money-management/ways-to-redeem-venture-miles/>
- <https://www.capitalone.com/credit-cards/venture-x/>
- <https://www.capitalone.com/credit-cards/venture-x/?oC=0bQ0noocw8&target_id=kwd-1430848566710>

## 11. American Express Blue Cash Everyday

- **Identity:** American Express / American Express / Reward Dollars
- **Base:** 1%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Eligible statement credits and Amex Offers subject to enrollment and terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Separate $6,000 annual caps per bonus category; 1% thereafter. Reward Dollars redeemable for statement credit.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: groceries | 3% | Confirm: U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.; Cap: $6000 Calendar year; remaining unknown |
| category: online | 3% | Confirm: Eligible U.S. online retail purchase; purchase fits remaining cap.; Cap: $6000 Calendar year; remaining unknown |
| category: gas | 3% | Confirm: U.S. gas station purchase (not EV charging or excluded retailer); purchase fits remaining cap.; Cap: $6000 Calendar year; remaining unknown |

**Official sources**

- <https://www.americanexpress.com/us/credit-cards/offers/cash-back-cards/>

## 12. American Express Blue Cash Preferred

- **Identity:** American Express / American Express / Reward Dollars
- **Base:** 1%; annual fee $95 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Eligible streaming statement credits; see enrollment and terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Ongoing annual fee reference; introductory fee offers excluded. 1% after supermarket cap.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: groceries | 6% | Confirm: U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.; Cap: $6000 Calendar year; remaining unknown |
| category: streaming | 6% | Confirm: Select U.S. streaming subscriptions |
| category: gas | 3% | Confirm: U.S. gas station purchase (not EV charging or excluded retailer) |
| category: transit | 3% | Confirm: Eligible transit including trains, buses, taxis, tolls; not airfare |

**Official sources**

- <https://www.americanexpress.com/us/credit-cards/offers/cash-back-cards/>

## 13. American Express Gold Card

- **Identity:** American Express / American Express / Membership Rewards
- **Base:** 1 pts/$; annual fee $325 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Dining and travel credits, rental coverage subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Restaurant and supermarket caps independent; 1x thereafter. Current prepaid hotel and car/cruise rates reflect issuer page. Transfer valuations vary.

**Redemption configuration**

- Amex Travel flight redemption: 1 cents/unit (estimate) — preferred
- Eligible charge statement credit: 0.6 cents/unit (cash) — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: dining | 4 pts/$ | Confirm: Eligible restaurant worldwide; purchase fits remaining cap.; Cap: $50000 Calendar year; remaining unknown |
| category: groceries | 4 pts/$ | Confirm: U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.; Cap: $25000 Calendar year; remaining unknown |
| portal: Amex Travel | 5 pts/$ | Category: travel; Confirm: Prepaid hotel through Amex Travel; Exclusive group: travel-booking-type; Priority: 3 |
| portal: Amex Travel | 3 pts/$ | Category: travel; Confirm: Eligible flight through Amex Travel; Exclusive group: travel-booking-type; Priority: 2 |
| portal: Amex Travel | 2 pts/$ | Category: travel; Confirm: Prepaid rental car or qualifying paid cruise through Amex Travel; Exclusive group: travel-booking-type; Priority: 1 |
| category: travel | 3 pts/$ | Channel: direct; Confirm: Flight booked directly with airline |

**Official sources**

- <https://www.americanexpress.com/us/credit-cards/card/gold-card/>
- <https://www.americanexpress.com/en-us/credit-cards/credit-intel/american-express-points-value/>

## 14. American Express Platinum Card

- **Identity:** American Express / American Express / Membership Rewards
- **Base:** 1 pts/$; annual fee $895 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Global Lounge Collection, hotel credits, travel protections subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Flight cap shared across direct and portal bookings using one rule. Prepaid hotel bonus separate. Transfer valuations vary.

**Redemption configuration**

- Amex Travel flight redemption: 1 cents/unit (estimate) — preferred
- Eligible charge statement credit: 0.6 cents/unit (cash) — cash mode

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: travel | 5 pts/$ | Confirm: Eligible flight booked directly with airline or through Amex Travel; purchase fits remaining cap.; Cap: $500000 Calendar year; remaining unknown |
| portal: Amex Travel | 5 pts/$ | Category: travel; Confirm: Eligible prepaid hotel through Amex Travel; Priority: 2 |

**Official sources**

- <https://www.americanexpress.com/us/credit-cards/card/platinum/>
- <https://www.americanexpress.com/en-us/credit-cards/credit-intel/american-express-points-value/>

## 15. Citi Costco Anywhere Visa

- **Identity:** Citi / Visa / Costco Cash Rewards
- **Base:** 1%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** No separate annual card fee with paid Costco membership; no foreign transaction fees; protections subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Annual certificate after February statement; redeem at U.S. Costco by year end. Shared $7,000 gas/EV cap: keep both remaining amounts equal, no automatic spend tracking. Costco fuel is not eligible for 2% non-fuel rate.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| merchant: Costco Gas | 5% | Category: gas; Confirm: Eligible Costco gas; shared gas/EV annual cap, synchronize remaining with other gas rule; purchase fits remaining cap.; Shared cap ID: costco-fuel; Priority: 2; Cap: $7000 Calendar year; remaining unknown |
| category: gas | 4% | Confirm: Eligible non-Costco gas or EV; not excluded supermarket, superstore, convenience or warehouse fuel; shared annual cap, synchronize both rules; purchase fits remaining cap.; Shared cap ID: costco-fuel; Cap: $7000 Calendar year; remaining unknown |
| category: dining | 3% | Standard eligible purchases |
| category: travel | 3% | Confirm: Eligible travel including Costco Travel |
| merchant: Costco | 2% | Confirm: Eligible Costco or Costco.com non-fuel purchase |

**Official sources**

- <https://www.citi.com/credit-cards/costco-anywhere-visa-card>

## 16. Citi Strata Premier

- **Identity:** Citi / Mastercard / ThankYou Rewards
- **Base:** 1 pts/$; annual fee $95 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** $100 annual hotel benefit on qualifying bookings; no foreign transaction fees.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Redemption options include cash, gift cards and travel. Exact cash/transfer quote not confirmed; leave valuation blank.

**Redemption configuration**

No sufficiently established fixed value entered; monetary modes remain unranked until configured.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: Citi Travel | 10 pts/$ | Category: travel; Confirm: Eligible hotel, rental car or attraction booked on Citi Travel; not airfare |
| category: travel | 3 pts/$ | Confirm: Eligible air travel or other hotel purchase |
| category: dining | 3 pts/$ | Standard eligible purchases |
| category: groceries | 3 pts/$ | Confirm: Eligible supermarket; excludes warehouse clubs and superstores |
| category: gas | 3 pts/$ | Confirm: Eligible gas station or EV charging as defined by issuer |

**Official sources**

- <https://www.citi.com/credit-cards/citi-strata-premier-credit-card>
- <https://www.citi.com/credit-cards/money-management/citi-thankyou-rewards-faqs>

## 17. Bank of America Unlimited Cash Rewards

- **Identity:** Bank of America / not specified / Cash Rewards
- **Base:** 1.5%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** No annual fee; cash redemption and account security features.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. BofA Rewards relationship bonus not assumed; edit rates only after confirming account tier.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| category: other | Not applied | REFERENCE ONLY: Account-specific BofA Rewards tier enhancement applies across eligible purchases; exact tier and rate not assumed. Manually edit standard rates after verifying account terms. |

**Official sources**

- <https://www.bankofamerica.com/credit-cards/products/unlimited-cash-back-credit-card/>
- <https://www.bankofamerica.com/bofa-rewards/increasing-bofa-rewards-with-credit-cards/>

## 18. Bank of America Travel Rewards

- **Identity:** Bank of America / not specified / Travel Rewards
- **Base:** 1.5 pts/$; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** No annual or foreign transaction fees.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. BofA Rewards enhancements not assumed. Cash redemption rate not verified for this template.

**Redemption configuration**

- Eligible travel/dining statement credit: 1 cents/unit (estimate) — preferred

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| portal: BofA Travel | 3 pts/$ | Category: travel; Confirm: Eligible BofA Travel Center booking; confirm product-specific terms |
| category: other | Not applied | REFERENCE ONLY: Account-specific BofA Rewards tier enhancement applies across eligible purchases; exact tier and rate not assumed. Manually edit standard rates after verifying account terms. |

**Official sources**

- <https://www.bankofamerica.com/credit-cards/products/travel-rewards-credit-card/>
- <https://www.bankofamerica.com/credit-cards/cash-back-credit-cards/>
- <https://www.bankofamerica.com/bofa-rewards/increasing-bofa-rewards-with-credit-cards/>

## 19. Discover it Miles

- **Identity:** Discover / Discover / Discover Miles
- **Base:** 1.5 mi/$; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** No annual fee; cash or travel redemption.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Introductory Miles Match excluded.

**Redemption configuration**

- Cash redemption: 1 cents/unit (cash) — preferred — cash mode
- Travel credit: 1 cents/unit (estimate)

**Configured rules**

No additional earning rules; base rate applies to eligible purchases.

**Official sources**

- <https://www.discover.com/credit-cards/travel/>

## 20. Apple Card

- **Identity:** Apple Card / Mastercard / Daily Cash
- **Base:** 1%; annual fee $0 (reference only).
- **Last verified:** 2026-12-09
- **Benefits:** Daily Cash, Apple Wallet account management; eligible merchant benefits subject to terms.
- **Notes:** U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Physical or virtual card number normally 1%; Apple Pay normally 2%; qualifying Apple purchases 3%; select partners require Apple Pay and additional conditions. Verify merchant terms in Wallet. Issuer label is product family; issuer transition terms may vary. Apple announced a planned Chase issuer transition in January 2026; confirm your current issuer/account terms.

**Redemption configuration**

Cash back percentage; no point valuation needed.

**Configured rules**

| Match | Total native rate | Conditions / limitations |
|---|---:|---|
| payment: Physical card | 1% | Standard eligible purchases |
| payment: Apple Pay | 2% | Standard eligible purchases |
| merchant: Apple | 3% | Confirm: Qualifying purchase directly from Apple; Priority: 2 |
| merchant: Ace Hardware | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Booking.com | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: ChargePoint | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Duane Reade | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: ExxonMobil | 3% | Payment: Apple Pay; Confirm: Qualifying U.S. Exxon or Mobil branded pump or attached convenience store purchase; Priority: 2. Matches Exxon, Mobil, Exxon Mobil and ExxonMobil. |
| merchant: Hertz | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Nike | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Uber | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Uber Eats | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |
| merchant: Walgreens | 3% | Payment: Apple Pay; Confirm: Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links; Priority: 2 |

**Official sources**

- <https://www.apple.com/apple-card/>
- <https://support.apple.com/en-us/120400>
- <https://support.apple.com/en-us/119575>
- <https://www.apple.com/newsroom/2026/01/chase-to-become-new-issuer-of-apple-card/>
