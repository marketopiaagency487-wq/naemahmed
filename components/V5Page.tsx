import {
  Building2, CalendarClock, Car, ChevronDown, MapPin, Store, TrendingUp, Wallet, type LucideIcon,
} from "lucide-react";
import Header from "./Header";
import LeadForm from "./LeadForm";
import UnitsCatalog from "./UnitsCatalog";
import { CallButton, HotlineButton, WaButton } from "./Actions";
import { CrossSell, Footer, Head, MapBox, Tenants } from "./Parts";
import { CONTENT } from "@/lib/content";
import { SITE, fmt, mil, route, type Lang } from "@/lib/site";
import { START, UNITS, plan } from "@/lib/units";

const ICONS: Record<string, LucideIcon> = { Building2, MapPin, CalendarClock, Wallet, Store, TrendingUp };
const ex = plan(START.office);

export default function V5Page({ lang }: { lang: Lang }) {
  const C = CONTENT[lang];
  const ar = lang === "ar";
  const P = { lang, project: "v5" as const };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Place",
        name: ar ? "V5 Business Hub – V5 القرية الذكية" : "V5 Business Hub – Smart Village",
        description: C.meta.description,
        image: `${SITE.url}/images/v5-business-hub-smart-village.webp`,
        address: { "@type": "PostalAddress", addressLocality: ar ? "القرية الذكية، طريق مصر إسكندرية الصحراوي" : "Smart Village, Cairo–Alexandria Desert Road", addressRegion: "Giza", addressCountry: "EG" },
      },
      {
        "@type": "ItemList",
        name: ar ? "المتاح في V5 Business Hub" : "Available units at V5 Business Hub",
        itemListElement: UNITS.map((u, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: `${u.kind === "office" ? (ar ? "مكتب إداري" : "Office") : (ar ? "محل تجاري" : "Retail shop")} ${u.area} m² – V5 Smart Village`,
            offers: { "@type": "Offer", price: u.total, priceCurrency: "EGP", availability: "https://schema.org/InStock" },
          },
        })),
      },
      { "@type": "FAQPage", mainEntity: C.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "RealEstateAgent", name: SITE.brand, telephone: SITE.phoneIntl, url: SITE.url },
    ],
  };

  const heroBadges = [
    { v: "10%", l: C.hero2.badges[0].l },
    { v: "4", l: C.hero2.badges[1].l },
    { v: mil(START.office), l: C.hero2.badges[2].l },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header lang={lang} project="v5" nav={[...C.nav, { href: route(lang, "ready"), label: ar ? "استلام فوري" : "Ready to Move" }]} />
      <main id="top">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-ink pt-24 pb-16 sm:pt-32 sm:pb-24">
          <img src="/images/v5-glass-facade.webp" alt="" aria-hidden fetchPriority="high" className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover lg:w-[60%]" />
          <div className="absolute inset-0 -z-10 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="fade-up text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/15 px-4 py-1.5 text-sm text-brand-2">
                <MapPin className="h-4 w-4" /> {C.hero.kicker}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                <span className="block">{C.hero.title}</span>
                <span className="mt-3 block text-2xl font-bold leading-snug text-brand-2 sm:text-3xl">{C.hero.titleSub}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{C.hero.body}</p>
              <div className="mt-8 max-w-xl">
                <div className="inline-block bg-brand px-5 py-2 text-lg font-bold">{C.hero2.delivery}</div>
                <div className="grid grid-cols-3 border border-white/10 bg-white/5 backdrop-blur">
                  {heroBadges.map((b) => (
                    <div key={b.l} className="border-white/10 p-3 text-center not-last:border-e sm:p-4">
                      <p className="font-latin text-2xl font-bold sm:text-3xl" dir="ltr">{b.v}</p>
                      <p className="mt-1 text-xs text-white/70 sm:text-sm">{b.l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
                <WaButton source="hero" {...P} />
                <CallButton source="hero" {...P} className="btn btn-ghost px-6 py-3" />
              </div>
            </div>
            <div className="fade-up rounded-3xl bg-white p-6 shadow-2xl sm:p-8" style={{ animationDelay: "0.15s" }}>
              <p className="text-sm font-semibold text-brand">{C.hero2.formKicker(START.officeArea)}</p>
              <p className="mt-1 mb-5 text-2xl font-bold text-char">{C.hero2.formTitle}</p>
              <LeadForm source="hero" {...P} />
            </div>
          </div>
          <a href="#about" aria-label="scroll" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-white/50 sm:block">
            <ChevronDown className="h-7 w-7 animate-bounce" />
          </a>
        </section>

        {/* STATS */}
        <section className="bg-char">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {[`${START.officeArea} – 1,028 m²`, "10% + 10%", "80%", "2027"].map((v, i) => (
              <div key={v} className="px-4 py-3 text-center">
                <p className="font-latin text-3xl font-bold text-brand-2" dir="ltr">{v}</p>
                <p className="mt-1 text-sm text-white/70">{C.stats[i]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative">
              <img src="/images/v5-plaza.webp" alt={C.aboutAlt} width={630} height={940} loading="lazy" className="aspect-[4/4.4] w-full rounded-3xl object-cover object-top shadow-xl" />
              <div className="absolute -bottom-6 end-6 flex items-center gap-3 bg-char px-6 py-4 text-white shadow-xl">
                <img src="/brand/v5-logo-white.png" alt="V5 Business Hub" width={182} height={178} loading="lazy" className="h-12 w-auto" />
                <div>
                  <p className="font-latin text-sm font-semibold text-brand-2">Business Hub</p>
                  <p className="text-sm text-white/70">{C.aboutBadge}</p>
                </div>
              </div>
            </div>
            <div>
              <Head kicker={C.about.kicker} title={C.about.title} />
              <p className="-mt-4 text-lg leading-8 text-ink/75">{C.about.body}</p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {C.about.cards.map((c, i) => {
                  const I = [Store, Building2, Car][i];
                  return (
                    <div key={c.t} className="rounded-2xl border border-ink/10 bg-white p-5">
                      <I className="h-7 w-7 text-brand" />
                      <p className="mt-3 font-bold text-char">{c.t}</p>
                      <p className="mt-1 text-sm leading-6 text-ink/70">{c.d}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* UNITS */}
        <section id="units" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.units.kicker} title={C.units.title} sub={C.units.sub} center />
            <div className="mb-10 grid gap-5 md:grid-cols-2">
              {[
                { from: START.office, area: START.officeArea, ppm: "160,000", img: "/images/v5-business-hub-smart-village.webp" },
                { from: START.retail, area: START.retailArea, ppm: "170,000", img: "/images/v5-entrance-dusk.webp" },
              ].map((k, i) => {
                const [l1, l2] = C.units.catLine(k.area, k.ppm);
                const [f1, f2] = C.units.catFoot(fmt(Math.round(k.from * 0.1)), fmt(plan(k.from).monthly));
                return (
                  <article key={i} className={`relative isolate overflow-hidden rounded-3xl p-7 text-white ${i === 0 ? "bg-char" : "bg-ink"}`}>
                    <img src={k.img} alt={C.units.cats[i].alt} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
                    <div className="absolute inset-0 -z-10 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-ink via-ink/80 to-transparent" />
                    <h3 className="text-2xl font-bold">{C.units.cats[i].t}</h3>
                    <p className="mt-1 text-sm text-white/70">{l1} · <span className="whitespace-nowrap">{l2}</span></p>
                    <p className="mt-5 text-xs text-white/60">{C.units.from}</p>
                    <p className="font-latin text-4xl font-bold text-brand-2"><span dir="ltr">{fmt(k.from)}</span> <span className="text-base font-medium text-white">EGP</span></p>
                    <p className="mt-3 text-sm text-white/80"><span className="whitespace-nowrap">{f1}</span> · <span className="whitespace-nowrap">{f2}</span></p>
                  </article>
                );
              })}
            </div>
            <UnitsCatalog lang={lang} />
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-ink/50">* {ar ? "الأسعار والمساحات المعروضة استرشادية حسب آخر شيت متاح، وقابلة للتغيير وفقًا لسياسة المطوّر وتوافر الوحدات وقت الحجز." : "Prices and areas are indicative, based on the latest availability sheet, and subject to change."}</p>
          </div>
        </section>

        {/* PAYMENT */}
        <section id="payment" className="relative isolate overflow-hidden bg-char py-20 sm:py-28">
          <img src="/images/v5-offices-smart-village.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.payment.kicker} title={C.payment.title} light />
            <div className="grid gap-4 md:grid-cols-3">
              {C.payment.steps.map((p, i) => (
                <div key={p.t} className="relative border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <span className="absolute top-0 start-0 bg-brand px-3 py-1 font-latin text-sm font-bold text-white">0{i + 1}</span>
                  <p className="mt-6 font-latin text-5xl font-bold text-brand-2">{p.v}</p>
                  <p className="mt-2 text-xl font-bold text-white">{p.t}</p>
                  <p className="mt-1 text-white/65">{p.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid items-center gap-6 rounded-3xl bg-white p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="text-sm font-semibold text-brand">{C.payment.example(START.officeArea)}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  {[ex.down, ex.afterYear, ex.monthly].map((v, i) => (
                    <div key={i} className="rounded-2xl bg-sand p-3 sm:p-4">
                      <p className="font-latin text-lg font-bold text-char sm:text-2xl" dir="ltr">{fmt(v)}</p>
                      <p className="mt-1 text-xs text-ink/60 sm:text-sm">{C.payment.exLabels[i]}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink/50">{C.payment.exNote(fmt(START.office))}</p>
              </div>
              <div className="flex flex-col gap-3">
                <WaButton source="payment" {...P} label={C.payment.wa} className="btn btn-wa px-6 py-3.5" />
                <CallButton source="payment" {...P} className="btn btn-brand px-6 py-3.5" />
              </div>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.why.kicker} title={C.why.title} center />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {C.why.items.map((it) => {
                const I = ICONS[it.icon];
                return (
                  <div key={it.t} className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-char text-brand-2 transition group-hover:bg-brand group-hover:text-white"><I className="h-6 w-6" /></span>
                    <p className="mt-4 text-lg font-bold text-char">{it.t}</p>
                    <p className="mt-1 leading-7 text-ink/65">{it.d}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section id="location" className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
          <img src="/images/v5-offices-smart-village.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.location.kicker} title={C.location.title} sub={C.location.body} light />
            <div className="grid gap-8 lg:grid-cols-2">
              <ul className="grid gap-3">
                {C.location.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-white/90 backdrop-blur">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-2" /><span className="leading-7">{p}</span>
                  </li>
                ))}
              </ul>
              <MapBox title={C.location.mapTitle} q="Smart+Village,+Cairo-Alexandria+Desert+Road,+Giza" />
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker="Gallery" title={C.gallery.title} center />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {["v5-glass-facade", "v5-offices-smart-village", "v5-plaza", "v5-entrance-dusk"].map((src, i) => (
                <img key={src} src={`/images/${src}.webp`} alt={C.gallery.alts[i]} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover object-top shadow-md transition hover:scale-[1.02]" />
              ))}
            </div>
          </div>
        </section>

        {/* DEVELOPER */}
        <section id="developer" className="bg-white py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <Head kicker={C.developer.kicker} title={C.developer.title} sub={C.developer.body} />
              <div className="-mt-4 flex flex-wrap gap-2">
                {C.developer.projects.map((p) => (
                  <span key={p} dir="ltr" className={`rounded-full px-4 py-2 font-latin text-sm font-medium ${p.startsWith("V5") ? "bg-brand text-white" : "bg-sand text-char"}`}>{p}</span>
                ))}
              </div>
            </div>
            <div className="grid place-items-center rounded-3xl bg-char p-10">
              <img src="/brand/naeem-logo-white.png" alt="Naeem Developments" width={708} height={186} loading="lazy" className="h-16 w-auto sm:h-20" />
              <p className="mt-5 text-center text-white/70">{C.devCard}</p>
            </div>
          </div>
        </section>

        <Tenants lang={lang} flush />

        <CrossSell lang={lang} href={route(lang, "ready")} img="/images/northside-facade.webp" c={C.crossSell} />

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <Head kicker={C.faq.kicker} title={C.faq.title} center />
            <div className="space-y-3">
              {C.faq.items.map((f, i) => (
                <details key={f.q} open={i === 0} className="group rounded-2xl bg-white p-5 shadow-sm ring-1 ring-ink/5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-char">
                    <h3>{f.q}</h3>
                    <ChevronDown className="h-5 w-5 shrink-0 text-brand transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 leading-8 text-ink/75">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="relative isolate overflow-hidden bg-ink py-20 sm:py-28">
          <img src="/images/v5-business-hub-smart-village.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="text-white">
              <img src="/brand/v5-logo-white.png" alt="V5 Business Hub" width={182} height={178} loading="lazy" className="mb-6 h-20 w-auto" />
              <h2 className="text-3xl font-bold leading-tight sm:text-4xl">{C.cta.title}</h2>
              <p className="mt-4 text-lg text-brand-2">{C.cta.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <WaButton source="footer-cta" {...P} className="btn btn-wa px-7 py-3.5" />
                <CallButton source="footer-cta" {...P} className="btn btn-ghost px-7 py-3.5" />
                <HotlineButton source="footer-cta" {...P} className="btn btn-ghost px-7 py-3.5" />
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <p className="mb-5 text-xl font-bold text-char">{C.cta.form}</p>
              <LeadForm source="footer-cta" {...P} />
            </div>
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
