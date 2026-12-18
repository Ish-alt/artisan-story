import { CRAFT_CATEGORIES, ITEM_STATUSES } from "./artisanStore";
import { PALETTE } from "./palette";

export const CHART_COLORS = [
  PALETTE.deepOcean,
  PALETTE.teal,
  PALETTE.sky,
  PALETTE.aqua,
  PALETTE.ocean,
];

export const ARTISAN_STATUS_COLORS = {
  Approved: PALETTE.deepOcean,
  Pending: PALETTE.sky,
  Rejected: PALETTE.danger,
};

export const ITEM_STATUS_COLORS = {
  Active: PALETTE.deepOcean,
  Tagged: PALETTE.teal,
  "In Gallery": PALETTE.sky,
  Sold: PALETTE.danger,
  Archived: PALETTE.aqua,
};

export const SOURCE_COLORS = {
  "Artisan Portal": PALETTE.deepOcean,
  "ETTE Admin": PALETTE.teal,
};

export const RANGE_OPTIONS = [
  { value: "all", days: null },
  { value: "30d", days: 30 },
  { value: "90d", days: 90 },
  { value: "12m", days: 365 },
];

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function toDate(value) {
  const d = value ? new Date(value) : null;
  return d && !Number.isNaN(d.getTime()) ? d : null;
}

export function getAnchorDate(store) {
  const dates = [];
  for (const a of store.artisans || []) dates.push(a.createdAt);
  for (const p of store.products || []) dates.push(p.createdAt);
  for (const i of store.items || []) dates.push(i.registrationDate);
  for (const r of store.requests || []) dates.push(r.submittedAt);
  let max = null;
  for (const raw of dates) {
    const d = toDate(raw);
    if (d && (!max || d > max)) max = d;
  }
  const now = new Date();
  return max && max > now ? max : now;
}

function inRange(value, days, anchor) {
  if (!days) return true;
  const d = toDate(value);
  if (!d) return true;
  return d >= new Date(anchor.getTime() - days * 86400000);
}

export function regionOf(location = "") {
  const parts = String(location).split(",").map((p) => p.trim()).filter(Boolean);
  if (parts.length === 0) return "Ethiopia";
  return parts[parts.length - 1];
}

