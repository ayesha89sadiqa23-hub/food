import { DeliveryOption, FaqItem, Product, ProductCategory } from '../types';

export const HERO_IMAGE = {
  url: 'https://lh3.googleusercontent.com/aida/ALJJyrC1ptopQnV1WylEbRwd3nl2q9JOtZDYggugjlQ2-tPhewXOj5CaabEaLc7muvHXfQmrp0Nri-aokwnpP74vtKZZeN5_TsqseALzjFSmpeL70szRsO3SAdWKZxmUup9H9Spq7hxNzhSXzzNxZuhMOuImnLsBJ9I9eIY_5eAtFAmfVacCdkszERO9wDG-3R6c-WeQ4Ct6FZr4_sFx5kYQsbuj4ZPXgQZT-n50YtE80biKoCa4ln6a',
  alt: 'Dark glass bottle of organic olive oil, heirloom grains, raw cacao, and fresh herbs arranged on dark charcoal slate',
};

export const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Harvests' },
  { id: 'oils-honey', label: 'Oils & Honey' },
  { id: 'grains-cacao', label: 'Grains & Cacao' },
  { id: 'spices-spreads', label: 'Spices & Spreads' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'olive-oil',
    name: 'Single-Origin Olive Oil',
    category: 'oils-honey',
    unit: '500ml',
    origin: 'Jaen Cooperative, Spain',
    price: 28.0,
    description:
      'Early-harvest Picual olives cold-pressed within four hours of picking in refillable dark glass.',
    batchTag: 'BATCH #OL-408',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDyG1-uh7maJQT5rIJMyDZsrHuTJ9er7L062d9gOlHunEX45E0DuZ-uch74wVyLNsaRsUTEFBBLscDYXN-9147fsETs7mll3MJFieaCq3xnpoFg9Zpy839fLFGOY4rA0XFbg6Gxi_b31_VSog2AETd2yUsqgNvvI2BjLccBU8blN8pNM5La3iRdEd7Ul3V1wbe5jZqfxAQxUjCrY-3wsSC9oroc5zsFLezR7O84izgEtm24qRysIHaZWWQD',
    imageAlt: 'Dark amber glass bottle of cold-pressed olive oil beside an olive branch',
    harvestDate: 'October 2026 Early Press',
    cooperative: 'Sierra de Cazorla Smallholders (38 family groves)',
    packaging: 'UV-shielded returnable amber glass ($2.00 deposit credit on return)',
    tastingNotes: 'Green tomato leaf, crushed almond, brisk peppercorn finish',
    farmGatePercent: 82,
  },
  {
    id: 'cacao-nibs',
    name: 'Roasted Cacao Nibs',
    category: 'grains-cacao',
    unit: '300g',
    origin: 'Esmeraldas, Ecuador',
    price: 16.5,
    description:
      'Shade-grown Arriba Nacional cacao roasted over wood embers with notes of dried fig and espresso.',
    batchTag: 'DIRECT TRADE',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDe-5IGPKSOaIC0iaZLJn8kesFssk4CHPt2yQ8g53kPWgScJlGHlnCrZU2R7q9G6DVBm7-urqKPLXFWQfqe1ceHZBhC-6zhAPgq1fKxHiVGIbRlCbmKMJVqTsuVU9Mnl248VccPdKHOpDNJSY3W7DAMnC_vvo9DH2ZVooCLemZEJU8qL8xp7WLMIZW0-n7qVih5LRUL0o4iv91GhftewP3pW_XpvXTj-q45XpXPt4NpuHfVEtm8vA',
    imageAlt: 'Fair-trade roasted cacao nibs and cacao pods in a matte black ceramic bowl',
    harvestDate: 'September 2026 Canopy Harvest',
    cooperative: 'Asociación Cacao Vivo (Esmeraldas Agroforestry Collective)',
    packaging: 'Home-compostable cellulose pouch inside recycled paper sleeve',
    tastingNotes: 'Black mission fig, toasted hazelnut, dark espresso crema',
    farmGatePercent: 84,
  },
  {
    id: 'wildflower-honey',
    name: 'Raw Wildflower Honey',
    category: 'oils-honey',
    unit: '400g',
    origin: 'Alpine Meadow Apiary',
    price: 22.0,
    description:
      'Unfiltered, cold-extracted highland honey from pesticide-free pollinator sanctuaries.',
    batchTag: 'BEE-FIRST APIARY',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDR1UMJICu0g-qRn-dhqK6THBYb8raaCxoRbCqwcflHTud-5aghNKcPw5uPRIUpdiD9lW6gBmM5KnRtENCwJ-V_cwmH8JJR-I54o6gOhmdqaRr-vomcyBnsiGsQUknGADeXUTK8OnVEVtF6AG5oM34AFQ98jxGo5WJ9Va_58in_26t6RCKm0yMpfo9Jw149PLls2nkxOoBnYX3rSPXZBRtWBB7YY8ouLzrIBhK3bhjUkBCaxGzwtA',
    imageAlt: 'Raw wildflower honey in a glass jar with golden honeycomb on dark slate',
    harvestDate: 'Late Summer 2026 Extraction',
    cooperative: 'Highland Pollinator Sanctuary Network',
    packaging: 'Refillable wide-mouth flint glass jar with natural cork seal',
    tastingNotes: 'Wild thyme blossom, warm beeswax, alpine clover',
    farmGatePercent: 82,
  },
  {
    id: 'heirloom-grains',
    name: 'Heirloom Quinoa & Farro',
    category: 'grains-cacao',
    unit: '750g',
    origin: 'Sacred Valley & Umbria',
    price: 14.0,
    description:
      'Rain-fed ancient grains grown in rotational soil-restoring plots, packed in compostable linen paper.',
    batchTag: 'RAIN-FED HARVEST',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDVQD9jp2uNLXWEqqAdK__u0aEoPfwMpnkoAfwzHrPEBd4ak9uYTKM11zPxwyO3wugWQkDQACHGYilVzafbej1ag6nTbBgwKFjmsYyFJAE_V5LIcQRwwyfPbLqo4YdrP3yBuUbYT8hq-PgUsixa70PRWWK4_34dEAKHR9VKKqko6Eo5xjGW73vM_u1bccWLXvPTifsbk44tmE6rx2UJp2HGJq5gibPhLPBWS97gEjmtdyFVe4wAgTPy',
    imageAlt: 'Heirloom red quinoa and farro grains in a woven linen pouch on dark wood',
    harvestDate: 'August 2026 Dry-Farmed Lot',
    cooperative: 'Andean & Umbrian Dryland Growers Alliance',
    packaging: 'Zero-plastic stitched unbleached linen-fiber kraft sack',
    tastingNotes: 'Roasted chestnut, earthy bran, firm nutty bite',
    farmGatePercent: 80,
  },
  {
    id: 'spice-trio',
    name: 'Ember Spice Trio',
    category: 'spices-spreads',
    unit: '3 × 65g',
    origin: 'La Vera & Idukki',
    price: 24.5,
    description:
      'Oak-smoked paprika, sun-cured green cardamom, and whole star anise sealed in UV-shielded jars.',
    batchTag: 'SINGLE HARVEST',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBYcrXrzZQagYLR9BEbvMib4PWtSf1oYU7zkNlydRhLb0eDnvl5njvKKrAOkzNHuZCEduyImHPGnVHGRjvsD1gS3aIvjPgYqbiY2vuPx2rjkTYqwbkpR7cWv7CllqEHyjj1VjLObVDBpuCRtepL_sbv-pg_t446Du4LVyvcZyxZhqBpq2plrC3HIRJHFnUwMxvdJ30aqfGqe-08vPjGXFZXiZ-ssc_qpbrf59_HimJ67ps7jQzIkZI',
    imageAlt: 'Smoked paprika, whole cardamom pods, and star anise in dark stoneware bowls',
    harvestDate: 'Autumn 2026 Wood-Kiln Cure',
    cooperative: 'Extremadura Smokehouse & Kerala Forest Spice Guild',
    packaging: 'Three 65g violet-glass apothecary jars with refill pouches',
    tastingNotes: 'Charred holm oak, eucalyptus-citrus cardamom, warm licorice',
    farmGatePercent: 83,
  },
  {
    id: 'stone-tahini',
    name: 'Stone-Ground Tahini',
    category: 'spices-spreads',
    unit: '340g',
    origin: 'Humera Sesame',
    price: 15.0,
    description:
      'Slowly milled heirloom sesame seeds with zero added oils, emulsifiers, or refined salt.',
    batchTag: 'STONE MILLED',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBAqmha80WpEBT8fFMkRXUNFWzn-486N0h5wi2bE2_DbbvICNJxp4DvDTq3m5Ej1Hxwa2EiPPwYvKDkO2x5indx4P6THrOW2VIQmE0bZIaMKzz-hG7wbclAm9jtWUh8qBGZjvmYoVORuYBpnVaEQ4_urnvY3Y2zOGvGTtBHeQRU55BcD5QH3gmUoCpLbiXElJ6GMfkcmVHoqjpqJ3kgypVHlHtiMeLqcLSNnHB9gS6FgDQzSridanDU',
    imageAlt: 'Stone-ground sesame tahini in a glass jar with toasted sesame seeds on dark stone',
    harvestDate: 'October 2026 Slow Granite Grind',
    cooperative: 'Tigray & Galilee Heritage Sesame Millers',
    packaging: 'Returnable thick-wall glass jar with tinplate lid',
    tastingNotes: 'Velvety toasted sesame, sweet halva undertone, clean mineral finish',
    farmGatePercent: 82,
  },
];

