// Northside + Arc — استلام فوري (Ready to Move) — من شيت المتاح + ملاحظة الأسعار
// الإجمالي = المساحة × سعر المتر + جراج 350,000
export const PARKING = 350000;

export type ReadyUnit = {
  id: string;
  project: "northside" | "arc";
  floor: { ar: string; en: string };
  area: number;
};

export const READY_UNITS: ReadyUnit[] = [
  { id: "A203", project: "northside", floor: { ar: "الثاني", en: "2nd" }, area: 58 },
  { id: "A303", project: "northside", floor: { ar: "الثالث", en: "3rd" }, area: 58 },
  { id: "A302", project: "northside", floor: { ar: "الثالث", en: "3rd" }, area: 59 },
  { id: "G002", project: "northside", floor: { ar: "الأرضي", en: "Ground" }, area: 97 },
  { id: "A107", project: "arc", floor: { ar: "الأول", en: "1st" }, area: 83 },
  { id: "B114", project: "arc", floor: { ar: "الأول", en: "1st" }, area: 93 },
];

// أنظمة السداد: 25% مقدم والباقي 75% على 18 شهر (150 ألف/م) أو 12 شهر (140 ألف/م) — أو كاش 130 ألف/م (months = 0)
export const PLANS = {
  northside: [
    { months: 18, ppm: 150000 },
    { months: 0, ppm: 130000 },
  ],
  arc: [
    { months: 18, ppm: 150000 },
    { months: 12, ppm: 140000 },
    { months: 0, ppm: 130000 },
  ],
} as const;

export const price = (area: number, ppm: number) => area * ppm + PARKING;
export const breakdown = (total: number, months: number) => ({
  down: Math.round(total * 0.25),
  monthly: Math.round((total * 0.75) / months),
});

export const READY_START = {
  northside: Math.min(...READY_UNITS.filter((u) => u.project === "northside").map((u) => price(u.area, 150000))),
  northsideArea: Math.min(...READY_UNITS.filter((u) => u.project === "northside").map((u) => u.area)),
  arc: Math.min(...READY_UNITS.filter((u) => u.project === "arc").map((u) => price(u.area, 140000))),
  arcArea: Math.min(...READY_UNITS.filter((u) => u.project === "arc").map((u) => u.area)),
};
