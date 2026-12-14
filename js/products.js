const WA_NUMBER = "919998609761";
const PRODUCTS = [
 {
  "sku": "HVX-CD-2000",
  "name": "Electric Cloth Dryer 2000W",
  "price": 7399
 },
 {
  "sku": "HVX-OM-750",
  "name": "Omelette Maker 750W",
  "price": null
 },
 {
  "sku": "HVX-BCT-X",
  "name": "Baby Changing Table, X-Frame",
  "price": 5999
 },
 {
  "sku": "HVX-BCT-H",
  "name": "Baby Changing Table & Diaper Station",
  "price": 7399
 },
 {
  "sku": "HVX-EVC-7K",
  "name": "EV Portable Charger 7.2kW (Type 2)",
  "price": 21999
 },
 {
  "sku": "HVX-EVC-22K",
  "name": "EV Wallbox Charger 22kW (Type 2)",
  "price": 29999
 },
 {
  "sku": "HVX-IM-12H",
  "name": "Portable Ice Maker 12kg/24h",
  "price": null
 },
 {
  "sku": "HVX-DM-1500",
  "name": "Stand Mixer 1500W, 5L",
  "price": null
 },
 {
  "sku": "HVX-DM-1900",
  "name": "Stand Mixer 1900W, 6.2L",
  "price": null
 },
 {
  "sku": "HVX-FSP-200",
  "name": "Foldable Solar Panel 200W",
  "price": null
 },
 {
  "sku": "HVX-FSP-100",
  "name": "Foldable Solar Panel 100W",
  "price": null
 },
 {
  "sku": "HVX-CM-1050",
  "name": "Espresso Coffee Maker 1050W, 15 Bar",
  "price": null
 },
 {
  "sku": "HVX-BC-BL",
  "name": "Bathroom Storage Cabinet",
  "price": null
 },
 {
  "sku": "HVX-SWR-01",
  "name": "Smart Window Cleaning Robot",
  "price": null
 }
];
function fmtPrice(p){ return p ? "₹" + p.toLocaleString('en-IN') : "Price on request"; }
function findProduct(sku){
  const s=(sku||'').toLowerCase();
  return PRODUCTS.find(p => p.sku.toLowerCase() === s);
}
