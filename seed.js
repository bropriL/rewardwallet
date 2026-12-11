window.RW_SEED={schema:3,mode:"estimated",merchants:[],cards:[]};
window.RW_MERCHANTS=[['Taco Bell','dining'],['McDonald’s','dining'],['Starbucks','dining'],['Dutch Bros','dining'],['DoorDash','dining'],['Uber Eats','dining'],['Shell','gas'],['Chevron','gas'],['ARCO','gas'],['Costco Gas','gas'],['Safeway','groceries'],['Raley’s','groceries'],['Trader Joe’s','groceries'],['CVS','drugstore'],['Walgreens','drugstore'],['Costco','wholesale'],['Sam’s Club','wholesale'],['Walmart','retail'],['Target','retail'],['Best Buy','retail'],['Amazon','online'],['eBay','online'],['AMC Theatres','entertainment'],['Ticketmaster','entertainment'],['Netflix','streaming'],['Hulu','streaming'],['Lyft','transit'],['Uber','transit'],['Hotel direct','travel'],['Airline direct','travel'],['Rental car','travel'],['Cell phone bill','phone'],['Home Depot','home'],['Lowe’s','home']].map(([name,category])=>({name,category,brand:name==='Costco Gas'?'Costco':name}));

// v0.4.1 merchant directory expansion: 200 additional offline search entries.
window.RW_MERCHANTS.push(...[
  // dining
  ["In-N-Out Burger","dining"],
  ["Jack in the Box","dining"],
  ["Del Taco","dining"],
  ["Carl's Jr.","dining"],
  ["Habit Burger & Grill","dining"],
  ["Panda Express","dining"],
  ["Wienerschnitzel","dining"],
  ["El Pollo Loco","dining"],
  ["Farmer Boys","dining"],
  ["Nation's Giant Hamburgers","dining"],
  ["Super Duper Burgers","dining"],
  ["Burgers and Brew","dining"],
  ["Jimboy's Tacos","dining"],
  ["Dos Coyotes Border Cafe","dining"],
  ["Rubio's Coastal Grill","dining"],
  ["Chick-fil-A","dining"],
  ["Wendy's","dining"],
  ["Burger King","dining"],
  ["Five Guys","dining"],
  ["Shake Shack","dining"],
  ["Sonic Drive-In","dining"],
  ["Dairy Queen","dining"],
  ["KFC","dining"],
  ["Popeyes","dining"],
  ["Raising Cane's","dining"],
  ["Wingstop","dining"],
  ["Buffalo Wild Wings","dining"],
  ["Church's Texas Chicken","dining"],
  ["Chipotle","dining"],
  ["QDOBA","dining"],
  ["Subway","dining"],
  ["Jersey Mike's Subs","dining"],
  ["Jimmy John's","dining"],
  ["Firehouse Subs","dining"],
  ["Panera Bread","dining"],
  ["Ike's Love & Sandwiches","dining"],
  ["TOGO'S","dining"],
  ["Mendocino Farms","dining"],
  ["Round Table Pizza","dining"],
  ["Mountain Mike's Pizza","dining"],
  ["Pizza Guys","dining"],
  ["Domino's","dining"],
  ["Little Caesars","dining"],
  ["Pizza Hut","dining"],
  ["Papa Johns","dining"],
  ["MOD Pizza","dining"],
  ["Blaze Pizza","dining"],
  ["California Pizza Kitchen","dining"],
  ["Chili's","dining"],
  ["Applebee's","dining"],
  ["BJ's Restaurant & Brewhouse","dining"],
  ["Olive Garden","dining"],
  ["The Cheesecake Factory","dining"],
  ["Black Bear Diner","dining"],
  ["Denny's","dining"],
  ["IHOP","dining"],
  ["Red Robin","dining"],
  ["Texas Roadhouse","dining"],
  ["Outback Steakhouse","dining"],
  ["The Old Spaghetti Factory","dining"],
  ["Peet's Coffee","dining"],
  ["Philz Coffee","dining"],
  ["The Coffee Bean & Tea Leaf","dining"],
  ["Dunkin'","dining"],
  ["Baskin-Robbins","dining"],
  // gas
  ["76","gas"],
  ["Valero","gas"],
  ["Rotten Robbie","gas"],
  ["Quik Stop","gas"],
  ["Aisle 1","gas"],
  ["Sinclair","gas"],
  ["Speedway","gas"],
  ["Texaco","gas"],
  ["Phillips 66","gas"],
  ["United Oil","gas"],
  ["BP","gas"],
  ["7-Eleven Fuel","gas"],
  ["Maverik","gas"],
  ["Pilot Travel Centers","gas"],
  ["Flying J","gas"],
  ["Love's Travel Stops","gas"],
  ["Safeway Fuel Station","gas"],
  ["Sam's Club Fuel","gas"],
  ["Walmart Fuel","gas"],
  ["ChargePoint","gas"],
  ["Tesla Supercharger","gas"],
  ["EVgo","gas"],
  ["Electrify America","gas"],
  ["EV Connect","gas"],
  // groceries
  ["Save Mart","groceries"],
  ["FoodMaxx","groceries"],
  ["Lucky Supermarkets","groceries"],
  ["Bel Air","groceries"],
  ["Nob Hill Foods","groceries"],
  ["Nugget Markets","groceries"],
  ["WinCo Foods","groceries"],
  ["Grocery Outlet","groceries"],
  ["Sprouts Farmers Market","groceries"],
  ["ALDI","groceries"],
  ["Albertsons","groceries"],
  ["Vons","groceries"],
  ["Pavilions","groceries"],
  ["Ralphs","groceries"],
  ["Stater Bros. Markets","groceries"],
  ["Smart & Final","groceries"],
  ["Food 4 Less","groceries"],
  ["Foods Co","groceries"],
  ["Cardenas Markets","groceries"],
  ["Vallarta Supermarkets","groceries"],
  ["Northgate Market","groceries"],
  ["El Super","groceries"],
  ["99 Ranch Market","groceries"],
  ["H Mart","groceries"],
  ["KP International Market","groceries"],
  ["Bristol Farms","groceries"],
  ["Gelson's","groceries"],
  // drugstore
  ["Duane Reade","drugstore"],
  ["Good Neighbor Pharmacy","drugstore"],
  ["Health Mart","drugstore"],
  ["The Medicine Shoppe","drugstore"],
  ["Capsule","drugstore"],
  // travel
  ["Southwest Airlines","travel"],
  ["Delta Air Lines","travel"],
  ["United Airlines","travel"],
  ["American Airlines","travel"],
  ["Alaska Airlines","travel"],
  ["JetBlue","travel"],
  ["Hawaiian Airlines","travel"],
  ["Hilton","travel"],
  ["Marriott","travel"],
  ["Hyatt","travel"],
  ["IHG Hotels & Resorts","travel"],
  ["Wyndham","travel"],
  ["Best Western","travel"],
  ["Airbnb","travel"],
  ["Vrbo","travel"],
  ["Hertz","travel"],
  ["Enterprise Rent-A-Car","travel"],
  ["Booking.com","travel"],
  // entertainment
  ["Cinemark","entertainment"],
  ["Regal Cinemas","entertainment"],
  ["Dave & Buster's","entertainment"],
  ["Fandango","entertainment"],
  ["Disneyland","entertainment"],
  ["Universal Studios Hollywood","entertainment"],
  ["Six Flags","entertainment"],
  ["Topgolf","entertainment"],
  ["Live Nation","entertainment"],
  ["StubHub","entertainment"],
  // online
  ["Etsy","online"],
  ["Chewy","online"],
  ["Temu","online"],
  ["AliExpress","online"],
  ["SHEIN","online"],
  ["Newegg","online"],
  ["Wayfair","online"],
  ["StockX","online"],
  ["Poshmark","online"],
  ["Mercari","online"],
  // retail
  ["Apple","retail"],
  ["Ross Dress for Less","retail"],
  ["Marshalls","retail"],
  ["TJ Maxx","retail"],
  ["Kohl's","retail"],
  ["Macy's","retail"],
  ["REI","retail"],
  ["IKEA","retail"],
  ["Nordstrom","retail"],
  ["Old Navy","retail"],
  ["Gap","retail"],
  ["H&M","retail"],
  ["Dick's Sporting Goods","retail"],
  ["Petco","retail"],
  ["PetSmart","retail"],
  // wholesale
  ["BJ's Wholesale Club","wholesale"],
  ["US Foods CHEF'STORE","wholesale"],
  ["Restaurant Depot","wholesale"],
  // streaming
  ["Disney+","streaming"],
  ["HBO Max","streaming"],
  ["YouTube Premium","streaming"],
  ["Spotify","streaming"],
  ["Apple Music","streaming"],
  ["Apple TV+","streaming"],
  ["Paramount+","streaming"],
  ["Peacock","streaming"],
  // transit
  ["SacRT","transit"],
  ["BART","transit"],
  ["Caltrain","transit"],
  ["LA Metro","transit"],
  ["Muni","transit"],
  // phone
  ["AT&T","phone"],
  ["Verizon","phone"],
  ["T-Mobile","phone"],
  ["Cricket Wireless","phone"],
  ["Mint Mobile","phone"],
  // home
  ["Ace Hardware","home"],
  ["Harbor Freight","home"],
  ["Tractor Supply Co.","home"],
  ["True Value","home"],
  ["Floor & Decor","home"]
].map(([name,category])=>({name,category,brand:name})));

