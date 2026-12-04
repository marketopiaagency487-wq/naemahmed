"use client";

import { useEffect, useState } from "react";
import { Building2, Car, Layers, MessageCircle, Phone, Ruler } from "lucide-react";
import { fmt, telLink, track, waLink, type Lang } from "@/lib/site";
import { READY_CONTENT } from "@/lib/content-ready";
import { PLANS, READY_UNITS, breakdown, price, type ReadyUnit } from "@/lib/ready";

type F = "all" | "northside" | "arc";
const NAME = { northside: "Northside", arc: "Arc Business Park" };

function Card({ u, lang }: { u: ReadyUnit; lang: Lang }) {
  const t = READY_CONTENT[lang].units;
  const plans = PLANS[u.project];
  const [i, setI] = useState(0);
  const pl = plans[i];
  const total = price(u.area, pl.ppm);
  const cash = pl.months === 0;
  const b = breakdown(total, pl.months || 1);
  const msg = t.waMsg(NAME[u.project], u.id, u.area, fmt(total), pl.months);

  return (
    <article className="flex flex-col rounded-3xl bg-sand p-5 ring-1 ring-ink/5 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-char text-brand-2"><Building2 className="h-5 w-5" /></span>
          <div>
            <h3 className="font-bold text-char">{t.office} – <span className="font-latin" dir="ltr">{NAME[u.project]}</span></h3>
            <p className="font-latin text-xs text-ink/50" dir="ltr">Unit {u.id}</p>
          </div>
        </div>
        <span className="shrink-0 bg-brand px-3 py-1 font-latin text-sm font-bold text-white" dir="ltr">{u.area} m²</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs text-ink/70">
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Layers className="h-3.5 w-3.5" /> {t.floor} {u.floor[lang]}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Ruler className="h-3.5 w-3.5" /> {t.ppm} {fmt(pl.ppm)}</span>
        <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1"><Car className="h-3.5 w-3.5" /> {t.parking}</span>
      </div>

      {plans.length > 1 && (
        <div className={`mt-4 grid gap-1 rounded-full bg-white p-1 text-sm ${plans.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
          {plans.map((p, k) => (
            <button key={p.months} onClick={() => setI(k)} className={`rounded-full py-1.5 font-bold transition ${k === i ? "bg-char text-white" : "text-char/70"}`}>
              {t.months(p.months)}
            </button>
          ))}
        </div>
      )}

      <p className="mt-4 text-xs text-ink/50">{t.total} · {t.months(pl.months)}</p>
      <p className="font-latin text-2xl font-bold text-char"><span dir="ltr">{fmt(total)}</span> <span className="text-sm font-medium text-ink/60">EGP</span></p>

      {cash ? (
        <p className="mt-3 border-t border-ink/10 pt-3 text-sm text-ink/60">{t.cashNote} · <span className="text-xs">{t.ppm}</span> <b className="font-latin text-char">{fmt(pl.ppm)}</b></p>
      ) : (
        <dl className="mt-3 grid grid-cols-2 gap-2 border-t border-ink/10 pt-3 text-sm">
          <div><dt className="text-xs text-ink/50">{t.down}</dt><dd className="font-latin font-semibold"><span dir="ltr">{fmt(b.down)}</span></dd></div>
          <div><dt className="text-xs text-ink/50">{t.monthly}</dt><dd className="font-latin font-semibold"><span dir="ltr">{fmt(b.monthly)}</span></dd></div>
        </dl>
      )}

      <div className="mt-auto grid grid-cols-2 gap-2 pt-5">
        <a href={waLink(msg, lang, "ready")} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { source: "unit-card", unit: u.id, project: "ready" })} className="btn btn-wa py-2.5 text-sm">
          <MessageCircle className="h-4 w-4" /> {t.book}
        </a>
        <a href={telLink} onClick={() => track("call_click", { source: "unit-card", unit: u.id, project: "ready" })} className="btn btn-char py-2.5 text-sm">
          <Phone className="h-4 w-4" /> {t.call}
        </a>
      </div>
    </article>
  );
}

export default function ReadyUnits({ lang }: { lang: Lang }) {
  const t = READY_CONTENT[lang].units;
  const [f, setF] = useState<F>("all");

  // روابط الإعلانات: ?project=northside أو ?project=arc
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("project");
    if (p === "northside" || p === "arc") setF(p);
  }, []);

  const list = READY_UNITS.filter((u) => f === "all" || u.project === f);

  return (
    <div>
      <div className="mb-6 flex flex-wrap justify-center gap-2">
        {(["all", "northside", "arc"] as F[]).map((k) => (
          <button key={k} onClick={() => setF(k)}
            className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${f === k ? "bg-brand text-white" : "bg-sand text-char hover:bg-stone"}`}>
            {t.tabs[k]} <span className="font-latin opacity-70">({READY_UNITS.filter((u) => k === "all" || u.project === k).length})</span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => <Card key={u.id + u.project} u={u} lang={lang} />)}
      </div>
    </div>
  );
}
