// ============================================================
//  إعدادات الموقع — عدّل هنا بس
// ============================================================
export const SITE = {
  // الدومين النهائي (بدون / في الآخر) — غيّره قبل الرفع
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://naeem-smartvillage.com",
  brand: "Grandeur Spaces",
  phone: "01055541846",
  phoneIntl: "+201055541846",
  whatsapp: "201055541846",
  // الخط الساخن لنعيم
  hotline: "16026",
  // One Click credit (footer)
  agencyName: "One Click",
  agencyUrl: "https://oneclick.agency", // ← حط رابط موقع الوكالة الفعلي
  // Google Tag Manager / Google Ads — حط الأكواد هنا
  gtmId: "", // مثال: GTM-XXXXXXX
  adsId: "", // مثال: AW-XXXXXXXXXX
  conversions: {
    form: "", // مثال: AW-XXXXXXXXXX/abcDEF
    whatsapp: "",
    call: "",
  },
};

export type Lang = "ar" | "en";
export type Project = "v5" | "ready";

export const telLink = `tel:${SITE.phoneIntl}`;
export const hotlineLink = `tel:${SITE.hotline}`;

/** مسار الصفحة حسب اللغة والمشروع */
export const route = (lang: Lang, project: Project, sub = "") => {
  const base = project === "v5" ? "" : "/northside-arc";
  const p = `${base}${sub}`;
  return lang === "ar" ? p || "/" : `/en${p}`;
};

const DEFAULT_MSG: Record<Project, Record<Lang, string>> = {
  v5: {
    ar: "مرحبًا، أريد معرفة أسعار ومساحات V5 Business Hub – نعيم للتطوير العقاري بالقرية الذكية ونظام السداد.",
    en: "Hello, I'd like prices, available units and the payment plan for V5 Business Hub – Naeem Developments, Smart Village.",
  },
  ready: {
    ar: "مرحبًا، أريد معرفة المكاتب المتاحة استلام فوري في Northside وArc Business Park – نعيم للتطوير العقاري بالقرية الذكية.",
    en: "Hello, I'd like the ready-to-move offices available in Northside and Arc Business Park – Naeem Developments, Smart Village.",
  },
};

export function waLink(msg?: string, lang: Lang = "ar", project: Project = "v5") {
  const text = msg ?? DEFAULT_MSG[project][lang];
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

type Ev = "lead_form" | "whatsapp_click" | "call_click";

export function track(event: Ev, extra: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, page_language: document.documentElement.lang, ...extra });
  const map: Record<Ev, string> = {
    lead_form: SITE.conversions.form,
    whatsapp_click: SITE.conversions.whatsapp,
    call_click: SITE.conversions.call,
  };
  const sendTo = map[event];
  if (sendTo && typeof w.gtag === "function") w.gtag("event", "conversion", { send_to: sendTo });
}

export const fmt = (n: number) => n.toLocaleString("en-US");
export const mil = (n: number) => (Math.round((n / 1_000_000) * 100) / 100).toString();
