export const CATEGORIES = ['Health & Malt Drinks', 'Tea & Coffee', 'Fruit Juices & Nectars', 'Soft Drinks & Water', 'Energy Drinks']

export const TIERS = [
  { max: 10,  pct: 0   },
  { max: 20,  pct: 0.5 },
  { max: 40,  pct: 1.0 },
  { max: 101, pct: 1.5 },
]

// Curated order for the home page's 15 Fast Moving tiles (Rising always shows all 5).
export const HOME_FAST_MOVING = ['e1', 'e2', 'e8', 'e12', 'e13', 'e14', 'e22', 'e23', 'e24', 'e25', 'b1', 'b5', 'b11', 'b6', 'b4']

export const PRODUCTS = [
  { id:'e1', brandType:'fast', brand:'Horlicks', name:'Classic Malt 1kg Jar', category:'Health & Malt Drinks', unit:'jar', price:385, moq:12, image:'/uploads/Lite/900001.jpg', desc:'Standard 1kg classic malt jar, the flagship Horlicks SKU for modern-trade and pharma distribution. Shelf-stable, 18-month shelf life.' },
  { id:'e2', brandType:'fast', brand:'Bournvita', name:'Chocolate 500g Jar', category:'Health & Malt Drinks', unit:'jar', price:235, moq:12, image:'/uploads/Lite/900002.jpg', desc:'Cadbury Bournvita 500g chocolate flavour — India\'s highest-selling health-drink SKU. Tamper-evident foil seal, shelf-ready.' },
  { id:'e3', brandType:'fast', brand:'Horlicks', name:'Classic Malt 500g Jar', category:'Health & Malt Drinks', unit:'jar', price:215, moq:12, image:'/uploads/Lite/900003.jpg', desc:'Compact 500g Horlicks jar for mid-shelf placement. Strong throughput in kirana, pharmacy and convenience channels.' },
  { id:'e4', brandType:'fast', brand:'Bournvita', name:'Chocolate 500g Refill Pouch', category:'Health & Malt Drinks', unit:'pouch', price:198, moq:24, image:'/uploads/Lite/900004.jpg', desc:'Economy refill pouch — priced for impulse and upgrade purchase. Pairs with the 500g jar at checkout.' },
  { id:'e5', brandType:'fast', brand:'Bournvita', name:'Chocolate 1.2kg Jar', category:'Health & Malt Drinks', unit:'jar', price:540, moq:6, image:'/uploads/Lite/900005.jpg', desc:'Jumbo 1.2kg jar for large households and institutional buyers. High-margin premium shelf placement.' },
  { id:'e6', brandType:'fast', brand:'Bournvita', name:'Chocolate 500g Jar (ProHealth)', category:'Health & Malt Drinks', unit:'jar', price:245, moq:12, image:'/uploads/Lite/900006.jpg', desc:'Updated ProHealth formula 500g jar with vitamin D, B12, B9 callout. Replaces the legacy 500g jar in premium outlets.' },
  { id:'e7', brandType:'fast', brand:'Bournvita', name:'Chocolate 750g Jar', category:'Health & Malt Drinks', unit:'jar', price:340, moq:12, image:'/uploads/Lite/900007.jpg', desc:'Mid-size 750g variant bridging the 500g and 1.2kg. Strong value perception, high throughput in MT.' },
  { id:'e8', brandType:'fast', brand:'Complan', name:'Kesar Badam 500g Box', category:'Health & Malt Drinks', unit:'box', price:310, moq:12, image:'/uploads/Lite/900008.jpg', desc:'Complan Kesar Badam — premium flavour, 500g retail carton. High-protein, targeted at the premium-nutrition shelf.' },
  { id:'e9', brandType:'fast', brand:'Complan', name:'Royale Chocolate 500g Box', category:'Health & Malt Drinks', unit:'box', price:315, moq:12, image:'/uploads/Lite/900009.jpg', desc:'Complan Royale Chocolate 500g, reinforced formula with 34 nutrients. Competes directly with Bournvita on nutritional claims.' },
  { id:'e10', brandType:'fast', brand:'Horlicks', name:'Chocolate Delight 500g Jar', category:'Health & Malt Drinks', unit:'jar', price:225, moq:12, image:'/uploads/Lite/900010.jpg', desc:'Horlicks Chocolate Delight — 500g chocolate-flavoured variant targeting Bournvita switchers. Bright red cap for shelf differentiation.' },
  { id:'e11', brandType:'fast', brand:'Bournvita', name:'Lil Champs 500g Jar', category:'Health & Malt Drinks', unit:'jar', price:265, moq:12, image:'/uploads/Lite/900011.jpg', desc:'Bournvita Lil Champs — DHA-fortified formula for ages 2–5. Nutri-Smart positioning, fast-growing kids-nutrition sub-category.' },
  { id:'e12', brandType:'fast', brand:'Frooti', name:'Mango Drink 200ml', category:'Fruit Juices & Nectars', unit:'tetrapack', price:18, moq:48, image:'/uploads/Lite/900012.jpg', desc:'Parle Agro Frooti 200ml tetrapack — iconic mango drink, highest-velocity beverage SKU in kirana. Ambient storage.' },
  { id:'e13', brandType:'fast', brand:'Real', name:'Mixed Fruit Juice 1L', category:'Fruit Juices & Nectars', unit:'carton', price:120, moq:12, image:'/uploads/Lite/900013.jpg', desc:'Dabur Real Mixed Fruit 1L tetrapack. 100% fruit goodness positioning, strong pull in modern trade and QSR.' },
  { id:'e14', brandType:'fast', brand:'Real Activ', name:'Coconut Water 300ml (6-pack)', category:'Fruit Juices & Nectars', unit:'pack', price:215, moq:12, image:'/uploads/Lite/900014.jpg', desc:'Real Activ 100% Tender Coconut Water in a convenient 6-bottle shrink pack. Refrigerated section placement.' },
  { id:'e15', brandType:'fast', brand:'Real', name:'Pomegranate Juice 1L', category:'Fruit Juices & Nectars', unit:'carton', price:135, moq:12, image:'/uploads/Lite/900015.jpg', desc:'No added colour or preservatives. Premium juice shelf placement, strong performer in pharmacy-adjacent channels.' },
  { id:'e16', brandType:'fast', brand:'Real', name:'Litchi Drink 200ml', category:'Fruit Juices & Nectars', unit:'tetrapack', price:25, moq:48, image:'/uploads/Lite/900016.jpg', desc:'Real Litchi 200ml tetrapack — summer-impulse SKU with the Real Jr. mascot, targets kids in kirana.' },
  { id:'e17', brandType:'fast', brand:'Real', name:'Orange Drink 200ml', category:'Fruit Juices & Nectars', unit:'tetrapack', price:25, moq:48, image:'/uploads/Lite/900017.jpg', desc:'Real Orange 200ml — year-round impulse purchase, high throughput alongside Litchi and Mixed Fruit variants.' },
  { id:'e18', brandType:'fast', brand:'Real', name:'Apple Juice 200ml', category:'Fruit Juices & Nectars', unit:'tetrapack', price:25, moq:48, image:'/uploads/Lite/900018.jpg', desc:'Real Apple 200ml tetrapack. Packed with fruit goodness, strong school-canteen and café velocity.' },
  { id:'e19', brandType:'fast', brand:'Real', name:'Mixed Fruit Drink 200ml', category:'Fruit Juices & Nectars', unit:'tetrapack', price:25, moq:48, image:'/uploads/Lite/900019.jpg', desc:'Real Mixed Fruit 200ml Jr. pack. Entry-level price point, high-frequency replenishment for kirana floor.' },
  { id:'e20', brandType:'fast', brand:'Real', name:'Mixed Fruit Juice 1L (Large Serve)', category:'Fruit Juices & Nectars', unit:'carton', price:122, moq:12, image:'/uploads/Lite/900020.jpg', desc:'Alternate 1L Mixed Fruit carton variant — useful for planogram split to avoid out-of-stock on the flagship.' },
  { id:'e21', brandType:'fast', brand:'Real', name:'Guava Juice 1L', category:'Fruit Juices & Nectars', unit:'carton', price:128, moq:12, image:'/uploads/Lite/900021.jpg', desc:'Real Guava 1L — distinctive flavour, strong attachment purchase alongside Mixed Fruit in the 1L juice set.' },
  { id:'e22', brandType:'fast', brand:'Red Bull', name:'Energy Drink 250ml (Case of 24)', category:'Energy Drinks', unit:'case', price:2280, moq:4, image:'/uploads/Lite/900022.jpg', desc:'Red Bull 250ml standard — full tray of 24 cans. Staple energy-drink SKU for convenience, petrol stations and gyms.' },
  { id:'e23', brandType:'fast', brand:'Red Bull', name:'Energy Drink 250ml (4-Pack)', category:'Energy Drinks', unit:'pack', price:380, moq:24, image:'/uploads/Lite/900023.jpg', desc:'Red Bull 4-pack retail format. Strong convenience-store sell-through; premium priced per-can vs. case.' },
  { id:'e24', brandType:'fast', brand:'Hell', name:'Classic Energy 250ml (Case of 24)', category:'Energy Drinks', unit:'case', price:960, moq:5, image:'/uploads/Lite/900024.jpg', desc:'Hell Classic 250ml — price-competitive energy drink, positioned directly under Red Bull. 24-can shipper display.' },
  { id:'e25', brandType:'fast', brand:'Monster', name:'Energy Green 350ml Can', category:'Energy Drinks', unit:'can', price:165, moq:24, image:'/uploads/Lite/900025.jpg', desc:'Monster Energy 350ml original — premium energy segment, gym-adjacent and gaming-channel focus.' },
  { id:'u1', brandType:'rising', brand:'Sting', name:'Berry Blast 250ml', category:'Energy Drinks', unit:'can', price:45, moq:48, image:null, desc:'PepsiCo\'s value energy drink targeting high-volume kirana placement. Aggressive price point below ₹50 per can.' },
  { id:'u2', brandType:'rising', brand:'XXX Vitamin', name:'Electrolyte Water 500ml', category:'Energy Drinks', unit:'bottle', price:80, moq:24, image:null, desc:'Enhanced electrolyte water — bridging the sports-drink and energy-drink aisles. New listing under evaluation.' },
  { id:'u3', brandType:'rising', brand:'Raw Pressery', name:'Cold-Pressed Juice 250ml', category:'Fruit Juices & Nectars', unit:'bottle', price:120, moq:18, image:null, desc:'HPP cold-pressed juice, refrigerated chain required. Premium discovery SKU targeting café and modern trade.' },
  { id:'u4', brandType:'rising', brand:'Rasa', name:'Ayurvedic Sparkling Water 330ml', category:'Fruit Juices & Nectars', unit:'can', price:95, moq:24, image:null, desc:'Plant-based sparkling water infused with ayurvedic adaptogens. New-entrant premium beverage under onboarding.' },
  { id:'u5', brandType:'rising', brand:'Phyto', name:'Plant Protein Shake 250ml', category:'Health & Malt Drinks', unit:'bottle', price:145, moq:18, image:null, desc:'Ready-to-drink plant protein shake targeting the gym and wellness channel. First RTD protein SKU in the portfolio.' },
  { id:'b1', brandType:'fast', brand:'Tata', name:'Tata Tea Premium 500 G Pk48', category:'Tea & Coffee', unit:'pack', price:10724, moq:1, image:'/uploads/lots/BEV-001.webp', mrp:13440 },
  { id:'b2', brandType:'fast', brand:'Tata', name:'Tata Tea Agni 500 G Pk48', category:'Tea & Coffee', unit:'pack', price:4555, moq:1, image:'/uploads/lots/BEV-002.webp', mrp:5280 },
  { id:'b3', brandType:'fast', brand:'Tata', name:'Tata Tea Premium 1 Kg Pk12', category:'Tea & Coffee', unit:'pack', price:4072, moq:1, image:'/uploads/lots/BEV-003.webp', mrp:6720 },
  { id:'b4', brandType:'fast', brand:'Monster', name:'Monster Energy Drink 350 Ml Pk24', category:'Energy Drinks', unit:'pack', price:1985, moq:1, image:'/uploads/lots/BEV-004.webp', mrp:3000 },
  { id:'b5', brandType:'fast', brand:'Nescafe', name:'Nescafe Classic Pouch 500 G', category:'Tea & Coffee', unit:'pack', price:1678, moq:12, image:'/uploads/lots/BEV-005.webp', mrp:1900 },
  { id:'b6', brandType:'fast', brand:'Real', name:'Real Cranberry Juice 1 L Pk12', category:'Fruit Juices & Nectars', unit:'pack', price:1349, moq:1, image:'/uploads/lots/BEV-006.jpeg', mrp:1680 },
  { id:'b7', brandType:'fast', brand:'Real', name:'Real Pineapple Juice 1 L Pk12', category:'Fruit Juices & Nectars', unit:'pack', price:1301, moq:1, image:'/uploads/lots/BEV-007.jpeg', mrp:1620 },
  { id:'b8', brandType:'fast', brand:'Nescafe', name:'Nescafe Gold Jar 190 G', category:'Tea & Coffee', unit:'pack', price:1206, moq:6, image:'/uploads/lots/BEV-008.webp', mrp:1350 },
  { id:'b9', brandType:'fast', brand:'Davidoff', name:'Davidoff Espresso 57 100 G', category:'Tea & Coffee', unit:'pack', price:1015, moq:6, image:'/uploads/lots/BEV-009.jpeg', mrp:1299 },
  { id:'b10', brandType:'fast', brand:'Limca', name:'Limca Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:954, moq:1, image:'/uploads/lots/BEV-010.webp', mrp:1200 },
  { id:'b11', brandType:'fast', brand:'Coca', name:'Coca Cola Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:954, moq:1, image:'/uploads/lots/BEV-011.webp', mrp:1200 },
  { id:'b12', brandType:'fast', brand:'Fanta', name:'Fanta Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:954, moq:1, image:'/uploads/lots/BEV-012.webp', mrp:1200 },
  { id:'b13', brandType:'fast', brand:'Thums', name:'Thums Up Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:954, moq:1, image:'/uploads/lots/BEV-013.webp', mrp:1200 },
  { id:'b14', brandType:'fast', brand:'Continental', name:'Continental Strong 1 Kg (5 X 200 G) Pouch', category:'Tea & Coffee', unit:'pack', price:889, moq:4, image:'/uploads/lots/BEV-014.webp', mrp:1100 },
  { id:'b15', brandType:'fast', brand:'Mirinda', name:'Mirinda Soft Drink Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:810, moq:1, image:'/uploads/lots/BEV-015.jpeg', mrp:960 },
  { id:'b16', brandType:'fast', brand:'Mountain', name:'Mountain Dew Soft Drink Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:810, moq:1, image:'/uploads/lots/BEV-016.jpeg', mrp:960 },
  { id:'b17', brandType:'fast', brand:'Pepsi', name:'Pepsi Soft Drink Can 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:810, moq:1, image:'/uploads/lots/BEV-017.jpeg', mrp:960 },
  { id:'b18', brandType:'fast', brand:'Fanta', name:'Fanta 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:808, moq:1, image:'/uploads/lots/BEV-018.webp', mrp:960 },
  { id:'b19', brandType:'fast', brand:'Limca', name:'Limca 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:808, moq:1, image:'/uploads/lots/BEV-019.webp', mrp:960 },
  { id:'b20', brandType:'fast', brand:'Coca', name:'Coca Cola 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:808, moq:1, image:'/uploads/lots/BEV-020.webp', mrp:960 },
  { id:'b21', brandType:'fast', brand:'Coke', name:'Coke Zero Sugar 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:808, moq:1, image:'/uploads/lots/BEV-021.jpeg', mrp:960 },
  { id:'b22', brandType:'fast', brand:'Thums', name:'Thums Up 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:808, moq:1, image:'/uploads/lots/BEV-022.webp', mrp:960 },
  { id:'b23', brandType:'fast', brand:'Mountain', name:'Mountain Dew 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:795, moq:1, image:'/uploads/lots/BEV-023.webp', mrp:960 },
  { id:'b24', brandType:'fast', brand:'Maaza', name:'Maaza Mango Drink 600 Ml Pk24', category:'Fruit Juices & Nectars', unit:'pack', price:792, moq:1, image:'/uploads/lots/BEV-024.webp', mrp:960 },
  { id:'b25', brandType:'fast', brand:'Pepsi', name:'Pepsi 750 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:785, moq:1, image:'/uploads/lots/BEV-025.webp', mrp:960 },
  { id:'b26', brandType:'fast', brand:'Sprite', name:'Sprite 2 L Pk9', category:'Soft Drinks & Water', unit:'pack', price:778, moq:1, image:'/uploads/lots/BEV-026.webp', mrp:900 },
  { id:'b27', brandType:'fast', brand:'Twinings', name:'Twinings Classic Assam Tea Bags 100 U', category:'Tea & Coffee', unit:'pack', price:768, moq:18, image:null, mrp:950 },
  { id:'b28', brandType:'fast', brand:'Slice', name:'Slice Mango Drink 600 Ml Pk24', category:'Fruit Juices & Nectars', unit:'pack', price:731, moq:1, image:'/uploads/lots/BEV-028.webp', mrp:960 },
  { id:'b29', brandType:'fast', brand:'Zyro', name:'Zyro Zero Sugar Masala Cola Energy Drink Can 250 Ml Pk24', category:'Energy Drinks', unit:'pack', price:727, moq:1, image:'/uploads/lots/BEV-029.jpeg', mrp:1440 },
  { id:'b30', brandType:'fast', brand:'Sprite', name:'Sprite 1 L Pk15', category:'Soft Drinks & Water', unit:'pack', price:670, moq:1, image:'/uploads/lots/BEV-030.webp', mrp:750 },
  { id:'b31', brandType:'fast', brand:'Continental', name:'Continental Speciale Pouch 180 G', category:'Tea & Coffee', unit:'pack', price:667, moq:30, image:null, mrp:810 },
  { id:'b32', brandType:'fast', brand:'Nescafe', name:'Nescafe Classic Jar 180 G', category:'Tea & Coffee', unit:'pack', price:662, moq:15, image:'/uploads/lots/BEV-032.webp', mrp:725 },
  { id:'b33', brandType:'fast', brand:'Tropicana', name:'Tropicana Mixed Fruit Magic 500 Ml Pk24', category:'Fruit Juices & Nectars', unit:'pack', price:633, moq:1, image:'/uploads/lots/BEV-033.jpeg', mrp:720 },
  { id:'b34', brandType:'fast', brand:'Lipton', name:'Lipton Green Tea Honey Lemon Tea Bags 100 U', category:'Tea & Coffee', unit:'pack', price:632, moq:6, image:'/uploads/lots/BEV-034.webp', mrp:750 },
  { id:'b35', brandType:'fast', brand:'Bisleri', name:'Bisleri Glass Water 300 Ml Pk24', category:'Soft Drinks & Water', unit:'pack', price:620, moq:1, image:'/uploads/lots/BEV-035.jpeg', mrp:1200 },
  { id:'b36', brandType:'fast', brand:'Charged', name:'Charged Lime Rush Can 200 Ml Pk24', category:'Energy Drinks', unit:'pack', price:605, moq:1, image:'/uploads/lots/BEV-036.jpeg', mrp:720 },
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

// Max number of "sets" a buyer may order of one product, by unit price.
export function maxSetsFor(p) {
  return p.price < 100 ? 15 : p.price < 300 ? 10 : p.price < 700 ? 8 : 6
}

// "1 jar", "12 jars", "4 cases", "6 boxes"
export function plural(n, unit) {
  return n + ' ' + (n > 1 ? (/[sx]$/.test(unit) ? unit + 'es' : unit + 's') : unit)
}

export function productById(id) {
  return PRODUCTS.find((p) => p.id === id) || null
}

// cart: { [productId]: unitsOrdered }
export function summariseCart(cart) {
  let subtotal = 0
  let risingValue = 0
  for (const [id, units] of Object.entries(cart)) {
    const p = productById(id)
    if (!p || !units) continue
    const value = p.price * units
    subtotal += value
    if (p.brandType === 'rising') risingValue += value
  }
  const pct = subtotal > 0 ? (risingValue / subtotal) * 100 : 0
  const tier = getTierForPct(pct)
  const discount = subtotal * (tier.pct / 100)
  const total = subtotal - discount
  const nextInfo = nextTierInfo(risingValue, subtotal)
  const next = nextInfo ? { amountNeeded: nextInfo.amountNeeded, nextPct: nextInfo.nextDiscountPct } : null
  return { subtotal, risingValue, pct, tier, next, discount, total }
}
