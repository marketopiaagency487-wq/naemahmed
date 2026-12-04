import type { Lang, Project } from "./site";

/* نصوص الواجهة المشتركة (الفورم، الأزرار، البوب أب، الخصوصية، الفوتر) */
export const UI = {
  ar: {
    name: "الاسم",
    namePh: "اسمك",
    phone: "رقم الموبايل",
    unit: "نوع الوحدة",
    errName: "من فضلك اكتب اسمك",
    errPhone: "من فضلك اكتب رقم موبايل صحيح",
    whatsapp: "واتساب",
    call: "اتصل بنا",
    waCta: "كلّمنا واتساب",
    callCta: "اتصل الآن",
    agree: "بالضغط أنت توافق على",
    privacy: "سياسة الخصوصية",
    menu: "القائمة",
    close: "إغلاق",
    cookie: "بنستخدم الكوكيز لتحسين تجربتك وقياس أداء الإعلانات.",
    more: "اعرف أكتر",
    ok: "موافق",
    langSwitch: { label: "English", lang: "en" as Lang },
    rights: "وسيط عقاري مستقل",
    privacyBody: [
      ["البيانات اللي بنجمعها:", "الاسم ورقم الموبايل ونوع الوحدة اللي بتختارها، فقط لغرض التواصل معاك بخصوص استفسارك."],
      ["استخدام البيانات:", "بنستخدم بياناتك للرد عليك بالتليفون أو الواتساب وإرسال تفاصيل المشروع، ومش بنبيعها لأي طرف تالت. ممكن نشاركها مع فريق المبيعات المعني بالمشروع بس."],
      ["الكوكيز والتتبع:", "الموقع بيستخدم كوكيز وأدوات قياس (Google Ads / Google Tag Manager) لقياس أداء الإعلانات وتحسين التجربة."],
      ["حقوقك:", "تقدر تطلب تعديل أو حذف بياناتك في أي وقت بالتواصل على"],
    ] as [string, string][],
    disclaimer: "إخلاء مسؤولية:",
    disclosure:
      "هذا الموقع يُدار بواسطة Grandeur Spaces كوسيط عقاري مستقل لأغراض التسويق والاستفسار، وليس الموقع الرسمي لشركة نعيم للتطوير العقاري (Naeem Developments). الأسماء والعلامات التجارية مملوكة لأصحابها.",
    priceNote:
      "الأسعار والمساحات المعروضة استرشادية حسب آخر شيت متاح، وقابلة للتغيير وفقًا لسياسة المطوّر وتوافر الوحدات وقت الحجز.",
    thanks: {
      title: (n: string) => `شكرًا${n ? ` يا ${n}` : ""}!`,
      wa: "اتفتحلك الواتساب برسالة جاهزة، ابعتها وهنرد عليك بالمساحات المتاحة والأسعار ونظام السداد.",
      call: "بنحوّلك للمكالمة دلوقتي. لو المكالمة متفتحتش، دوس على زرار الاتصال تحت.",
      interest: "اهتمامك",
      back: "رجوع للصفحة الرئيسية",
      metaTitle: "شكرًا لتواصلك | نعيم للتطوير العقاري – القرية الذكية",
    },
  },
  en: {
    name: "Name",
    namePh: "Your name",
    phone: "Mobile number",
    unit: "Unit type",
    errName: "Please enter your name",
    errPhone: "Please enter a valid mobile number",
    whatsapp: "WhatsApp",
    call: "Call us",
    waCta: "Chat on WhatsApp",
    callCta: "Call now",
    agree: "By continuing you agree to our",
    privacy: "Privacy Policy",
    menu: "Menu",
    close: "Close",
    cookie: "We use cookies to improve your experience and measure ad performance.",
    more: "Learn more",
    ok: "OK",
    langSwitch: { label: "العربية", lang: "ar" as Lang },
    rights: "Independent real estate broker",
    privacyBody: [
      ["Data we collect:", "Your name, mobile number and the unit type you select — only to respond to your inquiry."],
      ["How we use it:", "To contact you by phone or WhatsApp and send project details. We never sell your data; it may only be shared with the project's sales team."],
      ["Cookies & tracking:", "This site uses cookies and measurement tools (Google Ads / Google Tag Manager) to measure ad performance and improve the experience."],
      ["Your rights:", "You can ask us to update or delete your data at any time by contacting"],
    ] as [string, string][],
    disclaimer: "Disclaimer:",
    disclosure:
      "This website is operated by Grandeur Spaces as an independent real estate broker for marketing and inquiry purposes. It is not the official website of Naeem Developments. All names and trademarks belong to their respective owners.",
    priceNote:
      "Prices and areas shown are indicative, based on the latest availability sheet, and may change according to the developer's policy and unit availability at the time of booking.",
    thanks: {
      title: (n: string) => `Thank you${n ? `, ${n}` : ""}!`,
      wa: "WhatsApp opened with a ready message — send it and we'll reply with available units, prices and the payment plan.",
      call: "We're connecting your call now. If it didn't open, tap the call button below.",
      interest: "Your interest",
      back: "Back to home page",
      metaTitle: "Thank you | Naeem Developments – Smart Village",
    },
  },
};