function monthKey(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export function buildTimeline(store, months = 6) {
  const anchor = getAnchorDate(store);
  const buckets = [];
  const start = new Date(anchor.getFullYear(), anchor.getMonth() - (months - 1), 1);
  for (let i = 0; i < months; i += 1) {
    const d = new Date(start.getFullYear(), start.getMonth() + i, 1);
    buckets.push({
      key: monthKey(d),
      label: `${MONTHS[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`,
      artisans: 0,
      products: 0,
      items: 0,
      requests: 0,
    });
  }
  const byKey = new Map(buckets.map((b) => [b.key, b]));
  const bump = (value, field) => {
    const d = toDate(value);
    if (!d) return;
    const b = byKey.get(monthKey(d));
    if (b) b[field] += 1;
  };
  for (const a of store.artisans || []) bump(a.createdAt, "artisans");
  for (const p of store.products || []) bump(p.createdAt, "products");
  for (const i of store.items || []) bump(i.registrationDate, "items");
  for (const r of store.requests || []) bump(r.submittedAt, "requests");
  return buckets;
}

export function computeAnalytics(store, range = "all") {
  const days = RANGE_OPTIONS.find((o) => o.value === range)?.days ?? null;
  const anchor = getAnchorDate(store);

  const artisans = (store.artisans || []).filter((a) => inRange(a.createdAt, days, anchor));
  const products = (store.products || []).filter((p) => inRange(p.createdAt, days, anchor));
  const items = (store.items || []).filter((i) => inRange(i.registrationDate, days, anchor));
  const requests = (store.requests || []).filter((r) => inRange(r.submittedAt, days, anchor));

  const productById = new Map((store.products || []).map((p) => [p.id, p]));
  const artisanById = new Map((store.artisans || []).map((a) => [a.id, a]));

  const totalItemsForShare = Math.max(items.length, 1);
  const categoryTable = CRAFT_CATEGORIES.map((category, idx) => {
    const catProducts = products.filter((p) => p.category === category);
    const productsIds = new Set(catProducts.map((p) => p.id));
    const catItems = items.filter((i) => {
      if (productsIds.has(i.productId)) return true;
      const prod = productById.get(i.productId);
      return prod?.category === category;
    });
    const artisanIds = new Set([
      ...catProducts.map((p) => p.artisanId),
      ...catItems.map((i) => i.artisanId),
    ].filter(Boolean));
    return {
      category,
      color: CHART_COLORS[idx % CHART_COLORS.length],
      products: catProducts.length,
      items: catItems.length,
      artisans: artisanIds.size,
      share: items.length ? (catItems.length / totalItemsForShare) * 100 : 0,
      avgItemsPerProduct: catProducts.length
        ? catItems.length / catProducts.length
        : 0,
    };
  });
  const categoryStats = categoryTable
    .filter((c) => c.products > 0 || c.items > 0)
    .sort((a, b) => b.items - a.items || b.products - a.products);

  const artisanStatus = ["Approved", "Pending", "Rejected"]
    .map((name) => ({
      name,
      value: artisans.filter((a) => a.status === name).length,
      color: ARTISAN_STATUS_COLORS[name],
    }))
    .filter((d) => d.value > 0);

  const sourceStats = ["Artisan Portal", "ETTE Admin"]
    .map((name) => ({
      name,
      value: artisans.filter((a) => a.registrationSource === name).length,
      color: SOURCE_COLORS[name],
    }))
    .filter((d) => d.value > 0);

  const itemStatus = ITEM_STATUSES
    .map((name) => ({
      name,
      value: items.filter((i) => i.status === name).length,
      color: ITEM_STATUS_COLORS[name],
    }))
    .filter((d) => d.value > 0);

  const requestByStatus = ["Approved", "Pending", "Rejected"].map((name) => ({
    name,
    value: requests.filter((r) => r.status === name).length,
    color: ARTISAN_STATUS_COLORS[name],
  }));

  const requestTypes = [...new Set(requests.map((r) => r.type))];
  const requestByType = requestTypes
    .map((type) => ({
      type,
      Approved: requests.filter((r) => r.type === type && r.status === "Approved").length,
      Pending: requests.filter((r) => r.type === type && r.status === "Pending").length,
      Rejected: requests.filter((r) => r.type === type && r.status === "Rejected").length,
    }))
    .sort((a, b) => (b.Approved + b.Pending + b.Rejected) - (a.Approved + a.Pending + a.Rejected));

  const locationMap = new Map();
  const ensureLoc = (label) => {
    if (!locationMap.has(label)) {
      locationMap.set(label, { name: label, artisans: 0, products: 0, items: 0 });
    }
    return locationMap.get(label);
  };
  for (const a of artisans) ensureLoc(regionOf(a.location)).artisans += 1;
  for (const p of products) {
    const art = artisanById.get(p.artisanId);
    if (art) ensureLoc(regionOf(art.location)).products += 1;
  }
  for (const i of items) {
    const art = artisanById.get(i.artisanId) || artisanById.get(productById.get(i.productId)?.artisanId);
    if (art) ensureLoc(regionOf(art.location)).items += 1;
  }
  const locationStats = [...locationMap.values()].sort(
    (a, b) => b.artisans - a.artisans || b.items - a.items
  );

  const artisanPerf = new Map();
  for (const a of store.artisans || []) {
    artisanPerf.set(a.id, { artisan: a, products: 0, items: 0 });
  }
  for (const p of products) {
    if (artisanPerf.has(p.artisanId)) artisanPerf.get(p.artisanId).products += 1;
  }
  for (const i of items) {
    const key = i.artisanId || productById.get(i.productId)?.artisanId;
    if (key && artisanPerf.has(key)) artisanPerf.get(key).items += 1;
  }
  const topArtisans = [...artisanPerf.values()]
    .filter((r) => r.products > 0 || r.items > 0)
    .sort((a, b) => b.items - a.items || b.products - a.products)
    .slice(0, 8);

  const itemsPerProduct = new Map();
  for (const i of items) itemsPerProduct.set(i.productId, (itemsPerProduct.get(i.productId) || 0) + 1);
  const topProducts = [...products]
    .map((p) => ({
      product: p,
      artisan: artisanById.get(p.artisanId) || null,
      items: itemsPerProduct.get(p.id) || 0,
    }))
    .sort((a, b) => b.items - a.items)
    .slice(0, 8);

  const artisansWithNoProducts = (store.artisans || []).filter(
    (a) => !(store.products || []).some((p) => p.artisanId === a.id)
  );
  const productsWithNoItems = (store.products || []).filter(
    (p) => !(store.items || []).some((i) => i.productId === p.id)
  );

  const decided = requests.filter((r) => r.status === "Approved" || r.status === "Rejected").length;
  const approvalRate = decided
    ? (requests.filter((r) => r.status === "Approved").length / decided) * 100
    : 0;

  const timeline = buildTimeline(
    {
      artisans,
      products,
      items,
      requests,
      // keep anchor stable when range filters everything out
    },
    6
  );

  return {
    range,
    days,
    anchor,
    artisans,
    products,
    items,
    requests,
    allArtisans: store.artisans || [],
    allProducts: store.products || [],
    allItems: store.items || [],
    allRequests: store.requests || [],
    categoryTable,
    categoryStats,
    artisanStatus,
    sourceStats,
    itemStatus,
    requestByStatus,
    requestByType,
    locationStats,
    topArtisans,
    topProducts,
    timeline,
    approvalRate,
    decidedCount: decided,
    pendingRequests: requests.filter((r) => r.status === "Pending").length,
    approvedArtisans: artisans.filter((a) => a.status === "Approved").length,
    artisansWithNoProducts,
    productsWithNoItems,
    avgItemsPerProduct: products.length ? items.length / products.length : 0,
    avgProductsPerArtisan: artisans.length ? products.length / artisans.length : 0,
    itemShare: (n) => (items.length ? Math.round((n / items.length) * 100) : 0),
    artisanShare: (n) => (artisans.length ? Math.round((n / artisans.length) * 100) : 0),
  };
}

export function toCsv(rows) {
  const escape = (v) => {
    const s = v == null ? "" : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return rows.map((row) => row.map(escape).join(",")).join("\n");
}

export function downloadTextFile(filename, content, mime = "text/csv;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