// Public, offline M4 template catalog. Never loaded into the active wallet automatically.
window.RW_TEMPLATES=[
  {
    "id": "chase-fu",
    "templateId": "chase-fu",
    "name": "Chase Freedom Unlimited",
    "issuer": "Chase",
    "network": "Visa",
    "program": "Ultimate Rewards",
    "unit": "points",
    "base": 1.5,
    "annualFee": 0,
    "source": "https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited",
    "sourceRefs": "https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "drugstore",
        "rate": 3,
        "id": "r2"
      },
      {
        "kind": "portal",
        "target": "Chase Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "",
        "id": "r3"
      },
      {
        "kind": "merchant",
        "target": "Lyft",
        "rate": 2,
        "category": "transit",
        "channel": "direct",
        "end": "2027-09-30",
        "qualifier": "Qualifying Lyft app ride, not excluded products or fees",
        "id": "r4"
      }
    ],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "Purchase and travel protections; see issuer terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Cash-back marketing rates are earned as Ultimate Rewards points. Lyft promotion ends September 30, 2027."
  },
  {
    "id": "chase-sp",
    "templateId": "chase-sp",
    "name": "Chase Sapphire Preferred",
    "issuer": "Chase",
    "network": "Visa",
    "program": "Ultimate Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 95,
    "source": "https://creditcards.chase.com/rewards-credit-cards/sapphire/preferred",
    "sourceRefs": "https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works\nhttps://media.chase.com/news/Meet-the-New-Chase-Sapphire-Preferred\nhttps://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Chase Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible travel purchase, not a non-earning credit-covered amount",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 3,
        "qualifier": "Eligible gas station or EV charging as defined by issuer",
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "streaming",
        "rate": 3,
        "qualifier": "Eligible streaming provider listed by issuer",
        "id": "r4"
      },
      {
        "kind": "category",
        "target": "groceries",
        "rate": 3,
        "channel": "online",
        "qualifier": "Eligible online grocery order; excludes Target, Walmart and wholesale clubs",
        "id": "r5"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 2,
        "qualifier": "Eligible travel purchase, not a non-earning credit-covered amount",
        "id": "r6"
      },
      {
        "kind": "merchant",
        "target": "Airbnb",
        "rate": 3,
        "category": "travel",
        "qualifier": "Eligible vacation home at qualifying brand; not credit-covered",
        "id": "r7"
      },
      {
        "kind": "merchant",
        "target": "Vrbo",
        "rate": 3,
        "category": "travel",
        "qualifier": "Eligible vacation home at qualifying brand; not credit-covered",
        "id": "r8"
      },
      {
        "kind": "merchant",
        "target": "Lyft",
        "rate": 5,
        "category": "transit",
        "channel": "direct",
        "end": "2027-09-30",
        "qualifier": "Qualifying Lyft app ride, not excluded products or fees",
        "id": "r9"
      },
      {
        "id": "peloton-2027",
        "kind": "merchant",
        "target": "Peloton",
        "rate": 5,
        "channel": "direct",
        "start": "2025-04-01",
        "end": "2027-12-31",
        "cap": 5000,
        "remaining": null,
        "capPeriod": "Promotion total",
        "qualifier": "Qualifying U.S. equipment/accessories directly from Peloton over $150, excluding HSA/FSA checkout; purchase fits remaining promotion cap"
      },
      {
        "id": "credit-exclusion",
        "kind": "category",
        "target": "travel",
        "rate": 0,
        "priority": 100,
        "qualifier": "This entire purchase qualifies for the $100 Chase Travel hotel credit"
      }
    ],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "Travel and purchase coverage, $100 Chase Travel hotel credit, partner benefits subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. June 15, 2026 refresh reflected. Credit-covered hotel purchases earn no points; exclude them from lookup. Points Boost and transfers vary; not modeled. Other eligible vacation-home brands may need manual rules."
  },
  {
    "id": "chase-sr",
    "templateId": "chase-sr",
    "name": "Chase Sapphire Reserve",
    "issuer": "Chase",
    "network": "Visa",
    "program": "Ultimate Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 795,
    "source": "https://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
    "sourceRefs": "https://www.chase.com/personal/credit-cards/education/basics/how-chase-ultimate-rewards-works\nhttps://creditcards.chase.com/rewards-credit-cards/sapphire/reserve",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Chase Travel",
        "rate": 8,
        "category": "travel",
        "qualifier": "Eligible Chase Travel booking; exclude credit-covered purchases and excluded agencies",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 4,
        "channel": "direct",
        "qualifier": "Flight booked directly with airline or hotel booked directly; no credit-covered amount",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r3"
      },
      {
        "id": "lyft-2027",
        "kind": "merchant",
        "target": "Lyft",
        "rate": 5,
        "category": "transit",
        "channel": "direct",
        "end": "2027-09-30",
        "qualifier": "Qualifying Lyft app ride, not excluded products or fees"
      },
      {
        "id": "peloton-2027",
        "kind": "merchant",
        "target": "Peloton",
        "rate": 10,
        "channel": "direct",
        "start": "2025-04-01",
        "end": "2027-12-31",
        "cap": 5000,
        "remaining": null,
        "capPeriod": "Promotion total",
        "qualifier": "Qualifying U.S. equipment/accessories directly from Peloton over $150, excluding HSA/FSA checkout; purchase fits remaining promotion cap"
      },
      {
        "id": "credit-exclusion",
        "kind": "category",
        "target": "travel",
        "rate": 0,
        "priority": 100,
        "qualifier": "This entire purchase qualifies for the travel credit or The Edit credit"
      }
    ],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "Travel credit, The Edit credit, travel and lounge benefits subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Purchases qualifying for $300 travel credit or The Edit credit earn zero points. Exclude such amounts from lookup. Variable Points Boost and transfers not valued."
  },
  {
    "id": "chase-prime",
    "templateId": "chase-prime",
    "name": "Chase Prime Visa",
    "issuer": "Chase",
    "network": "Visa",
    "program": "Amazon Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 0,
    "source": "https://creditcards.chase.com/cash-back-credit-cards/amazon-prime-rewards",
    "sourceRefs": "https://digprjsurvey.amazon.com/csad/help/node/GGLVZAP2LJJYRHWQ",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "merchant",
        "target": "Amazon",
        "rate": 5,
        "qualifier": "Eligible Prime membership and qualifying purchase directly from listed merchant",
        "priority": 2,
        "id": "r1",
        "exclusiveGroup": "prime-Amazon"
      },
      {
        "kind": "merchant",
        "target": "Prime Video",
        "rate": 5,
        "qualifier": "Eligible Prime membership and qualifying purchase directly from listed merchant",
        "priority": 2,
        "id": "r2",
        "exclusiveGroup": "prime-Prime Video"
      },
      {
        "kind": "merchant",
        "target": "Whole Foods Market",
        "rate": 5,
        "qualifier": "Eligible Prime membership and qualifying purchase directly from listed merchant",
        "priority": 2,
        "id": "r3",
        "exclusiveGroup": "prime-Whole Foods Market"
      },
      {
        "kind": "portal",
        "target": "Chase Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible Prime membership",
        "id": "r4",
        "priority": 2,
        "exclusiveGroup": "prime-Chase Travel"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 2,
        "qualifier": "Eligible gas station; EV charging not assumed",
        "id": "r5"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 2,
        "id": "r6"
      },
      {
        "kind": "category",
        "target": "transit",
        "rate": 2,
        "qualifier": "Eligible local transit, commuting or rideshare",
        "id": "r7"
      },
      {
        "kind": "merchant",
        "target": "Amazon",
        "rate": 3,
        "qualifier": "No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase",
        "priority": 1,
        "id": "r1-nonprime",
        "exclusiveGroup": "prime-Amazon"
      },
      {
        "kind": "merchant",
        "target": "Prime Video",
        "rate": 3,
        "qualifier": "No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase",
        "priority": 1,
        "id": "r2-nonprime",
        "exclusiveGroup": "prime-Prime Video"
      },
      {
        "kind": "merchant",
        "target": "Whole Foods Market",
        "rate": 3,
        "qualifier": "No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase",
        "priority": 1,
        "id": "r3-nonprime",
        "exclusiveGroup": "prime-Whole Foods Market"
      },
      {
        "kind": "portal",
        "target": "Chase Travel",
        "rate": 3,
        "category": "travel",
        "qualifier": "No eligible Prime membership; otherwise qualifying Amazon/Whole Foods/Chase Travel purchase",
        "id": "r4-nonprime",
        "priority": 1,
        "exclusiveGroup": "prime-Chase Travel"
      }
    ],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "No annual card fee; eligible Prime membership required for elevated rate.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. If Prime lapses eligible 5% categories may earn 3%; confirm applicable non-Prime purchase condition. Personalized or delivery bonuses excluded. Membership not assumed."
  },
  {
    "id": "wf-active",
    "templateId": "wf-active",
    "name": "Wells Fargo Active Cash",
    "issuer": "Wells Fargo",
    "network": "Visa",
    "program": "Wells Fargo Rewards",
    "unit": "cash",
    "base": 2,
    "annualFee": 0,
    "source": "https://creditcards.wellsfargo.com/active-cash-credit-card/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Cell phone coverage, rental damage waiver and travel assistance subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. "
  },
  {
    "id": "wf-autograph",
    "templateId": "wf-autograph",
    "name": "Wells Fargo Autograph",
    "issuer": "Wells Fargo",
    "network": "Visa",
    "program": "Wells Fargo Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 0,
    "source": "https://creditcards.wellsfargo.com/autograph-visa-credit-card/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 3,
        "qualifier": "Eligible travel per issuer",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 3,
        "qualifier": "Eligible gas station or EV charging as defined by issuer",
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "transit",
        "rate": 3,
        "qualifier": "Eligible transit, parking, tolls or rideshare",
        "id": "r4"
      },
      {
        "kind": "category",
        "target": "streaming",
        "rate": 3,
        "qualifier": "Eligible streaming provider listed by issuer",
        "id": "r5"
      },
      {
        "kind": "category",
        "target": "phone",
        "rate": 3,
        "qualifier": "Eligible landline or cell phone plan",
        "id": "r6"
      }
    ],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "Travel and phone benefits subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Cash rate based on issuer’s stated cash conversion."
  },
  {
    "id": "co-qs",
    "templateId": "co-qs",
    "name": "Capital One Quicksilver",
    "issuer": "Capital One",
    "network": "",
    "program": "Capital One Rewards",
    "unit": "cash",
    "base": 1.5,
    "annualFee": 0,
    "source": "https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Capital One Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel",
        "id": "r1"
      },
      {
        "kind": "portal",
        "target": "Capital One Entertainment",
        "rate": 5,
        "category": "entertainment",
        "qualifier": "Eligible ticket purchased directly through Capital One Entertainment",
        "id": "r2"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Issuer travel and entertainment access; see terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Portal bonus requires qualifying booking type."
  },
  {
    "id": "co-savor",
    "templateId": "co-savor",
    "name": "Capital One Savor",
    "issuer": "Capital One",
    "network": "",
    "program": "Capital One Rewards",
    "unit": "cash",
    "base": 1,
    "annualFee": 0,
    "source": "https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Capital One Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel",
        "id": "r1"
      },
      {
        "kind": "portal",
        "target": "Capital One Entertainment",
        "rate": 8,
        "category": "entertainment",
        "qualifier": "Eligible ticket purchased directly through Capital One Entertainment",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "groceries",
        "rate": 3,
        "qualifier": "Eligible supermarket; excludes warehouse clubs and superstores",
        "id": "r4"
      },
      {
        "kind": "category",
        "target": "entertainment",
        "rate": 3,
        "qualifier": "Eligible entertainment category",
        "id": "r5"
      },
      {
        "kind": "category",
        "target": "streaming",
        "rate": 3,
        "qualifier": "Eligible streaming provider listed by issuer",
        "id": "r6"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Issuer travel and entertainment access; see terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Portal bonus requires qualifying booking type."
  },
  {
    "id": "co-venture",
    "templateId": "co-venture",
    "name": "Capital One Venture Rewards",
    "issuer": "Capital One",
    "network": "",
    "program": "Capital One Rewards",
    "unit": "miles",
    "base": 2,
    "annualFee": 95,
    "source": "https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/",
    "sourceRefs": "https://www.capitalone.com/learn-grow/money-management/ways-to-redeem-venture-miles/\nhttps://www.capitalone.com/credit-cards/venture/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Capital One Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible hotel, vacation rental, rental car or activity booked through Capital One Travel",
        "id": "r1"
      },
      {
        "kind": "portal",
        "target": "Capital One Entertainment",
        "rate": 5,
        "category": "entertainment",
        "qualifier": "Eligible ticket purchased directly through Capital One Entertainment",
        "id": "r2"
      }
    ],
    "methods": [
      {
        "id": "m-travel",
        "name": "Eligible travel redemption",
        "value": 1,
        "type": "estimate"
      }
    ],
    "preferred": "m-travel",
    "cashMethod": "",
    "benefits": "Issuer travel and entertainment access; see terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Travel credits, if applicable, are not ordinary rewards. Travel estimate: 1 cent per mile based on issuer travel illustration (52,800 miles = $528). Cash and transfer values not configured; confirm actual quote in your account. Capital One’s product page and general guide differ in how explicitly they list activities; confirm activity eligibility before selecting the bonus."
  },
  {
    "id": "co-vx",
    "templateId": "co-vx",
    "name": "Capital One Venture X",
    "issuer": "Capital One",
    "network": "",
    "program": "Capital One Rewards",
    "unit": "miles",
    "base": 2,
    "annualFee": 395,
    "source": "https://www.capitalone.com/learn-grow/money-management/capital-one-credit-cards/",
    "sourceRefs": "https://www.capitalone.com/learn-grow/money-management/ways-to-redeem-venture-miles/\nhttps://www.capitalone.com/credit-cards/venture-x/\nhttps://www.capitalone.com/credit-cards/venture-x/?oC=0bQ0noocw8&target_id=kwd-1430848566710",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Capital One Travel",
        "rate": 10,
        "category": "travel",
        "qualifier": "Eligible hotel or rental car booking; not credit-covered",
        "priority": 2,
        "id": "r1",
        "exclusiveGroup": "travel-booking-type"
      },
      {
        "kind": "portal",
        "target": "Capital One Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible flight, vacation rental or activity; not credit-covered",
        "priority": 1,
        "id": "r2",
        "exclusiveGroup": "travel-booking-type"
      },
      {
        "kind": "portal",
        "target": "Capital One Entertainment",
        "rate": 5,
        "category": "entertainment",
        "qualifier": "Eligible ticket purchased directly through Capital One Entertainment",
        "id": "r3"
      }
    ],
    "methods": [
      {
        "id": "travel-value",
        "name": "Travel redemption (issuer reference)",
        "type": "estimate",
        "value": 1
      }
    ],
    "preferred": "travel-value",
    "cashMethod": "",
    "benefits": "Annual travel credit, anniversary miles and lounge benefits subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Standard excellent-credit product, not secured/student/One variants. Travel credits, if applicable, are not ordinary rewards. Travel value 1 cent/mile from issuer anniversary-mile example; cash and transfer values not configured. Confirm activity eligibility against account terms; public product summary does not list every booking subtype."
  },
  {
    "id": "amex-bce",
    "templateId": "amex-bce",
    "name": "American Express Blue Cash Everyday",
    "issuer": "American Express",
    "network": "American Express",
    "program": "Reward Dollars",
    "unit": "cash",
    "base": 1,
    "annualFee": 0,
    "source": "https://www.americanexpress.com/us/credit-cards/offers/cash-back-cards/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "groceries",
        "rate": 3,
        "cap": 6000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "online",
        "rate": 3,
        "cap": 6000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "Eligible U.S. online retail purchase; purchase fits remaining cap.",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 3,
        "cap": 6000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "U.S. gas station purchase (not EV charging or excluded retailer); purchase fits remaining cap.",
        "id": "r3"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Eligible statement credits and Amex Offers subject to enrollment and terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Separate $6,000 annual caps per bonus category; 1% thereafter. Reward Dollars redeemable for statement credit."
  },
  {
    "id": "amex-bcp",
    "templateId": "amex-bcp",
    "name": "American Express Blue Cash Preferred",
    "issuer": "American Express",
    "network": "American Express",
    "program": "Reward Dollars",
    "unit": "cash",
    "base": 1,
    "annualFee": 95,
    "source": "https://www.americanexpress.com/us/credit-cards/offers/cash-back-cards/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "groceries",
        "rate": 6,
        "cap": 6000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "streaming",
        "rate": 6,
        "qualifier": "Select U.S. streaming subscriptions",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 3,
        "qualifier": "U.S. gas station purchase (not EV charging or excluded retailer)",
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "transit",
        "rate": 3,
        "qualifier": "Eligible transit including trains, buses, taxis, tolls; not airfare",
        "id": "r4"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Eligible streaming statement credits; see enrollment and terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Ongoing annual fee reference; introductory fee offers excluded. 1% after supermarket cap."
  },
  {
    "id": "amex-gold",
    "templateId": "amex-gold",
    "name": "American Express Gold Card",
    "issuer": "American Express",
    "network": "American Express",
    "program": "Membership Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 325,
    "source": "https://www.americanexpress.com/us/credit-cards/card/gold-card/",
    "sourceRefs": "https://www.americanexpress.com/en-us/credit-cards/credit-intel/american-express-points-value/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "dining",
        "rate": 4,
        "cap": 50000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "Eligible restaurant worldwide; purchase fits remaining cap.",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "groceries",
        "rate": 4,
        "cap": 25000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "U.S. supermarket; not warehouse club or superstore; purchase fits remaining cap.",
        "id": "r2"
      },
      {
        "kind": "portal",
        "target": "Amex Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Prepaid hotel through Amex Travel",
        "priority": 3,
        "id": "r3",
        "exclusiveGroup": "travel-booking-type"
      },
      {
        "kind": "portal",
        "target": "Amex Travel",
        "rate": 3,
        "category": "travel",
        "qualifier": "Eligible flight through Amex Travel",
        "priority": 2,
        "id": "r4",
        "exclusiveGroup": "travel-booking-type"
      },
      {
        "kind": "portal",
        "target": "Amex Travel",
        "rate": 2,
        "category": "travel",
        "qualifier": "Prepaid rental car or qualifying paid cruise through Amex Travel",
        "priority": 1,
        "id": "r5",
        "exclusiveGroup": "travel-booking-type"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 3,
        "channel": "direct",
        "qualifier": "Flight booked directly with airline",
        "id": "r6"
      }
    ],
    "methods": [
      {
        "id": "m-1-estimate",
        "name": "Amex Travel flight redemption",
        "value": 1,
        "type": "estimate"
      },
      {
        "id": "m-0.6-cash",
        "name": "Eligible charge statement credit",
        "value": 0.6,
        "type": "cash"
      }
    ],
    "preferred": "m-1-estimate",
    "cashMethod": "m-0.6-cash",
    "benefits": "Dining and travel credits, rental coverage subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Restaurant and supermarket caps independent; 1x thereafter. Current prepaid hotel and car/cruise rates reflect issuer page. Transfer valuations vary."
  },
  {
    "id": "amex-plat",
    "templateId": "amex-plat",
    "name": "American Express Platinum Card",
    "issuer": "American Express",
    "network": "American Express",
    "program": "Membership Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 895,
    "source": "https://www.americanexpress.com/us/credit-cards/card/platinum/",
    "sourceRefs": "https://www.americanexpress.com/en-us/credit-cards/credit-intel/american-express-points-value/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "category",
        "target": "travel",
        "rate": 5,
        "cap": 500000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "Eligible flight booked directly with airline or through Amex Travel; purchase fits remaining cap.",
        "id": "r1"
      },
      {
        "kind": "portal",
        "target": "Amex Travel",
        "rate": 5,
        "category": "travel",
        "qualifier": "Eligible prepaid hotel through Amex Travel",
        "priority": 2,
        "id": "r2"
      }
    ],
    "methods": [
      {
        "id": "m-1-estimate",
        "name": "Amex Travel flight redemption",
        "value": 1,
        "type": "estimate"
      },
      {
        "id": "m-0.6-cash",
        "name": "Eligible charge statement credit",
        "value": 0.6,
        "type": "cash"
      }
    ],
    "preferred": "m-1-estimate",
    "cashMethod": "m-0.6-cash",
    "benefits": "Global Lounge Collection, hotel credits, travel protections subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Flight cap shared across direct and portal bookings using one rule. Prepaid hotel bonus separate. Transfer valuations vary."
  },
  {
    "id": "citi-costco",
    "templateId": "citi-costco",
    "name": "Citi Costco Anywhere Visa",
    "issuer": "Citi",
    "network": "Visa",
    "program": "Costco Cash Rewards",
    "unit": "cash",
    "base": 1,
    "annualFee": 0,
    "source": "https://www.citi.com/credit-cards/costco-anywhere-visa-card",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "merchant",
        "target": "Costco Gas",
        "rate": 5,
        "category": "gas",
        "priority": 2,
        "cap": 7000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "Eligible Costco gas; shared gas/EV annual cap, synchronize remaining with other gas rule; purchase fits remaining cap.",
        "id": "r1",
        "sharedCap": "costco-fuel"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 4,
        "cap": 7000,
        "remaining": null,
        "capPeriod": "Calendar year",
        "qualifier": "Eligible non-Costco gas or EV; not excluded supermarket, superstore, convenience or warehouse fuel; shared annual cap, synchronize both rules; purchase fits remaining cap.",
        "id": "r2",
        "sharedCap": "costco-fuel"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 3,
        "qualifier": "Eligible travel including Costco Travel",
        "id": "r4"
      },
      {
        "kind": "merchant",
        "target": "Costco",
        "rate": 2,
        "qualifier": "Eligible Costco or Costco.com non-fuel purchase",
        "id": "r5"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "No separate annual card fee with paid Costco membership; no foreign transaction fees; protections subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Annual certificate after February statement; redeem at U.S. Costco by year end. Shared $7,000 gas/EV cap: keep both remaining amounts equal, no automatic spend tracking. Costco fuel is not eligible for 2% non-fuel rate."
  },
  {
    "id": "citi-strata",
    "templateId": "citi-strata",
    "name": "Citi Strata Premier",
    "issuer": "Citi",
    "network": "Mastercard",
    "program": "ThankYou Rewards",
    "unit": "points",
    "base": 1,
    "annualFee": 95,
    "source": "https://www.citi.com/credit-cards/citi-strata-premier-credit-card",
    "sourceRefs": "https://www.citi.com/credit-cards/money-management/citi-thankyou-rewards-faqs",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "Citi Travel",
        "rate": 10,
        "category": "travel",
        "qualifier": "Eligible hotel, rental car or attraction booked on Citi Travel; not airfare",
        "id": "r1"
      },
      {
        "kind": "category",
        "target": "travel",
        "rate": 3,
        "qualifier": "Eligible air travel or other hotel purchase",
        "id": "r2"
      },
      {
        "kind": "category",
        "target": "dining",
        "rate": 3,
        "id": "r3"
      },
      {
        "kind": "category",
        "target": "groceries",
        "rate": 3,
        "qualifier": "Eligible supermarket; excludes warehouse clubs and superstores",
        "id": "r4"
      },
      {
        "kind": "category",
        "target": "gas",
        "rate": 3,
        "qualifier": "Eligible gas station or EV charging as defined by issuer",
        "id": "r5"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "$100 annual hotel benefit on qualifying bookings; no foreign transaction fees.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Redemption options include cash, gift cards and travel. Exact cash/transfer quote not confirmed; leave valuation blank."
  },
  {
    "id": "boa-ucr",
    "templateId": "boa-ucr",
    "name": "Bank of America Unlimited Cash Rewards",
    "issuer": "Bank of America",
    "network": "",
    "program": "Cash Rewards",
    "unit": "cash",
    "base": 1.5,
    "annualFee": 0,
    "source": "https://www.bankofamerica.com/credit-cards/products/unlimited-cash-back-credit-card/",
    "sourceRefs": "https://www.bankofamerica.com/bofa-rewards/increasing-bofa-rewards-with-credit-cards/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "id": "relationship-reference",
        "kind": "category",
        "target": "other",
        "rate": 0,
        "unsupportedReason": "Account-specific BofA Rewards tier enhancement applies across eligible purchases; exact tier and rate not assumed. Manually edit standard rates after verifying account terms."
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "No annual fee; cash redemption and account security features.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. BofA Rewards relationship bonus not assumed; edit rates only after confirming account tier."
  },
  {
    "id": "boa-travel",
    "templateId": "boa-travel",
    "name": "Bank of America Travel Rewards",
    "issuer": "Bank of America",
    "network": "",
    "program": "Travel Rewards",
    "unit": "points",
    "base": 1.5,
    "annualFee": 0,
    "source": "https://www.bankofamerica.com/credit-cards/products/travel-rewards-credit-card/",
    "sourceRefs": "https://www.bankofamerica.com/credit-cards/cash-back-credit-cards/\nhttps://www.bankofamerica.com/bofa-rewards/increasing-bofa-rewards-with-credit-cards/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "portal",
        "target": "BofA Travel",
        "rate": 3,
        "category": "travel",
        "qualifier": "Eligible BofA Travel Center booking; confirm product-specific terms",
        "id": "r1"
      },
      {
        "id": "relationship-reference",
        "kind": "category",
        "target": "other",
        "rate": 0,
        "unsupportedReason": "Account-specific BofA Rewards tier enhancement applies across eligible purchases; exact tier and rate not assumed. Manually edit standard rates after verifying account terms."
      }
    ],
    "methods": [
      {
        "id": "m-1-estimate",
        "name": "Eligible travel/dining statement credit",
        "value": 1,
        "type": "estimate"
      }
    ],
    "preferred": "m-1-estimate",
    "cashMethod": "",
    "benefits": "No annual or foreign transaction fees.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. BofA Rewards enhancements not assumed. Cash redemption rate not verified for this template."
  },
  {
    "id": "discover-miles",
    "templateId": "discover-miles",
    "name": "Discover it Miles",
    "issuer": "Discover",
    "network": "Discover",
    "program": "Discover Miles",
    "unit": "miles",
    "base": 1.5,
    "annualFee": 0,
    "source": "https://www.discover.com/credit-cards/travel/",
    "sourceRefs": "",
    "reviewed": "2026-12-09",
    "rules": [],
    "methods": [
      {
        "id": "m-1-cash",
        "name": "Cash redemption",
        "value": 1,
        "type": "cash"
      },
      {
        "id": "m-1-estimate",
        "name": "Travel credit",
        "value": 1,
        "type": "estimate"
      }
    ],
    "preferred": "m-1-cash",
    "cashMethod": "m-1-cash",
    "benefits": "No annual fee; cash or travel redemption.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Introductory Miles Match excluded."
  },
  {
    "id": "apple-card",
    "templateId": "apple-card",
    "name": "Apple Card",
    "issuer": "Apple Card",
    "network": "Mastercard",
    "program": "Daily Cash",
    "unit": "cash",
    "base": 1,
    "annualFee": 0,
    "source": "https://www.apple.com/apple-card/",
    "sourceRefs": "https://support.apple.com/en-us/120400\nhttps://support.apple.com/en-us/119575\nhttps://www.apple.com/newsroom/2026/01/chase-to-become-new-issuer-of-apple-card/",
    "reviewed": "2026-12-09",
    "rules": [
      {
        "kind": "payment",
        "target": "Physical card",
        "rate": 1,
        "id": "apple-physical"
      },
      {
        "kind": "payment",
        "target": "Apple Pay",
        "rate": 2,
        "id": "apple-pay"
      },
      {
        "kind": "merchant",
        "target": "Apple",
        "rate": 3,
        "priority": 2,
        "qualifier": "Qualifying purchase directly from Apple",
        "id": "r3"
      },
      {
        "kind": "merchant",
        "target": "Ace Hardware",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r4"
      },
      {
        "kind": "merchant",
        "target": "Booking.com",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r5"
      },
      {
        "kind": "merchant",
        "target": "ChargePoint",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r6"
      },
      {
        "kind": "merchant",
        "target": "Duane Reade",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r7"
      },
      {
        "kind": "merchant",
        "target": "ExxonMobil",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Qualifying U.S. Exxon or Mobil branded pump or attached convenience store purchase using Apple Pay",
        "id": "r8"
      },
      {
        "kind": "merchant",
        "target": "Hertz",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r10"
      },
      {
        "kind": "merchant",
        "target": "Nike",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r11"
      },
      {
        "kind": "merchant",
        "target": "Uber",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r12"
      },
      {
        "kind": "merchant",
        "target": "Uber Eats",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r13"
      },
      {
        "kind": "merchant",
        "target": "Walgreens",
        "rate": 3,
        "priority": 2,
        "requiredPayment": "Apple Pay",
        "qualifier": "Eligible U.S. purchase under Apple merchant-specific terms; verify exclusions and required booking links",
        "id": "r14"
      }
    ],
    "methods": [],
    "preferred": "",
    "cashMethod": "",
    "benefits": "Daily Cash, Apple Wallet account management; eligible merchant benefits subject to terms.",
    "notes": "U.S. consumer card; standard eligible net purchases only. Confirm your account terms. Physical or virtual card number normally 1%; Apple Pay normally 2%; qualifying Apple purchases 3%; select partners require Apple Pay and additional conditions. Verify merchant terms in Wallet. Issuer label is product family; issuer transition terms may vary. Apple announced a planned Chase issuer transition in January 2026; confirm your current issuer/account terms."
  }
];

