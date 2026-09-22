export const CATEGORIES = ['Health & Malt Drinks', 'Fruit Juices & Nectars', 'Energy Drinks']

export const TIERS = [
  { max: 10,  pct: 0   },
  { max: 20,  pct: 0.5 },
  { max: 40,  pct: 1.0 },
  { max: 101, pct: 1.5 },
]

export const PRODUCTS = [
  // ── Health & Malt Drinks (established) ──────────────────────────────
  { id:'e1',  brandType:'established', brand:'Horlicks',   name:'Classic Malt 1kg Jar',             category:'Health & Malt Drinks',   unit:'jar',       price:385,  moq:12, image:'uploads/Lite/900001.jpg', desc:'Standard 1kg classic malt jar, the flagship Horlicks SKU for modern-trade and pharma distribution. Shelf-stable, 18-month shelf life.' },
  { id:'e2',  brandType:'established', brand:'Bournvita',  name:'Chocolate 500g Jar',               category:'Health & Malt Drinks',   unit:'jar',       price:235,  moq:12, image:'uploads/Lite/900002.jpg', desc:"Cadbury Bournvita 500g chocolate flavour — India's highest-selling health-drink SKU. Tamper-evident foil seal, shelf-ready." },
  { id:'e3',  brandType:'established', brand:'Horlicks',   name:'Classic Malt 500g Jar',            category:'Health & Malt Drinks',   unit:'jar',       price:215,  moq:12, image:'uploads/Lite/900003.jpg', desc:'Compact 500g Horlicks jar for mid-shelf placement. Strong throughput in kirana, pharmacy and convenience channels.' },
  { id:'e4',  brandType:'established', brand:'Bournvita',  name:'Chocolate 500g Refill Pouch',      category:'Health & Malt Drinks',   unit:'pouch',     price:198,  moq:24, image:'uploads/Lite/900004.jpg', desc:'Economy refill pouch — priced for impulse and upgrade purchase. Pairs with the 500g jar at checkout.' },
  { id:'e5',  brandType:'established', brand:'Bournvita',  name:'Chocolate 1.2kg Jar',              category:'Health & Malt Drinks',   unit:'jar',       price:540,  moq:6,  image:'uploads/Lite/900005.jpg', desc:'Jumbo 1.2kg jar for large households and institutional buyers. High-margin premium shelf placement.' },
  { id:'e6',  brandType:'established', brand:'Bournvita',  name:'Chocolate 500g Jar (ProHealth)',   category:'Health & Malt Drinks',   unit:'jar',       price:245,  moq:12, image:'uploads/Lite/900006.jpg', desc:'Updated ProHealth formula 500g jar with vitamin D, B12, B9 callout. Replaces the legacy 500g jar in premium outlets.' },
  { id:'e7',  brandType:'established', brand:'Bournvita',  name:'Chocolate 750g Jar',               category:'Health & Malt Drinks',   unit:'jar',       price:340,  moq:12, image:'uploads/Lite/900007.jpg', desc:'Mid-size 750g variant bridging the 500g and 1.2kg. Strong value perception, high throughput in MT.' },
  { id:'e8',  brandType:'established', brand:'Complan',    name:'Kesar Badam 500g Box',             category:'Health & Malt Drinks',   unit:'box',       price:310,  moq:12, image:'uploads/Lite/900008.jpg', desc:'Complan Kesar Badam — premium flavour, 500g retail carton. High-protein, targeted at the premium-nutrition shelf.' },
  { id:'e9',  brandType:'established', brand:'Complan',    name:'Royale Chocolate 500g Box',        category:'Health & Malt Drinks',   unit:'box',       price:315,  moq:12, image:'uploads/Lite/900009.jpg', desc:'Complan Royale Chocolate 500g, reinforced formula with 34 nutrients. Competes directly with Bournvita on nutritional claims.' },
  { id:'e10', brandType:'established', brand:'Horlicks',   name:'Chocolate Delight 500g Jar',       category:'Health & Malt Drinks',   unit:'jar',       price:225,  moq:12, image:'uploads/Lite/900010.jpg', desc:'Horlicks Chocolate Delight — 500g chocolate-flavoured variant targeting Bournvita switchers. Bright red cap for shelf differentiation.' },
  { id:'e11', brandType:'established', brand:'Bournvita',  name:'Lil Champs 500g Jar',              category:'Health & Malt Drinks',   unit:'jar',       price:265,  moq:12, image:'uploads/Lite/900011.jpg', desc:'Bournvita Lil Champs — DHA-fortified formula for ages 2–5. Nutri-Smart positioning, fast-growing kids-nutrition sub-category.' },

  // ── Fruit Juices & Nectars (established) ───────────────────────────
  { id:'e12', brandType:'established', brand:'Frooti',     name:'Mango Drink 200ml',                category:'Fruit Juices & Nectars', unit:'tetrapack', price:18,   moq:48, image:'uploads/Lite/900012.jpg', desc:'Parle Agro Frooti 200ml tetrapack — iconic mango drink, highest-velocity beverage SKU in kirana. Ambient storage.' },
  { id:'e13', brandType:'established', brand:'Real',       name:'Mixed Fruit Juice 1L',             category:'Fruit Juices & Nectars', unit:'carton',    price:120,  moq:12, image:'uploads/Lite/900013.jpg', desc:'Dabur Real Mixed Fruit 1L tetrapack. 100% fruit goodness positioning, strong pull in modern trade and QSR.' },
  { id:'e14', brandType:'established', brand:'Real Activ', name:'Coconut Water 300ml (6-pack)',     category:'Fruit Juices & Nectars', unit:'pack',      price:215,  moq:12, image:'uploads/Lite/900014.jpg', desc:'Real Activ 100% Tender Coconut Water in a convenient 6-bottle shrink pack. Refrigerated section placement.' },
  { id:'e15', brandType:'established', brand:'Real',       name:'Pomegranate Juice 1L',             category:'Fruit Juices & Nectars', unit:'carton',    price:135,  moq:12, image:'uploads/Lite/900015.jpg', desc:'No added colour or preservatives. Premium juice shelf placement, strong performer in pharmacy-adjacent channels.' },
  { id:'e16', brandType:'established', brand:'Real',       name:'Litchi Drink 200ml',               category:'Fruit Juices & Nectars', unit:'tetrapack', price:25,   moq:48, image:'uploads/Lite/900016.jpg', desc:'Real Litchi 200ml tetrapack — summer-impulse SKU with the Real Jr. mascot, targets kids in kirana.' },
  { id:'e17', brandType:'established', brand:'Real',       name:'Orange Drink 200ml',               category:'Fruit Juices & Nectars', unit:'tetrapack', price:25,   moq:48, image:'uploads/Lite/900017.jpg', desc:'Real Orange 200ml — year-round impulse purchase, high throughput alongside Litchi and Mixed Fruit variants.' },
  { id:'e18', brandType:'established', brand:'Real',       name:'Apple Juice 200ml',                category:'Fruit Juices & Nectars', unit:'tetrapack', price:25,   moq:48, image:'uploads/Lite/900018.jpg', desc:'Real Apple 200ml tetrapack. Packed with fruit goodness, strong school-canteen and café velocity.' },
  { id:'e19', brandType:'established', brand:'Real',       name:'Mixed Fruit Drink 200ml',          category:'Fruit Juices & Nectars', unit:'tetrapack', price:25,   moq:48, image:'uploads/Lite/900019.jpg', desc:'Real Mixed Fruit 200ml Jr. pack. Entry-level price point, high-frequency replenishment for kirana floor.' },
  { id:'e20', brandType:'established', brand:'Real',       name:'Mixed Fruit Juice 1L (Large Serve)', category:'Fruit Juices & Nectars', unit:'carton',  price:122,  moq:12, image:'uploads/Lite/900020.jpg', desc:'Alternate 1L Mixed Fruit carton variant — useful for planogram split to avoid out-of-stock on the flagship.' },
  { id:'e21', brandType:'established', brand:'Real',       name:'Guava Juice 1L',                   category:'Fruit Juices & Nectars', unit:'carton',    price:128,  moq:12, image:'uploads/Lite/900021.jpg', desc:'Real Guava 1L — distinctive flavour, strong attachment purchase alongside Mixed Fruit in the 1L juice set.' },

  // ── Energy Drinks (established) ─────────────────────────────────────
  { id:'e22', brandType:'established', brand:'Red Bull',   name:'Energy Drink 250ml (Case of 24)',  category:'Energy Drinks',          unit:'case',      price:2280, moq:4,  image:'uploads/Lite/900022.jpg', desc:'Red Bull 250ml standard — full tray of 24 cans. Staple energy-drink SKU for convenience, petrol stations and gyms.' },
  { id:'e23', brandType:'established', brand:'Red Bull',   name:'Energy Drink 250ml (4-Pack)',      category:'Energy Drinks',          unit:'pack',      price:380,  moq:24, image:'uploads/Lite/900023.jpg', desc:'Red Bull 4-pack retail format. Strong convenience-store sell-through; premium priced per-can vs. case.' },
  { id:'e24', brandType:'established', brand:'Hell',       name:'Classic Energy 250ml (Case of 24)', category:'Energy Drinks',         unit:'case',      price:960,  moq:5,  image:'uploads/Lite/900024.jpg', desc:'Hell Classic 250ml — price-competitive energy drink, positioned directly under Red Bull. 24-can shipper display.' },
  { id:'e25', brandType:'established', brand:'Monster',    name:'Energy Green 350ml Can',           category:'Energy Drinks',          unit:'can',       price:165,  moq:24, image:'uploads/Lite/900025.jpg', desc:'Monster Energy 350ml original — premium energy segment, gym-adjacent and gaming-channel focus.' },

  // ── Upcoming brands (placeholders) ──────────────────────────────────
  { id:'u1', brandType:'upcoming', brand:'Sting',        name:'Berry Blast 250ml',               category:'Energy Drinks',            unit:'can',       price:45,   moq:48, image:null, desc:"PepsiCo's value energy drink targeting high-volume kirana placement. Aggressive price point below ₹50 per can." },
  { id:'u2', brandType:'upcoming', brand:'XXX Vitamin',  name:'Electrolyte Water 500ml',         category:'Energy Drinks',            unit:'bottle',    price:80,   moq:24, image:null, desc:'Enhanced electrolyte water — bridging the sports-drink and energy-drink aisles. New listing under evaluation.' },
  { id:'u3', brandType:'upcoming', brand:'Raw Pressery', name:'Cold-Pressed Juice 250ml',        category:'Fruit Juices & Nectars',   unit:'bottle',    price:120,  moq:18, image:null, desc:'HPP cold-pressed juice, refrigerated chain required. Premium discovery SKU targeting café and modern trade.' },
  { id:'u4', brandType:'upcoming', brand:'Rasa',         name:'Ayurvedic Sparkling Water 330ml', category:'Fruit Juices & Nectars',   unit:'can',       price:95,   moq:24, image:null, desc:'Plant-based sparkling water infused with ayurvedic adaptogens. New-entrant premium beverage under onboarding.' },
  { id:'u5', brandType:'upcoming', brand:'Phyto',        name:'Plant Protein Shake 250ml',       category:'Health & Malt Drinks',     unit:'bottle',    price:145,  moq:18, image:null, desc:'Ready-to-drink plant protein shake targeting the gym and wellness channel. First RTD protein SKU in the portfolio.' },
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
