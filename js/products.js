const WA_NUMBER = "919998609761";

const PRODUCTS = [
  {
    sku: "ECD-01",
    name: "Electric Cloth Dryer",
    cat: "home", catLabel: "Home",
    price: 7555,
    tagline: "Dry a full load indoors, rain or shine.",
    images: ["images/electric-cloth-dryer.jpg"],
    bullets: [
      "2000W heating element dries a full load in under 2 hours, even on humid days",
      "Foldable stand assembles in seconds and tucks away flat when not in use",
      "Enclosed drying chamber keeps dust and insects off freshly washed clothes",
      "Built-in timer with auto shut-off for safe, unattended drying",
      "Holds up to 10–12 garments per cycle — ideal for small families",
      "Runs on a standard 15A socket, no special wiring needed"
    ],
    description: "No balcony, no clothesline, no problem. The HevenX Electric Cloth Dryer gives you a dedicated indoor drying cabinet that works through monsoon, pollution and dust — fold it out after a wash, fold it away when you're done. A popular electric clothes dryer machine for apartments and flats across India, imported and wholesaled by Avira Global, Ahmedabad."
  },
  {
    sku: "OMK-01",
    name: "Omelette Maker",
    cat: "kitchen", catLabel: "Kitchen",
    price: 5555,
    tagline: "Restaurant-style omelettes, oil-optional, every morning.",
    images: ["images/omelette-maker.jpg"],
    bullets: [
      "Double-sided non-stick plates cook both sides at once — no flipping needed",
      "Ready indicator light shows exactly when it's preheated",
      "Cool-touch handle and secure locking latch for mess-free cooking",
      "Cooks a fluffy 2-egg omelette in under 5 minutes",
      "Removable plates for a quick rinse-and-wipe cleanup",
      "Compact upright storage — fits in any kitchen cabinet"
    ],
    description: "Skip the flipping and the oil splatter. The HevenX Omelette Maker seals your eggs between two non-stick plates and cooks them evenly in minutes, so breakfast is ready before your coffee is. A compact electric omelette maker machine for Indian kitchens, available retail and wholesale from Avira Global."
  },
  {
    sku: "BCT-X",
    name: "Baby Changing Table — Model X",
    cat: "baby", catLabel: "Baby",
    price: 5555,
    tagline: "Compact rolling changing station with dual-shelf storage.",
    images: ["images/baby-changing-table-x.jpg"],
    bullets: [
      "Raised side rails keep your baby secure on the cushioned changing top",
      "Two-tier open shelving for diapers, wipes and everyday essentials",
      "Lockable caster wheels for easy, safe room-to-room movement",
      "Foldable frame for compact storage when space is tight",
      "Sturdy steel frame built for daily use",
      "Wipeable, water-resistant top surface"
    ],
    description: "Model X is our compact, everyday changing table — cushioned, rail-protected and rolling wherever you need it, with two shelves of storage built in. A practical baby changing table and diaper station for Indian homes, imported by Avira Global."
  },
  {
    sku: "BCT-H",
    name: "Baby Changing Table — Model H",
    cat: "baby", catLabel: "Baby",
    price: 6555,
    tagline: "Premium changing station with a hanging toy arch and deep baskets.",
    images: ["images/baby-changing-table-h.jpg"],
    bullets: [
      "Overhead hanging toy arch keeps baby entertained during changes",
      "Deep mesh baskets on both sides for diapers, wipes and clothing",
      "Open lower shelf for towels, spare clothes and bath essentials",
      "Height-adjustable legs on lockable caster wheels",
      "Sturdy steel frame built for daily use",
      "Wipeable, water-resistant top surface"
    ],
    description: "Model H is our premium changing station — extra basket storage, a hanging toy arch to keep baby settled, and height-adjustable legs for parents of any height. A premium baby changing table for nurseries and homes across India."
  },
  {
    sku: "EVC-07",
    name: "EV Wall Charger — 7kW (Wall Mount)",
    cat: "power", catLabel: "EV & Power",
    price: 22555,
    tagline: "The everyday fixed home charger for single-phase connections.",
    images: ["images/ev-charger-wallmount.jpg"],
    bullets: [
      "7 kW single-phase output — a full overnight charge for most Indian EVs",
      "Fixed wall-mount housing designed for a permanent parking spot install",
      "Type 2 connector, compatible with the majority of electric cars sold in India",
      "Built-in RCD (residual current protection) for shock-safe daily use",
      "Live display shows charging current, voltage, power draw and session time",
      "Fits standard single-phase home connections — no phase upgrade needed"
    ],
    description: "Our 7kW Wall Mount charger installs permanently by your parking spot and runs on the single-phase power most Indian homes already have — plug in overnight and wake up to a full charge. A reliable home EV charger for electric cars in India, wholesaled by Avira Global, Ahmedabad."
  },
  {
    sku: "EVC-22",
    name: "EV Charger — 22kW (Portable, Round)",
    cat: "power", catLabel: "EV & Power",
    price: 28555,
    tagline: "Our fastest charger, in a portable round design you can carry.",
    images: ["images/ev-charger-portable.jpg"],
    bullets: [
      "22 kW three-phase output for the fastest charging speeds we offer",
      "Portable round design — carry it between vehicles or parking spots",
      "Card-tap support alongside app-based charge monitoring",
      "Type 2 connector, compatible with the majority of electric cars sold in India",
      "Built-in RCD (residual current protection) for shock-safe daily use",
      "Requires a three-phase connection — our team can advise before purchase"
    ],
    description: "The 22kW Portable is our fastest charger in a round, carry-anywhere design — built for three-phase connections and drivers who want flexibility across multiple parking spots. A fast portable EV charger for homes and businesses, imported and wholesaled by Avira Global."
  },
  {
    sku: "IIM-01",
    name: "Instant Ice Maker",
    cat: "kitchen", catLabel: "Kitchen",
    price: 8555,
    tagline: "Fresh ice in 8 minutes, no plumbing required.",
    images: ["images/ice-maker.jpg"],
    bullets: [
      "Produces your first batch of ice in as little as 8 minutes",
      "Makes up to 12 kg of ice a day in two cube sizes",
      "Compact countertop footprint — no plumbing or drain hookup needed",
      "Transparent viewing window and see-through lid",
      "Auto shut-off when the ice basket is full",
      "Recirculating water system for quiet, efficient operation"
    ],
    description: "Parties, summer afternoons, or just a cold glass of water — the HevenX Instant Ice Maker turns tap water into ice in minutes, right on your countertop, with no installation at all. A compact countertop ice maker machine for Indian homes and small businesses."
  },
  {
    sku: "SMX-15",
    name: "Electric Dough Maker — 1500W",
    cat: "kitchen", catLabel: "Kitchen",
    price: 5555,
    tagline: "A reliable everyday mixer for dough, batter and more.",
    images: ["images/stand-mixer-1500w.jpg"],
    bullets: [
      "1500W motor comfortably handles everyday dough and batter",
      "Comes with dough hook, wire whisk and flat beater",
      "4–5 litre stainless steel bowl, tilt-up head for easy access",
      "Splash guard keeps flour and batter off your counter",
      "Non-slip base keeps the mixer steady while running",
      "Easy-clean detachable bowl and beaters"
    ],
    description: "Our 1500W dough maker is the everyday workhorse — enough power for regular baking and dough without the premium price tag. An affordable electric stand mixer for home kitchens, bakeries and cafes, wholesaled by Avira Global."
  },
  {
    sku: "SMX-20",
    name: "Electric Dough Maker — 2000W Premium",
    cat: "kitchen", catLabel: "Kitchen",
    price: 6555,
    tagline: "Our most powerful mixer, built for heavy, frequent use.",
    images: ["images/stand-mixer-2000w.jpg"],
    bullets: [
      "2000W motor built for heavy dough and frequent, high-volume use",
      "Comes with dough hook, wire whisk and flat beater for every recipe",
      "5–6 litre stainless steel bowl with tilt-up head for easy access",
      "Premium stainless steel finish with a heavier, sturdier build",
      "Splash guard keeps flour and batter off your counter",
      "Non-slip base keeps the mixer steady even at high speed"
    ],
    description: "The 2000W Premium is our flagship mixer — a heavier build, a stronger motor, and enough capacity for serious, frequent baking. A powerful electric dough maker for home bakers and small bakeries across India."
  },
  {
    sku: "FSP-01",
    name: "Foldable Solar Panel",
    cat: "power", catLabel: "EV & Power",
    price: 14555,
    tagline: "Pack the sun for your next power outage or trip.",
    images: ["images/solar-panel.jpg"],
    bullets: [
      "Foldable panel design packs down to briefcase size for travel or storage",
      "Compatible with most portable power stations via standard DC output",
      "Weather-resistant panel surface built for outdoor and camping use",
      "Built-in kickstand for optimal sun-angle positioning",
      "Multiple connector tips included for wide device compatibility",
      "Lightweight build for easy one-hand carrying"
    ],
    description: "Backup power that folds into a bag. The HevenX Foldable Solar Panel pairs with your power station to keep essentials running through outages, road trips or a weekend off-grid. A portable solar panel charger for homes and travel, imported by Avira Global."
  },
  {
    sku: "ECM-01",
    name: "Espresso Coffee Maker",
    cat: "kitchen", catLabel: "Kitchen",
    price: 8555,
    tagline: "Café-style espresso, made at your own counter.",
    images: ["images/coffee-maker.jpg"],
    bullets: [
      "15-bar pump pressure for a proper crema on every shot",
      "Integrated steam wand for lattes, cappuccinos and cold foam",
      "Removable water tank for easy refilling and cleaning",
      "Compact single-boiler design fits under most kitchen cabinets",
      "Cup-warming top plate keeps servings at the right temperature",
      "Auto shut-off for safety after each use"
    ],
    description: "Your morning run to the café, replaced by your own kitchen counter. The HevenX Espresso Maker pulls proper 15-bar shots and steams milk for lattes and cappuccinos at home. A compact espresso coffee machine for Indian homes and small cafes."
  },
  {
    sku: "BSC-01",
    name: "Bathroom Storage Cabinet",
    cat: "home", catLabel: "Home",
    price: 3555,
    tagline: "Clear counters, everything still within reach.",
    images: ["images/bathroom-cabinet.jpg"],
    bullets: [
      "Glass-front double doors keep toiletries visible and dust-free",
      "Wall-mounted design frees up your bathroom counter and floor space",
      "Adjustable interior shelving for bottles, jars and daily essentials",
      "Rust-resistant hardware built for humid bathroom conditions",
      "Simple wall-mount installation kit included",
      "Compact profile fits above sinks, cisterns or vanity units"
    ],
    description: "Give your bathroom counter some breathing room. The HevenX Storage Cabinet mounts flush to the wall and keeps everything visible behind glass doors, so nothing gets lost in a drawer. A wall-mounted bathroom storage cabinet for modern Indian homes."
  },
  {
    sku: "SWR-01",
    name: "Smart Window Cleaning Robot",
    cat: "home", catLabel: "Home",
    price: null,
    tagline: "Streak-free windows, without the ladder.",
    images: ["images/window-cleaner-robot.jpg"],
    bullets: [
      "Automatic edge-detection keeps the robot safely on the glass",
      "Strong suction motor holds firm on vertical and inclined windows",
      "Remote control lets you direct cleaning paths from across the room",
      "Battery backup keeps the robot attached even during a power cut",
      "Microfibre cleaning pads lift dust and grime in a single pass",
      "Safety rope included for extra peace of mind on upper floors"
    ],
    description: "Skip the ladder and the squeegee. The HevenX Window Cleaning Robot suctions onto glass and works its way across the surface on remote control, built-in battery backup included for safety. A smart automatic window cleaning robot for high-rise homes across India."
  }
];

function fmtPrice(p){
  return p ? "₹" + p.toLocaleString('en-IN') : "Price on request";
}
function waBuyLink(p){
  const text = `Hi HevenX, I want to buy: ${p.name} (${p.sku}) - ${fmtPrice(p.price)}. Please confirm availability.`;
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}
function findProduct(sku){
  return PRODUCTS.find(p => p.sku.toLowerCase() === (sku||'').toLowerCase());
}