// v0.4.1 M2: public standard U.S. card templates, reviewed 2026-12-10.
(()=>{
 const cats=['dining','gas','groceries','drugstore','travel','entertainment','online','retail','wholesale','streaming','transit','phone','home','other'];
 const method=(id,name,value,type='cash')=>({id,name,value,type});
 const cash=()=>[method('cash','Cash redemption',1)];
 const rule=(id,target,rate,qualifier,extra={})=>({id,kind:'category',target,rate,qualifier,...extra});
 const add=(id,name,issuer,network,program,unit,base,annualFee,source,sourceRefs,rules,methods,notes,benefits='')=>window.RW_TEMPLATES.push({id,templateId:id,name,issuer,network,program,unit,base,annualFee,source,sourceRefs,reviewed:'2026-12-10',rules,methods,preferred:methods[0]?.id||'',cashMethod:methods.find(m=>m.type==='cash')?.id||'',benefits,notes:'Standard eligible net purchases only. Verify your account terms. '+notes});
 add('citi-double','Citi Double Cash','Citi','Mastercard','ThankYou Rewards','points',1,0,'https://www.citi.com/credit-cards/citi-double-cash-credit-card','https://www.citi.com/credit-cards/credit-card-rewards/citi-double-cash-credit-card-benefits',[
  ...cats.map(k=>rule('repay-'+k,k,1,'Projection only: expect to repay this eligible purchase balance and meet Citi payment/Purchase Tracker requirements; this additional point is not earned at checkout.',{apply:'add'})),
  {id:'citi-travel',kind:'portal',target:'Citi Travel',category:'travel',rate:3,apply:'add',qualifier:'Eligible hotel, rental car or attraction booked through Citi Travel; airfare excluded.'}
 ],cash(),'1 point at purchase, 1 additional point as eligible purchase balance is repaid. Select the repayment projection only to estimate eventual earnings; no payment tracking. Eligible portal bookings add 3 points. Statement-credit redemption can affect payment rewards.','Citi Entertainment and other issuer benefits subject to terms.');
 const quarterly=(q,start,end,items)=>items.map(([k,qual])=>rule(q+'-'+k,k,5,qual+'; purchase after activation and entirely within the verified remaining quarterly cap.',{activation:'unknown',start,end,cap:1500,remaining:null,capPeriod:q+' calendar quarter',sharedCap:'discover-'+q}));
 add('discover-cash','Discover it Cash Back','Discover','Discover','Cashback Bonus','cash',1,0,'https://www.discover.com/credit-cards/cash-back/it-card/','https://www.discover.com/credit-cards/cash-back/cashback-calendar.html\nhttps://www.discovercard.com/discover/data/cashback/partners.shtml',[
  ...quarterly('2026-Q4','2026-10-01','2026-12-31',[
   ['dining','Eligible restaurant merchant under Discover Q4 2026 terms'],['entertainment','Eligible entertainment merchant under Discover Q4 2026 terms'],['phone','Eligible mobile or landline service paid online or by phone, not equipment or in-store'],['other','Eligible residential electricity, natural gas or water, or internet/cable/satellite service paid as specified by Discover; not standalone streaming or third-party payments']]),
  ...quarterly('2027-Q1','2027-01-01','2027-03-31',[
   ['groceries','Eligible grocery store under Discover Q1 2027 terms, not excluded superstores or wholesale clubs'],['home','Eligible home improvement store under Discover Q1 2027 terms'],['retail','Eligible department store under Discover Q1 2027 terms, not general retail']])
 ],[],'Q4 2026 and Q1 2027 published categories only. Activate each applicable rule after issuer activation; enter the same verified remaining $1,500 combined cap on every rule in that quarter. Confirm eligibility at lookup. Choose Other for non-phone utilities. Dates do not reset automatically; manually update future quarters. The first-year match is not included in per-purchase earnings.');
 add('usb-alt-go','U.S. Bank Altitude Go','U.S. Bank','Visa','Altitude Rewards','points',1,0,'https://www.usbank.com/credit-cards/altitude-go-visa-signature-credit-card.html','https://rewards.usbank.com/benefits/card/AltitudeGoBenefits/program-rules',[
  rule('dining','dining',4,'Eligible restaurant, takeout or delivery purchase within the current manually verified quarterly remaining cap',{cap:2000,remaining:null,capPeriod:'Calendar quarter'}),rule('grocery','groceries',2,'Eligible grocery store; excludes supercenters and wholesale clubs'),rule('fuel','gas',2,'Eligible gas station or EV charging; excludes supercenters and wholesale clubs'),rule('stream','streaming',2,'Eligible streaming provider per issuer terms')
 ],[],'Update remaining dining cap each calendar quarter; no automatic reset. Redemption value varies by method and account eligibility; configure a verified value or use Native rewards. The annual streaming credit is not included in per-purchase rates.');
 add('wf-journey','Wells Fargo Autograph Journey','Wells Fargo','Visa','Wells Fargo Rewards','points',1,95,'https://creditcards.wellsfargo.com/autograph-journey-visa-credit-card/','https://www.wellsfargo.com/rewards/\nhttps://www.nerdwallet.com/credit-cards/reviews/wells-fargo-autograph-journey',[
  rule('hotel','travel',5,'Purchase classified by issuer as hotel/motel (not merely a third-party hotel booking)',{exclusiveGroup:'travel-type'}),rule('air','travel',4,'Purchase classified by issuer as airline or air carrier',{exclusiveGroup:'travel-type'}),rule('other-travel','travel',3,'Eligible other travel, not a hotel or airline transaction',{exclusiveGroup:'travel-type'}),rule('dining','dining',3,'Eligible restaurant merchant')
 ],cash(),'Confirm one qualifying travel type; merchant category code controls rewards. Cash redemption reference 1 cent per point; verify actual redemption. Annual airline credit, transfer partners and welcome bonuses not modeled.');
 add('amex-classic-green','American Express Classic Green','American Express','American Express','Membership Rewards','points',1,150,'https://global.americanexpress.com/card-benefits/detail/earn-membership-rewards-points/amex-green','https://www.americanexpress.com/en-us/travel/terms-and-conditions/\nhttps://www.americanexpress.com/en-us/credit-cards/credit-intel/american-express-points-value/',[
  rule('travel','travel',3,'Eligible travel purchase under Classic Green terms'),rule('transit','transit',3,'Eligible transit purchase under Classic Green terms'),rule('dining','dining',3,'Eligible restaurant purchase under Classic Green terms')
 ],[method('statement','Eligible charge statement credit',0.6)],'Existing Classic Green accounts only; confirm product and annual fee. Statement credit reference 0.6 cents per point; other redemption values vary. Credits and personalized offers not modeled.');
 add('chase-rise','Chase Freedom Rise','Chase','Visa','Ultimate Rewards','points',1.5,0,'https://creditcards.chase.com/cash-back-credit-cards/freedom/rise','https://www.chase.com/personal/credit-cards/education/chase-cards/everything-to-know-about-chase-freedom-rise-starter-card',[],cash(),'1.5% equivalent when redeemed for cash at 1 cent per point.');
 add('td-double','TD Double Up','TD Bank','Visa','TD Cash Back','cash',2,0,'https://www.td.com/us/en/personal-banking/credit-cards/double-up','https://www.td.com/us/en/personal-banking/credit-cards/my-double-up-credit-card',[],[],'Unlimited 2% cash back on eligible purchases; older account terms may differ.');
 add('paypal-cashback','PayPal Cashback Mastercard','Synchrony Bank','Mastercard','PayPal Cash Rewards','cash',1.5,0,'https://www.paypal.com/us/digital-wallet/manage-money/paypal-cashback-mastercard','https://www.synchronybankterms.com/syfterms/html/PayPalCashbackRewardsTerms.htm',[{id:'paypal',kind:'payment',target:'PayPal checkout',rate:3,qualifier:'Eligible purchase through PayPal checkout using this card as funding source; not just a purchase at a merchant that accepts PayPal.'}],[],'Select PayPal checkout only when paying through PayPal with this card. Other eligible purchases earn 1.5%.');
 add('fidelity-visa','Fidelity Rewards Visa Signature','Elan Financial Services','Visa','Fidelity Rewards','points',2,0,'https://www.fidelity.com/spend-save/visa-signature-card','https://www.fidelity.com/spend-save/faqs-rewards-credit-cards',[],[method('deposit','Eligible Fidelity account deposit',1,'estimate')],'2 points per dollar; 2% reference applies only to deposits into an eligible Fidelity account. Estimated mode uses that reference; cash mode remains unranked until you configure an eligible cash redemption. Other options may differ.');
 add('navy-cash-plus','Navy Federal cashRewards Plus','Navy Federal','Visa / Mastercard','cashRewards','cash',2,0,'https://www.navyfederal.org/loans-cards/credit-cards/cash-rewards.html','https://www.navyfederal.org/about/press-releases/2024/navy-federal-credit-union-launches-new-cashrewards-plus.html',[],[],'For cashRewards Plus only, not the standard 1.5% cashRewards card. Confirm your product; credit union membership requirements apply.');
})();