export const INITIAL_BASKET = [
  {
    id: 'olive-oil',
    name: 'Single-Origin Olive Oil',
    price: 28.0,
    unit: '500ml',
    qty: 1,
  },
  {
    id: 'wildflower-honey',
    name: 'Raw Wildflower Honey',
    price: 22.0,
    unit: '400g',
    qty: 1,
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'courier',
    title: 'Carbon-Neutral Courier',
    cost: 4.5,
    costLabel: '$4.50',
    subtitle: '2–3 days · Compostable insulated liners',
  },
  {
    id: 'bike',
    title: 'Zero-Emission Local Bike',
    cost: 0,
    costLabel: 'FREE',
    subtitle: 'Same-day metro · Returnable crate',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'modify-order',
    question: 'How can I modify or cancel an online order?',
    answer:
      'Orders can be edited or cancelled free of charge within 4 hours of placement before cold-chain dispatch. Send your order number via the form beside this.',
    defaultOpen: true,
  },
  {
    id: 'payment-methods',
    question: 'What payment methods are supported?',
    answer:
      'We accept Visa, Mastercard, American Express, Apple Pay, and Direct Bank (ACH/SEPA) with zero hidden surcharges.',
  },
  {
    id: 'farm-gate-payouts',
    question: 'How do you verify ethical farm-gate payouts?',
    answer:
      'Every product carries a batch ID linked to our quarterly cooperative ledger, audited independently for living-wage compliance.',
  },
];
