"use client";

import { useEffect, useState } from "react";
import { Building2, Car, Layers, MessageCircle, Phone, Ruler, Store, UtensilsCrossed } from "lucide-react";
import { fmt, telLink, track, waLink, type Lang } from "@/lib/site";
import { FLOOR_EN, KIND, UNITS, plan, type Unit } from "@/lib/units";

type F = "all" | "office" | "shop";
const T = {
  ar: {
    tabs: { all: "كل المتاح", office: "مكاتب إدارية", shop: "محلات تجارية" },
    floor: (f: string) => `الدور ${f}`, ppm: "المتر", parking: "جراج", total: "إجمالي السعر",
    down: "مقدم 10%", monthly: "قسط شهري تقريبي", book: "احجزها", call: "اتصل", all: (n: number) => `اعرض كل الوحدات (${n})`,
    msg: (l: string, t: string) => `مرحبًا، مهتم بـ ${l} في V5 Business Hub القرية الذكية بسعر ${t} جنيه. عايز أتأكد إنها لسه متاحة وأعرف التفاصيل.`,
    label: (k: string, a: number, id: string, f: string) => `${k} ${a} م² (وحدة ${id}) – الدور ${f}`,
  },
  en: {
    tabs: { all: "All units", office: "Offices", shop: "Retail shops" },
    floor: (f: string) => `${FLOOR_EN[f] ?? f} floor`, ppm: "Per m²", parking: "Parking", total: "Total price",
    down: "10% down", monthly: "Approx. monthly", book: "Book it", call: "Call", all: (n: number) => `Show all units (${n})`,
    msg: (l: string, t: string) => `Hello, I'm interested in the ${l} at V5 Business Hub, Smart Village, priced EGP ${t}. Is it still available?`,
    label: (k: string, a: number, id: string, f: string) => `${k} ${a} m² (unit ${id}) – ${FLOOR_EN[f] ?? f} floor`,
  },
};

const icon = (k: Unit["kind"]) => (k === "office" ? Building2 : k === "fnb" ? UtensilsCrossed : Store);

export default function UnitsCatalog({ lang }: { lang: Lang }) {
  const t = T[lang];
  const TABS: { k: F; l: string }[] = (["all", "office", "shop"] as F[]).map((k) => ({ k, l: t.tabs[k] }));
  const [f, setF] = useState<F>("all");
  const [more, setMore] = useState(false);

  // روابط الإعلانات: ?type=office أو ?type=shop
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t === "office" || t === "shop") setF(t);
  }, []);

  const list = [...UNITS].sort((a, b) => a.total - b.total).filter((u) => (f === "all" ? true : f === "office" ? u.kind === "office" : u.kind !== "office"));
  const shown = more ? list : list.slice(0, 9);

  return (
    <div>
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {TABS.map((t) => {
          const n = UNITS.filter((u) => (t.k === "all" ? true : t.k === "office" ? u.kind === "office" : u.kind !== "office")).length;
          return (
            <button
              key={t.k}
              onClick={() => { setF(t.k); setMore(false); }}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${f === t.k ? "bg-brand text-white" : "bg-sand text-char hover:bg-stone"}`}
            >
              {t.l} <span className="font-latin opacity-70">({n})</span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((u) => {
          const I = icon(u.kind);
          const p = plan(u.total);
          const label = t.label(KIND[lang][u.kind], u.area, u.id, u.floor);
          const msg = t.msg(label, fmt(u.total));
          return (
            <article key={u.id} className="flex flex-col rounded-3xl bg-sand p-5 ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-char text-brand-2"><I className="h-5 w-5" /></span>
                  <div>
                    <h3 className="font-bold text-char">{KIND[lang][u.kind]}</h3>
                    <p className="font-latin text-xs text-ink/50" dir="ltr">Unit {u.id}</p>
                  </div>
                </div>
                <span className="bg-brand px-3 py-1 font-latin text-sm font-bold text-white" dir="ltr">{u.area} m²</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Layers className="h-3.5 w-3.5" /> {t.floor(u.floor)}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Ruler className="h-3.5 w-3.5" /> {t.ppm} {fmt(u.ppm)}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Car className="h-3.5 w-3.5" /> {t.parking}</span>
              </div>

              <p className="mt-4 text-xs text-ink/50">{t.total}</p>
              <p className="font-latin text-2xl font-bold text-char" dir="ltr">{fmt(u.total)} <span className="text-sm font-medium text-ink/60">EGP</span></p>

              <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-ink/10 pt-3 text-sm">
                <div><dt className="text-xs text-ink/50">{t.down}</dt><dd className="font-latin font-semibold"><span dir="ltr">{fmt(p.down)}</span></dd></div>
                <div><dt className="text-xs text-ink/50">{t.monthly}</dt><dd className="font-latin font-semibold"><span dir="ltr">{fmt(p.monthly)}</span></dd></div>
              </dl>

              <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
                <a href={waLink(msg, lang, "v5")} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { source: "unit-card", unit: u.id, project: "v5" })} className="btn btn-wa py-2.5 text-sm">
                  <MessageCircle className="h-4 w-4" /> {t.book}
                </a>
                <a href={telLink} onClick={() => track("call_click", { source: "unit-card", unit: u.id, project: "v5" })} className="btn btn-char py-2.5 text-sm">
                  <Phone className="h-4 w-4" /> {t.call}
                </a>
              </div>
            </article>
          );
        })}
      </div>

      {list.length > 9 && !more && (
        <div className="mt-6 text-center">
          <button onClick={() => setMore(true)} className="btn btn-char px-8 py-3">
            {t.all(list.length)}
          </button>
        </div>
      )}
    </div>
  );
}
