// ============================================================
//  إعدادات الموقع — عدّل هنا بس
// ============================================================
export const SITE = {
  // الدومين النهائي (بدون / في الآخر) — غيّره قبل الرفع
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://v5-smartvillage.com",
  brand: "Grandeur Spaces",
  phone: "01096478033",
  phoneIntl: "+201096478033",
  whatsapp: "201096478033",
  project: "V5 Business Hub",
  projectAr: "V5 بيزنس هب",
  developer: "Naeem Developments",
  developerAr: "نعيم للتطوير العقاري",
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

export const telLink = `tel:${SITE.phoneIntl}`;

export function waLink(msg?: string) {
  const text =
    msg ??
    "مرحبًا، أريد معرفة أسعار ومساحات V5 Business Hub – نعيم للتطوير العقاري بالقرية الذكية ونظام السداد.";
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

type Ev = "lead_form" | "whatsapp_click" | "call_click";

export function track(event: Ev, extra: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, project: "v5-business-hub", ...extra });
  const map: Record<Ev, string> = {
    lead_form: SITE.conversions.form,
    whatsapp_click: SITE.conversions.whatsapp,
    call_click: SITE.conversions.call,
  };
  const sendTo = map[event];
  if (sendTo && typeof w.gtag === "function") w.gtag("event", "conversion", { send_to: sendTo });
}

export const fmt = (n: number) => n.toLocaleString("en-US");
export const mil = (n: number) => {
  const v = n / 1_000_000;
  return (Math.round(v * 100) / 100).toString();
};
