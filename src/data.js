export const initialContainers = [
  { id: "c1", code: "YRD-1042", yard: "North Dock", colorId: "gold" },
  { id: "c2", code: "YRD-2210", yard: "South Dock", colorId: "silver" },
  { id: "c3", code: "YRD-3387", yard: "East Lot", colorId: "copper" },
  { id: "c4", code: "YRD-4456", yard: "West Lot", colorId: "steel" },
];

const now = Date.now();
export const initialAssets = [
  { id: "a1", containerId: "c1", tag: "PLT-0091", kind: "Pallet", status: "in", since: now, accumulatedMs: 1000 * 60 * 42, price: 12.5, rateUnit: "hr" },
  { id: "a2", containerId: "c1", tag: "PLT-0092", kind: "Pallet", status: "out", since: now - 1000 * 60 * 5, accumulatedMs: 0, price: 12.5, rateUnit: "hr" },
  { id: "a3", containerId: "c1", tag: "CRT-0140", kind: "Crate", status: "in", since: now, accumulatedMs: 1000 * 60 * 210, price: 8, rateUnit: "day" },
  { id: "a4", containerId: "c2", tag: "DRM-0021", kind: "Drum", status: "in", since: now, accumulatedMs: 1000 * 60 * 15, price: 5, rateUnit: "hr" },
  { id: "a5", containerId: "c2", tag: "DRM-0022", kind: "Drum", status: "out", since: now - 1000 * 60 * 60 * 3, accumulatedMs: 0, price: 5, rateUnit: "hr" },
  { id: "a6", containerId: "c3", tag: "PLT-0201", kind: "Pallet", status: "out", since: now - 1000 * 60 * 90, accumulatedMs: 0, price: 15, rateUnit: "day" },
  { id: "a7", containerId: "c4", tag: "CRT-0305", kind: "Crate", status: "in", since: now, accumulatedMs: 1000 * 60 * 2, price: 0.5, rateUnit: "min" },
];

export const COLOR_PRESETS = [
  {
    id: "gold",
    label: "Gold",
    stops: "#4a3d24 0%, #a8813f 30%, #e9c778 50%, #a8813f 70%, #4a3d24 100%",
    text: "#2a2110",
    muted: "#3a2f18",
    success: "#204b0a",
  },
  {
    id: "silver",
    label: "Silver",
    stops: "#3a3a3a 0%, #8a8a8a 30%, #e6e6e6 50%, #8a8a8a 70%, #3a3a3a 100%",
    text: "#1c1c1c",
    muted: "#2a2a2a",
    success: "#204b0a",
  },
  {
    id: "copper",
    label: "Copper",
    stops: "#3d2213 0%, #b5651d 30%, #e8946a 50%, #b5651d 70%, #3d2213 100%",
    text: "#2e1608",
    muted: "#3d2213",
    success: "#204b0a",
  },
  {
    id: "steel",
    label: "Steel blue",
    stops: "#131c26 0%, #3d5a75 30%, #a9c8e0 50%, #3d5a75 70%, #131c26 100%",
    text: "#0d151d",
    muted: "#e4eef7",
    success: "#bce8a6",
  },
  {
    id: "graphite",
    label: "Graphite",
    stops: "#0f0f10 0%, #2a2a2c 30%, #55555a 50%, #2a2a2c 70%, #0f0f10 100%",
    text: "#efefef",
    muted: "#d4d4d4",
    success: "#8fd17a",
  },
];

export function getColorPreset(colorId) {
  return COLOR_PRESETS.find((p) => p.id === colorId) || COLOR_PRESETS[0];
}

export const initialTypes = ["Pallet", "Crate", "Drum"];

export const initialCustomers = [
  {
    id: "cu1",
    name: "Dana Whitfield",
    company: "Whitfield Logistics",
    email: "dana@whitfieldlogistics.com",
    phone: "(555) 201-4488",
    address: "1420 Harbor Rd, Long Beach, CA",
  },
  {
    id: "cu2",
    name: "Marcus Ibe",
    company: "Ibe Freight Co.",
    email: "marcus@ibefreight.com",
    phone: "(555) 664-3390",
    address: "88 Dockside Ave, Newark, NJ",
  },
  {
    id: "cu3",
    name: "Priya Anand",
    company: "Anand Distribution",
    email: "priya@ananddist.com",
    phone: "(555) 902-1187",
    address: "245 Warehouse Blvd, Houston, TX",
  },
];

export const RATE_UNITS = [
  { value: "min", label: "Per minute", short: "min" },
  { value: "hr", label: "Per hour", short: "hr" },
  { value: "day", label: "Per day", short: "day" },
];

export function rateUnitShort(unit) {
  const found = RATE_UNITS.find((r) => r.value === unit);
  return found ? found.short : unit;
}

const MS_PER_UNIT = { min: 60000, hr: 3600000, day: 86400000 };

export function elapsedToRateQuantity(ms, rateUnit) {
  const divisor = MS_PER_UNIT[rateUnit] || MS_PER_UNIT.hr;
  return Math.round((ms / divisor) * 100) / 100;
}

export function getElapsedMs(asset) {
  const banked = asset.accumulatedMs !== undefined ? asset.accumulatedMs : asset.frozenElapsed || 0;
  const live = asset.status === "out" ? Date.now() - asset.since : 0;
  return banked + live;
}

export const initialCompanies = [
  {
    id: "co1",
    name: "Whitfield Logistics",
    address: "1420 Harbor Rd, Long Beach, CA",
    phone: "(555) 201-4400",
    email: "info@whitfieldlogistics.com",
  },
  {
    id: "co2",
    name: "Ibe Freight Co.",
    address: "88 Dockside Ave, Newark, NJ",
    phone: "(555) 664-3300",
    email: "contact@ibefreight.com",
  },
  {
    id: "co3",
    name: "Anand Distribution",
    address: "245 Warehouse Blvd, Houston, TX",
    phone: "(555) 902-1100",
    email: "hello@ananddist.com",
  },
];

export const initialTermsList = [
  {
    id: "tc1",
    label: "Standard rental terms",
    text: "Terms and conditions of sale can be found at yourcompany.com and are applicable to any order placed with and accepted by your company.",
    isDefault: true,
  },
];

export function formatElapsed(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}
