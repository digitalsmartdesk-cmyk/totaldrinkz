export const CATEGORIES = ['Health & Malt Drinks', 'Tea & Coffee', 'Fruit Juices & Nectars', 'Soft Drinks & Water', 'Energy Drinks']

export const TIERS = [
  { max: 10,  pct: 0   },
  { max: 20,  pct: 0.5 },
  { max: 40,  pct: 1.0 },
  { max: 101, pct: 1.5 },
]

// Curated order for the home page's 15 Fast Moving tiles (Rising always shows all 24).
export const HOME_FAST_MOVING = ['n2', 'n3', 'n4', 'n5', 'n8', 'n10', 'n11', 'n14', 'n16', 'n17', 'n22', 'n27', 'n28', 'n29', 'n33']

export const PRODUCTS = [
  { id:"n1", brandType:"rising", brand:"Marvel Premium", name:"Tea 250 g Pouch", category:"Tea & Coffee", unit:"pc", price:54, moq:100, image:"/uploads/products/n1.jpg", mrp:160 },
  { id:"n2", brandType:"fast", brand:"Nescafe Classic", name:"Pouch 500 g", category:"Tea & Coffee", unit:"pc", price:1678, moq:12, image:"/uploads/products/n2.jpg", mrp:1900 },
  { id:"n3", brandType:"fast", brand:"Tata Tea", name:"Premium 500 g (Pack of 48)", category:"Tea & Coffee", unit:"pack", price:10724, moq:1, image:"/uploads/products/n3.jpg", mrp:13440 },
  { id:"n4", brandType:"fast", brand:"Tata Tetley", name:"Tea Bags 100 U", category:"Tea & Coffee", unit:"pc", price:145.15, moq:36, image:"/uploads/products/n4.jpg", mrp:220 },
  { id:"n5", brandType:"fast", brand:"Tata Tea", name:"Premium 1 kg (Pack of 12)", category:"Tea & Coffee", unit:"pack", price:4072, moq:1, image:"/uploads/products/n5.jpg", mrp:6720 },
  { id:"n6", brandType:"rising", brand:"Monin", name:"Green Apple 1 L", category:"Fruit Juices & Nectars", unit:"pc", price:477.48, moq:6, image:"/uploads/products/n6.jpg", mrp:1055 },
  { id:"n7", brandType:"rising", brand:"Monin", name:"Strawberry 1 L", category:"Fruit Juices & Nectars", unit:"pc", price:477.48, moq:6, image:"/uploads/products/n7.jpg", mrp:1055 },
  { id:"n8", brandType:"fast", brand:"Tata Tea", name:"Premium 1 kg", category:"Tea & Coffee", unit:"pc", price:391.92, moq:12, image:"/uploads/products/n8.jpg", mrp:560 },
  { id:"n9", brandType:"rising", brand:"Monin", name:"Irish Syrup 1l", category:"Fruit Juices & Nectars", unit:"pc", price:477.47, moq:6, image:"/uploads/products/n9.jpg", mrp:939 },
  { id:"n10", brandType:"fast", brand:"Davidoff", name:"Espresso 57 100 g", category:"Tea & Coffee", unit:"pc", price:1015, moq:6, image:"/uploads/products/n10.jpg", mrp:1299 },
  { id:"n11", brandType:"fast", brand:"Red Label", name:"Tea 1 kg", category:"Tea & Coffee", unit:"pc", price:378.14, moq:12, image:"/uploads/products/n11.jpg", mrp:520 },
  { id:"n12", brandType:"rising", brand:"Organic India", name:"Tulsi Green Tea Bags 25 U", category:"Tea & Coffee", unit:"pc", price:167.48, moq:20, image:"/uploads/products/n12.jpg", mrp:250 },
  { id:"n13", brandType:"rising", brand:"Marvel No1", name:"Tea 1 kg Pouch", category:"Tea & Coffee", unit:"pc", price:199, moq:25, image:"/uploads/products/n13.jpg", mrp:250 },
  { id:"n14", brandType:"fast", brand:"Complan", name:"Chocolate Refill 500 g", category:"Health & Malt Drinks", unit:"pc", price:278.16, moq:30, image:"/uploads/products/n14.jpg", mrp:315 },
  { id:"n15", brandType:"rising", brand:"Raw Pressery", name:"Refreshers Pineapple 750 ml", category:"Fruit Juices & Nectars", unit:"pc", price:90.99, moq:30, image:"/uploads/products/n15.jpg", mrp:140 },
  { id:"n16", brandType:"fast", brand:"Nescafe Classic", name:"Jar 180 g", category:"Tea & Coffee", unit:"pc", price:662, moq:15, image:"/uploads/products/n16.jpg", mrp:725 },
  { id:"n17", brandType:"fast", brand:"Nescafe Gold", name:"Jar 190 g", category:"Tea & Coffee", unit:"pc", price:1206, moq:6, image:"/uploads/products/n17.jpg", mrp:1350 },
  { id:"n18", brandType:"rising", brand:"Continental Speciale", name:"0.9 g Stick (Pack of 48)", category:"Tea & Coffee", unit:"pc", price:84.36, moq:75, image:"/uploads/products/n18.jpg", mrp:96 },
  { id:"n19", brandType:"rising", brand:"Mala's", name:"Pineapple Crush 1 L", category:"Fruit Juices & Nectars", unit:"pc", price:136.42, moq:12, image:"/uploads/products/n19.jpg", mrp:240 },
  { id:"n20", brandType:"rising", brand:"Continental Strong", name:"1 kg (5 X 200 g) Pouch", category:"Tea & Coffee", unit:"pc", price:889, moq:4, image:"/uploads/products/n20.jpg", mrp:1100 },
  { id:"n21", brandType:"rising", brand:"Mala's", name:"Litchi Crush 1 L", category:"Fruit Juices & Nectars", unit:"pc", price:149.53, moq:12, image:"/uploads/products/n21.jpg", mrp:240 },
  { id:"n22", brandType:"fast", brand:"Monster", name:"Energy Drink 350 ml (Pack of 24)", category:"Energy Drinks", unit:"pack", price:1985, moq:1, image:"/uploads/products/n22.jpg", mrp:3000 },
  { id:"n23", brandType:"rising", brand:"Raw Pressery", name:"ALPHONSO MANGO JUICE 1KG", category:"Fruit Juices & Nectars", unit:"pc", price:149.76, moq:12, image:"/uploads/products/n23.jpg", mrp:234 },
  { id:"n24", brandType:"rising", brand:"Raw Pressery", name:"Coconut Water 750 ml", category:"Fruit Juices & Nectars", unit:"pc", price:107.49, moq:12, image:"/uploads/products/n24.jpg", mrp:215 },
  { id:"n25", brandType:"rising", brand:"Hamdard", name:"Nariyal Paani 200 ml (Pack of 6)", category:"Fruit Juices & Nectars", unit:"pc", price:212.1, moq:10, image:"/uploads/products/n25.jpg", mrp:300 },
  { id:"n26", brandType:"rising", brand:"Zandu Karela", name:"Jamun Juice 1 L", category:"Health & Malt Drinks", unit:"pc", price:290.38, moq:12, image:"/uploads/products/n26.jpg", mrp:345 },
  { id:"n27", brandType:"fast", brand:"Monster", name:"Energy Drink 350 ml", category:"Energy Drinks", unit:"pc", price:94.69, moq:24, image:"/uploads/products/n27.jpg", mrp:125 },
  { id:"n28", brandType:"fast", brand:"Horlicks", name:"Chocolate Jar 500 g", category:"Health & Malt Drinks", unit:"pc", price:239.71, moq:24, image:"/uploads/products/n28.jpg", mrp:264 },
  { id:"n29", brandType:"fast", brand:"Nescafe Classic", name:"Dawn Jar 45 g", category:"Tea & Coffee", unit:"pc", price:190.89, moq:30, image:"/uploads/products/n29.jpg", mrp:210 },
  { id:"n30", brandType:"rising", brand:"Coolberg", name:"Non Alcoholic Ginger Beer 330 ml", category:"Energy Drinks", unit:"pc", price:82.98, moq:24, image:"/uploads/products/n30.jpg", mrp:109 },
  { id:"n31", brandType:"rising", brand:"Coolberg", name:"Non Alcoholic Malt Beer 330 ml", category:"Energy Drinks", unit:"pc", price:82.98, moq:24, image:"/uploads/products/n31.jpg", mrp:109 },
  { id:"n32", brandType:"rising", brand:"Coolberg", name:"Non Alcoholic Cranberry Beer 330 ml", category:"Energy Drinks", unit:"pc", price:82.98, moq:24, image:"/uploads/products/n32.jpg", mrp:109 },
  { id:"n33", brandType:"fast", brand:"Cadbury Bournvita", name:"Refill Pouch 1 kg", category:"Health & Malt Drinks", unit:"pc", price:415.86, moq:12, image:"/uploads/products/n33.jpg", mrp:458 },
  { id:"n34", brandType:"fast", brand:"Red Bull", name:"Energy Drink 250 ml (Pack of 24)", category:"Energy Drinks", unit:"pack", price:2444.21, moq:1, image:"/uploads/products/n34.jpg", mrp:3000 },
  { id:"n35", brandType:"rising", brand:"Golden Crown", name:"Lime Juice Cordial 700 ml", category:"Fruit Juices & Nectars", unit:"pc", price:85.7, moq:12, image:"/uploads/products/n35.jpg", mrp:135 },
  { id:"n36", brandType:"fast", brand:"Schweppes", name:"Tonic Water Can 300 ml", category:"Soft Drinks & Water", unit:"pc", price:51.51, moq:24, image:"/uploads/products/n36.jpg", mrp:70 },
  { id:"n37", brandType:"fast", brand:"Schweppes", name:"Zero Cranberry Sparking Water 600 ml", category:"Soft Drinks & Water", unit:"pc", price:40.29, moq:24, image:"/uploads/products/n37.jpg", mrp:60 },
  { id:"n38", brandType:"fast", brand:"Schweppes", name:"Zero Peach Sparking Water 600 ml", category:"Soft Drinks & Water", unit:"pc", price:40.29, moq:24, image:"/uploads/products/n38.jpg", mrp:60 },
  { id:"n39", brandType:"fast", brand:"Bisleri", name:"Glass Water 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:620, moq:1, image:"/uploads/products/n39.jpg", mrp:1200 },
  { id:"n40", brandType:"fast", brand:"Nescafe Iced", name:"Frappe 170 ml", category:"Health & Malt Drinks", unit:"pc", price:43.24, moq:48, image:"/uploads/products/n40.jpg", mrp:50 },
  { id:"n41", brandType:"fast", brand:"Cadbury Bournvita", name:"Jar 200 g", category:"Health & Malt Drinks", unit:"pc", price:99.99, moq:30, image:"/uploads/products/n41.jpg", mrp:110 },
  { id:"n42", brandType:"rising", brand:"Epigamia", name:"Choco Milkshake 180 ml", category:"Health & Malt Drinks", unit:"pc", price:26.62, moq:30, image:"/uploads/products/n42.jpg", mrp:40 },
  { id:"n43", brandType:"fast", brand:"Sprite", name:"Can 300 ml", category:"Soft Drinks & Water", unit:"pc", price:33.33, moq:24, image:"/uploads/products/n43.jpg", mrp:50 },
  { id:"n44", brandType:"fast", brand:"Real", name:"Cranberry Juice 1 L (Pack of 12)", category:"Fruit Juices & Nectars", unit:"pack", price:1349, moq:1, image:"/uploads/products/n44.jpg", mrp:1680 },
  { id:"n45", brandType:"fast", brand:"Real", name:"Pineapple Juice 1 L (Pack of 12)", category:"Fruit Juices & Nectars", unit:"pack", price:1301, moq:1, image:"/uploads/products/n45.jpg", mrp:1620 },
  { id:"n46", brandType:"rising", brand:"Epigamia", name:"Strawberry Milkshake 180 ml", category:"Health & Malt Drinks", unit:"pc", price:25.29, moq:30, image:"/uploads/products/n46.jpg", mrp:38 },
  { id:"n47", brandType:"rising", brand:"Epigamia", name:"Vanilla Mikshake 180 ml", category:"Health & Malt Drinks", unit:"pc", price:25.29, moq:30, image:"/uploads/products/n47.jpg", mrp:38 },
  { id:"n48", brandType:"fast", brand:"Real", name:"Apple Juice 1 L (Pack of 12)", category:"Fruit Juices & Nectars", unit:"pack", price:1059.89, moq:1, image:"/uploads/products/n48.jpg", mrp:1320 },
  { id:"n49", brandType:"fast", brand:"Limca", name:"Can 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:954, moq:1, image:"/uploads/products/n49.jpg", mrp:1200 },
  { id:"n50", brandType:"fast", brand:"Coca Cola", name:"Can 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:954, moq:1, image:"/uploads/products/n50.jpg", mrp:1200 },
  { id:"n51", brandType:"fast", brand:"Fanta", name:"Can 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:954, moq:1, image:"/uploads/products/n51.jpg", mrp:1200 },
  { id:"n52", brandType:"fast", brand:"Thums Up", name:"Can 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:954, moq:1, image:"/uploads/products/n52.jpg", mrp:1200 },
  { id:"n53", brandType:"fast", brand:"Diet Coke", name:"Can 300 ml (Pack of 24)", category:"Soft Drinks & Water", unit:"pack", price:954.45, moq:1, image:"/uploads/products/n53.jpg", mrp:1200 },
  { id:"n54", brandType:"fast", brand:"Bisleri", name:"Vedica Mineral Water 500 ml (Pack of 20)", category:"Soft Drinks & Water", unit:"pack", price:314.65, moq:1, image:"/uploads/products/n54.jpg", mrp:800 },
  { id:"n55", brandType:"fast", brand:"Slice", name:"Mango Drink 600 ml (Pack of 24)", category:"Fruit Juices & Nectars", unit:"pack", price:731, moq:1, image:"/uploads/products/n55.jpg", mrp:960 },
  { id:"n56", brandType:"fast", brand:"Thums Up", name:"Pop Can 200 ml (Pack of 6)", category:"Soft Drinks & Water", unit:"pc", price:149.68, moq:4, image:"/uploads/products/n56.jpg", mrp:210 },
  { id:"n57", brandType:"fast", brand:"Frooti", name:"Mango Drink Pet 2 L (Pack of 6)", category:"Fruit Juices & Nectars", unit:"pack", price:517.65, moq:1, image:"/uploads/products/n57.jpg", mrp:732 },
  { id:"n58", brandType:"rising", brand:"Catch Clear", name:"Lemon And Lime Flavoured Water 750 ml", category:"Soft Drinks & Water", unit:"pc", price:54.75, moq:18, image:"/uploads/products/n58.jpg", mrp:60 },
  { id:"n59", brandType:"rising", brand:"Catch Clear", name:"Peach Flavoured Water 750 ml", category:"Soft Drinks & Water", unit:"pc", price:54.75, moq:18, image:"/uploads/products/n59.jpg", mrp:60 },
  { id:"n60", brandType:"fast", brand:"Bisleri", name:"Mineral Water 1 L (Pack of 12)", category:"Soft Drinks & Water", unit:"pack", price:122.82, moq:1, image:"/uploads/products/n60.jpg", mrp:240 },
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
