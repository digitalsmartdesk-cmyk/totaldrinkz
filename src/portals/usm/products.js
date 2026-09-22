export const CATEGORIES = [
  'Staples',
  'Beverages',
  'Snacks & Confectionery',
  'Personal Care',
  'Home & Cleaning',
]

export const TIERS = [
  { max: 10,  pct: 0   },
  { max: 20,  pct: 0.5 },
  { max: 40,  pct: 1.0 },
  { max: 101, pct: 1.5 },
]

export const PRODUCTS = [
  // ── Staples ──────────────────────────────────────────────────────────
  { id:'s1',  brandType:'established', brand:'Aashirvaad', name:'Whole Wheat Atta 10kg',       category:'Staples',               unit:'bag',      price:420, moq:4,  image:null, desc:'ITC Aashirvaad premium whole wheat flour, 10kg. #1 branded atta SKU in modern trade.' },
  { id:'s2',  brandType:'established', brand:'Fortune',    name:'Sunflower Refined Oil 5L',    category:'Staples',               unit:'can',      price:680, moq:4,  image:null, desc:'Fortune refined sunflower oil, 5L tin. Stable shelf life, ideal for bulk buyers.' },
  { id:'s3',  brandType:'established', brand:'Tata Salt',  name:'Iodised Salt 1kg',            category:'Staples',               unit:'pack',     price:24,  moq:48, image:null, desc:'Tata Salt 1kg iodised. Vacuum evaporated, highest-selling packaged salt brand in India.' },
  { id:'s4',  brandType:'established', brand:'Daawat',     name:'Premium Basmati Rice 5kg',    category:'Staples',               unit:'bag',      price:650, moq:4,  image:null, desc:'Daawat premium aged basmati rice, 5kg. Extra long grain, ideal for premium-shelf placement.' },
  { id:'s5',  brandType:'established', brand:'Patanjali',  name:'Desi Ghee 500ml',             category:'Staples',               unit:'jar',      price:295, moq:12, image:null, desc:'Patanjali pure cow desi ghee, 500ml glass jar. High sell-through in kirana and pharmacy.' },

  // ── Beverages ─────────────────────────────────────────────────────────
  { id:'b1',  brandType:'established', brand:'Nescafé',    name:'Classic Instant Coffee 100g', category:'Beverages',             unit:'jar',      price:285, moq:12, image:null, desc:'Nestlé Nescafé Classic 100g glass jar. Flagship instant-coffee SKU, strong modern-trade velocity.' },
  { id:'b2',  brandType:'established', brand:'Tata Tea',   name:'Gold Tea 500g',               category:'Beverages',             unit:'pack',     price:275, moq:12, image:null, desc:'Tata Tea Gold 500g value pack. Blended leaf + dust, consistent performer across channels.' },
  { id:'b3',  brandType:'established', brand:'Bru',        name:'Instant Coffee 200g',         category:'Beverages',             unit:'jar',      price:335, moq:12, image:null, desc:'Bru Gold 200g — HUL premium roasted coffee blend, strong South-India distribution pull.' },
  { id:'b4',  brandType:'established', brand:'Lipton',     name:'Yellow Label Tea 900g',       category:'Beverages',             unit:'pack',     price:415, moq:6,  image:null, desc:'Lipton Yellow Label loose leaf tea, 900g economy pack. Consistent throughput across kirana.' },

  // ── Snacks & Confectionery ────────────────────────────────────────────
  { id:'sn1', brandType:'established', brand:'Lay\'s',     name:'Classic Salted 26g (Box/21)', category:'Snacks & Confectionery', unit:'box',     price:315, moq:6,  image:null, desc:'Lay\'s Classic 26g, shipper of 21 packs. High-impulse chekout placement, ambient storage.' },
  { id:'sn2', brandType:'established', brand:'Parle-G',    name:'Original Glucose Biscuit 800g', category:'Snacks & Confectionery', unit:'pack',  price:85,  moq:24, image:null, desc:'Parle-G 800g family pack. India\'s highest-selling biscuit SKU by volume.' },
  { id:'sn3', brandType:'established', brand:'KitKat',     name:'4-Finger Chocolate 41.5g',    category:'Snacks & Confectionery', unit:'piece',  price:30,  moq:72, image:null, desc:'Nestlé KitKat 4-finger bar. Counter-impulse staple with consistent sell-through.' },
  { id:'sn4', brandType:'established', brand:'Hide & Seek', name:'Choco Chips 120g',           category:'Snacks & Confectionery', unit:'pack',   price:55,  moq:36, image:null, desc:'Parle Hide & Seek choco-chip cookies 120g. Premium cookie shelf, strong attachment buy.' },

  // ── Personal Care ─────────────────────────────────────────────────────
  { id:'pc1', brandType:'established', brand:'Dove',       name:'Moisturising Soap 100g (4-Pack)', category:'Personal Care',    unit:'pack',     price:180, moq:12, image:null, desc:'Dove Original 4-bar shrink pack. Premium soap shelf, strong urban-buyer pull.' },
  { id:'pc2', brandType:'established', brand:'Colgate',    name:'StrongTeeth Toothpaste 200g', category:'Personal Care',        unit:'tube',     price:88,  moq:24, image:null, desc:'Colgate StrongTeeth 200g — #1 toothpaste SKU by volume. Pharmacy and kirana staple.' },
  { id:'pc3', brandType:'established', brand:'Head & Shoulders', name:'Anti-Dandruff Shampoo 400ml', category:'Personal Care', unit:'bottle',  price:295, moq:12, image:null, desc:'H&S Classic Clean 400ml. Premium shampoo shelf, high gross-margin contribution.' },
  { id:'pc4', brandType:'established', brand:'Dettol',     name:'Original Soap 125g (4-Pack)', category:'Personal Care',        unit:'pack',     price:156, moq:12, image:null, desc:'Dettol Original 4-bar pack. Year-round hygiene-category anchor SKU.' },

  // ── Home & Cleaning ───────────────────────────────────────────────────
  { id:'hc1', brandType:'established', brand:'Vim',        name:'Dishwash Bar 300g (3-Pack)',   category:'Home & Cleaning',      unit:'pack',     price:90,  moq:24, image:null, desc:'Vim bar 3-pack, 300g each. Consistent throughput in kirana utensil-care shelf.' },
  { id:'hc2', brandType:'established', brand:'Harpic',     name:'Power Plus 500ml',             category:'Home & Cleaning',      unit:'bottle',   price:135, moq:12, image:null, desc:'Harpic Power Plus original 500ml — 10× concentrated toilet cleaner, strong pull in MT.' },
  { id:'hc3', brandType:'established', brand:'Surf Excel',  name:'Quick Wash Detergent 1kg',    category:'Home & Cleaning',      unit:'pack',     price:225, moq:12, image:null, desc:'Surf Excel Quick Wash 1kg — premium detergent, strong urban throughput.' },
  { id:'hc4', brandType:'established', brand:'Colin',      name:'Glass & Surface Cleaner 500ml', category:'Home & Cleaning',    unit:'bottle',   price:135, moq:12, image:null, desc:'Colin glass cleaner 500ml trigger spray. Fast-mover in modern trade and pharmacy adjacent.' },

  // ── Upcoming brands ───────────────────────────────────────────────────
  { id:'u1',  brandType:'upcoming', brand:'Smytten Origin', name:'Moringa Powder 200g',         category:'Staples',               unit:'pouch',    price:280, moq:12, image:null, desc:'D2C wellness brand entering B2B. Organic moringa powder, single-origin Coorg. Premium health shelf.' },
  { id:'u2',  brandType:'upcoming', brand:'The Whole Truth', name:'Peanut Butter Crunchy 325g', category:'Snacks & Confectionery', unit:'jar',     price:299, moq:12, image:null, desc:'Clean-label peanut butter, no palm oil or added sugar. Fast-growing D2C brand entering MT.' },
  { id:'u3',  brandType:'upcoming', brand:'Epigamia',       name:'Greek Yogurt Honey 90g',     category:'Snacks & Confectionery', unit:'cup',     price:60,  moq:24, image:null, desc:'Epigamia protein Greek yogurt cup. Refrigerated section, premium positioning.' },
  { id:'u4',  brandType:'upcoming', brand:'Vahdam',         name:'Himalayan Green Tea 100g',   category:'Beverages',             unit:'pack',     price:350, moq:12, image:null, desc:'Export-first premium green tea entering domestic MT channel. Strong gifting and premium placement.' },
  { id:'u5',  brandType:'upcoming', brand:'Conscious Food', name:'Organic Quinoa 500g',        category:'Staples',               unit:'pack',     price:320, moq:12, image:null, desc:'Certified organic quinoa, fair-trade sourced. Growing immunity & wellness SKU segment.' },
  { id:'u6',  brandType:'upcoming', brand:'Kapiva',         name:'Shilajit Gold Capsules 60s', category:'Personal Care',          unit:'pack',     price:699, moq:6,  image:null, desc:'Ayurvedic wellness supplement entering pharmacy-adjacent modern trade shelf.' },
  { id:'u7',  brandType:'upcoming', brand:'WOW Life Science', name:'Apple Cider Vinegar 750ml', category:'Beverages',            unit:'bottle',   price:399, moq:12, image:null, desc:'Unfiltered ACV with mother, 750ml. Health-channel anchor SKU with high repeat purchase.' },
  { id:'u8',  brandType:'upcoming', brand:'Mamaearth',      name:'Rice Water Shampoo 250ml',   category:'Personal Care',          unit:'bottle',  price:249, moq:12, image:null, desc:'Mamaearth toxin-free rice water shampoo entering MT distribution. High brand pull.' },
  { id:'u9',  brandType:'upcoming', brand:'Plum',           name:'Goodness White Clay Face Wash 100ml', category:'Personal Care', unit:'tube',    price:245, moq:12, image:null, desc:'Plum vegan face wash entering B2B. Strong Gen-Z buyer pull in urban pharmacies.' },
  { id:'u10', brandType:'upcoming', brand:'UrbanGabru',     name:'Hair Serum 50ml',            category:'Personal Care',          unit:'bottle',  price:299, moq:12, image:null, desc:'D2C men\'s grooming serum entering pharmacy and modern trade. Growing category.' },
  { id:'u11', brandType:'upcoming', brand:'Biotique',       name:'Bio Honey Water Moisturiser 120ml', category:'Personal Care',   unit:'bottle',  price:180, moq:12, image:null, desc:'Ayurvedic moisturiser, established cult brand re-entering MT distribution.' },
  { id:'u12', brandType:'upcoming', brand:'Blue Tokai',     name:'Filter Coffee Powder 250g',  category:'Beverages',             unit:'pack',     price:450, moq:12, image:null, desc:'Specialty roastery entering B2B. Single-origin South-Indian filter coffee, premium placement.' },
  { id:'u13', brandType:'upcoming', brand:'iD Fresh Food',  name:'Idli Dosa Batter 1kg',       category:'Staples',               unit:'pack',     price:75,  moq:24, image:null, desc:'iD Fresh refrigerated batter entering MT. High repeat-purchase, strong South-India pull.' },
  { id:'u14', brandType:'upcoming', brand:'Drum Food',      name:'Himalayan Pink Salt 500g',   category:'Staples',               unit:'pouch',    price:120, moq:24, image:null, desc:'Premium specialty salt entering health-food shelf. Clean-label, trace minerals.' },
  { id:'u15', brandType:'upcoming', brand:'Tasty Rituals', name:'Overnight Oats 300g',         category:'Snacks & Confectionery', unit:'jar',     price:399, moq:12, image:null, desc:'Ready-to-soak overnight oats, entering MT health shelf. Growing breakfast-segment SKU.' },
  { id:'u16', brandType:'upcoming', brand:'Minimalist',     name:'Sunscreen SPF50+ 50ml',      category:'Personal Care',          unit:'tube',    price:399, moq:12, image:null, desc:'Minimalist evidence-based skincare entering pharmacy MT. Fastest-growing skincare D2C.' },
  { id:'u17', brandType:'upcoming', brand:'Greenply',       name:'Floor Cleaner Lavender 2L',  category:'Home & Cleaning',        unit:'bottle',  price:175, moq:12, image:null, desc:'Greenply floor cleaner entering home-care shelf. Fragrance-forward, ambient storage.' },
  { id:'u18', brandType:'upcoming', brand:'Rustic Art',     name:'Organic Body Wash 300ml',    category:'Personal Care',          unit:'bottle',  price:375, moq:12, image:null, desc:'Certified organic D2C body wash entering modern trade personal care.' },
  { id:'u19', brandType:'upcoming', brand:'Sorich Organics', name:'Chia Seeds 200g',           category:'Staples',               unit:'pouch',    price:249, moq:12, image:null, desc:'Organic chia seeds, health-food aisle SKU. Growing super-food category.' },
  { id:'u20', brandType:'upcoming', brand:'Farmley',        name:'Premium Mixed Nuts 200g',    category:'Snacks & Confectionery', unit:'pack',    price:349, moq:12, image:null, desc:'California & Chile sourced mixed nuts. Premium snack shelf, high impulse buy.' },
]

export function formatINR(n) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export function getTierForPct(pct) {
  for (const t of TIERS) if (pct < t.max) return t
  return TIERS[TIERS.length - 1]
}

export function nextTierInfo(upcomingValue, totalValue) {
  const pct = totalValue > 0 ? (upcomingValue / totalValue) * 100 : 0
  const idx = TIERS.findIndex(t => pct < t.max)
  if (idx === -1 || idx >= TIERS.length - 1) return null
  const nextTier = TIERS[idx + 1]
  const targetPct = TIERS[idx].max / 100
  const denom = 1 - targetPct
  if (denom <= 0) return null
  const amount = Math.max(0, (targetPct * totalValue - upcomingValue) / denom)
  return { thresholdPct: TIERS[idx].max, nextDiscountPct: nextTier.pct, amountNeeded: amount }
}
