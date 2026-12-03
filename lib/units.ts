// المتاح من V5 — من شيت المتاح (New Availability Inventory)
// الدور التاني مش متضاف لأن إجمالي الأسعار مش موجود في الشيت
export type Unit = {
  id: string;
  kind: "retail" | "fnb" | "office";
  floor: string;
  area: number;
  ppm: number;
  total: number;
};

export const UNITS: Unit[] = [
  { id: "Shop 10", kind: "retail", floor: "الأرضي", area: 71, ppm: 170000, total: 12420000 },
  { id: "Shop 12", kind: "retail", floor: "الأرضي", area: 72, ppm: 170000, total: 12590000 },
  { id: "Shop 11", kind: "retail", floor: "الأرضي", area: 74, ppm: 170000, total: 12930000 },
  { id: "Shop 9", kind: "retail", floor: "الأرضي", area: 133, ppm: 170000, total: 22960000 },
  { id: "Shop 8", kind: "fnb", floor: "الأرضي", area: 137, ppm: 170000, total: 23640000 },
  { id: "507", kind: "office", floor: "الخامس", area: 62, ppm: 160000, total: 10270000 },
  { id: "508", kind: "office", floor: "الخامس", area: 69, ppm: 160000, total: 11390000 },
  { id: "402", kind: "office", floor: "الرابع", area: 70, ppm: 160000, total: 11550000 },
  { id: "502", kind: "office", floor: "الخامس", area: 70, ppm: 160000, total: 11550000 },
  { id: "102", kind: "office", floor: "الأول", area: 71, ppm: 160000, total: 11360000 },
  { id: "404", kind: "office", floor: "الرابع", area: 71, ppm: 160000, total: 11710000 },
  { id: "504", kind: "office", floor: "الخامس", area: 71, ppm: 160000, total: 11710000 },
  { id: "403", kind: "office", floor: "الرابع", area: 73, ppm: 160000, total: 12030000 },
  { id: "503", kind: "office", floor: "الخامس", area: 73, ppm: 160000, total: 12030000 },
  { id: "509", kind: "office", floor: "الخامس", area: 76, ppm: 160000, total: 12510000 },
  { id: "506", kind: "office", floor: "الخامس", area: 97, ppm: 160000, total: 15870000 },
  { id: "401", kind: "office", floor: "الرابع", area: 132, ppm: 160000, total: 21470000 },
  { id: "501", kind: "office", floor: "الخامس", area: 132, ppm: 160000, total: 21470000 },
  { id: "101", kind: "office", floor: "الأول", area: 134, ppm: 160000, total: 21440000 },
  { id: "301", kind: "office", floor: "الثالث", area: 134, ppm: 160000, total: 21790000 },
  { id: "505", kind: "office", floor: "الخامس", area: 173, ppm: 160000, total: 28030000 },
  { id: "510", kind: "office", floor: "الخامس", area: 205, ppm: 160000, total: 33150000 },
  { id: "110", kind: "office", floor: "الأول", area: 210, ppm: 160000, total: 33600000 },
];

export const KIND: Record<"ar" | "en", Record<Unit["kind"], string>> = {
  ar: { retail: "محل تجاري", fnb: "مطعم / كافيه F&B", office: "مكتب إداري" },
  en: { retail: "Retail Shop", fnb: "F&B Unit", office: "Office" },
};

export const FLOOR_EN: Record<string, string> = {
  "الأرضي": "Ground",
  "الأول": "1st",
  "الثالث": "3rd",
  "الرابع": "4th",
  "الخامس": "5th",
};

// 10% مقدم + 10% بعد 12 شهر + 80% على 4 سنين (48 شهر)
export const plan = (total: number) => ({
  down: Math.round(total * 0.1),
  afterYear: Math.round(total * 0.1),
  monthly: Math.round((total * 0.8) / 48),
});

const min = (k: Unit["kind"][]) => UNITS.filter((u) => k.includes(u.kind));
export const START = {
  office: Math.min(...min(["office"]).map((u) => u.total)),
  officeArea: Math.min(...min(["office"]).map((u) => u.area)),
  retail: Math.min(...min(["retail", "fnb"]).map((u) => u.total)),
  retailArea: Math.min(...min(["retail", "fnb"]).map((u) => u.area)),
};
