import { ArrowLeft, ArrowRight } from "lucide-react";
import { SITE, type Lang } from "@/lib/site";
import { UI } from "@/lib/ui";
import { PrivacyLink } from "./Actions";

export function Head({ kicker, title, sub, light = false, center = false }: { kicker: string; title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2 className={`mt-2 text-3xl font-bold leading-snug sm:text-4xl ${light ? "text-white" : "text-char"}`}>{title}</h2>
      <div className={`brand-line mt-4 ${center ? "mx-auto" : ""}`} />
      {sub && <p className={`mt-4 text-lg leading-8 ${light ? "text-white/70" : "text-ink/70"}`}>{sub}</p>}
    </div>
  );
}

export function CrossSell({ lang, href, img, c }: { lang: Lang; href: string; img: string; c: { kicker: string; title: string; body: string; cta: string } }) {
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <a href={href} className="group relative isolate grid items-center gap-6 overflow-hidden rounded-3xl bg-char p-7 text-white sm:p-10 md:grid-cols-[1fr_auto]">
          <img src={img} alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25 transition duration-700 group-hover:scale-105" />
          <div>
            <span className="kicker">{c.kicker}</span>
            <p className="mt-2 text-2xl font-bold sm:text-3xl">{c.title}</p>
            <p className="mt-2 max-w-2xl leading-8 text-white/75">{c.body}</p>
          </div>
          <span className="btn btn-brand px-7 py-3.5">{c.cta} <Arrow className="h-5 w-5" /></span>
        </a>
      </div>
    </section>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  const t = UI[lang];
  return (
    <footer className="bg-ink pb-28 pt-10 text-sm text-white/60 sm:pb-10">
      <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6">
        <p className="leading-7">{t.disclosure}</p>
        <p className="leading-7">{t.priceNote}</p>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <p>© {new Date().getFullYear()} {SITE.brand} – {t.rights}</p>
          <div className="flex items-center gap-4">
            <PrivacyLink lang={lang} className="hover:text-brand-2" />
            <a href={`tel:${SITE.phoneIntl}`} dir="ltr" className="text-brand-2">{SITE.phone}</a>
            <a href={`tel:${SITE.hotline}`} className="text-brand-2">{lang === "ar" ? "الخط الساخن" : "Hotline"} <span className="font-latin">{SITE.hotline}</span></a>
          </div>
        </div>
        <p className="text-center text-xs text-white/40" dir="ltr">
          Designed &amp; Managed by{" "}
          <a href={SITE.agencyUrl} target="_blank" rel="nofollow noopener" className="hover:text-white/70">{SITE.agencyName}</a>
        </p>
      </div>
    </footer>
  );
}

export function MapBox({ title, q }: { title: string; q: string }) {
  return (
    <div className="min-h-[360px] overflow-hidden rounded-3xl border border-white/10">
      <iframe title={title} src={`https://www.google.com/maps?q=${q}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-full min-h-[360px] w-full grayscale-[30%]" />
    </div>
  );
}

/* شركات موجودة في مشروعات نعيم — حط اللوجوهات في public/tenants/ واكتب المسار في logo */
const TENANTS: { unit: string; name: string; logo?: string }[] = [
  { unit: "F4", name: "EG BANK" },
  { unit: "F3", name: "CIB" },
  { unit: "B109", name: "SCHOOL KIN" },
  { unit: "B143", name: "FAWRY" },
];

export function Tenants({ lang, flush = false }: { lang: Lang; flush?: boolean }) {
  const ar = lang === "ar";
  return (
    <section className={`bg-white ${flush ? "pb-20 pt-0 sm:pb-24" : "py-16 sm:py-20"}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Head
          kicker={ar ? "Our Tenants" : "Our Tenants"}
          title={ar ? "شركات كبرى اختارت مشروعات نعيم في القرية الذكية" : "Leading Companies Already in Naeem's Smart Village Projects"}
          sub={ar ? "بنوك وشركات مدفوعات وتعليم بتشتغل من مباني نعيم – دليل على قوة المكان والطلب على الإيجار." : "Banks, payments and education companies operate from Naeem buildings — proof of the location's strength and rental demand."}
          center
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {TENANTS.map((t) => (
            <div key={t.name} className="grid h-32 place-items-center rounded-3xl bg-sand p-5 text-center ring-1 ring-ink/5">
              {t.logo ? (
                <img src={t.logo} alt={t.name} loading="lazy" className="max-h-14 w-auto object-contain" />
              ) : (
                <div dir="ltr">
                  <p className="font-latin text-2xl font-bold tracking-wide text-char">{t.name}</p>
                  <p className="mt-1 font-latin text-sm font-semibold text-brand">{t.unit}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