/* نصوص خاصة بكل مشروع (الفورم + البوب أب + الواتساب) */
export const PROJ: Record<Project, Record<Lang, {
  name: string;
  units: string[];
  waMsg: (name: string, phone: string, unit: string) => string;
  popupTitle: string;
  popupSub: string;
  popupImg: string;
}>> = {
  v5: {
    ar: {
      name: "V5 Business Hub – القرية الذكية",
      units: ["مكتب إداري", "محل تجاري", "مطعم / كافيه F&B", "لسه بقارن"],
      waMsg: (n, p, u) => `مرحبًا، أنا ${n} – رقمي ${p}.\nمهتم بـ ${u} في V5 Business Hub – القرية الذكية (نعيم للتطوير العقاري).\nعايز المساحات المتاحة والأسعار ونظام السداد.`,
      popupTitle: "وحدات محدودة جدًا بموقع مميز",
      popupSub: "سيب اسمك ورقمك ونبعتلك المساحات والأسعار ونظام السداد على الواتساب.",
      popupImg: "/images/v5-offices-smart-village.webp",
    },
    en: {
      name: "V5 Business Hub – Smart Village",
      units: ["Office", "Retail shop", "F&B unit", "Still comparing"],
      waMsg: (n, p, u) => `Hello, I'm ${n} – my number is ${p}.\nI'm interested in a ${u} at V5 Business Hub – Smart Village (Naeem Developments).\nPlease send available units, prices and the payment plan.`,
      popupTitle: "Very limited units with prime location",
      popupSub: "Leave your name and number and we'll send areas, prices and the payment plan on WhatsApp.",
      popupImg: "/images/v5-offices-smart-village.webp",
    },
  },
  ready: {
    ar: {
      name: "Northside & Arc – استلام فوري",
      units: ["مكتب في Northside", "مكتب في Arc Business Park", "لسه بقارن"],
      waMsg: (n, p, u) => `مرحبًا، أنا ${n} – رقمي ${p}.\nمهتم بـ ${u} استلام فوري في القرية الذكية (نعيم للتطوير العقاري).\nعايز المساحات المتاحة والأسعار ونظام السداد.`,
      popupTitle: "مكاتب استلام فوري – متاح عدد محدود",
      popupSub: "سيب اسمك ورقمك ونبعتلك المتاح في Northside & Arc والأسعار على الواتساب.",
      popupImg: "/images/northside-facade.webp",
    },
    en: {
      name: "Northside & Arc – Ready to Move",
      units: ["Office in Northside", "Office in Arc Business Park", "Still comparing"],
      waMsg: (n, p, u) => `Hello, I'm ${n} – my number is ${p}.\nI'm interested in an ${u} (ready to move) in Smart Village – Naeem Developments.\nPlease send available units, prices and the payment plan.`,
      popupTitle: "Ready-to-move offices – limited units",
      popupSub: "Leave your name and number and we'll send Northside & Arc availability and prices on WhatsApp.",
      popupImg: "/images/northside-facade.webp",
    },
  },
};
