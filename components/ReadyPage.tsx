import { Building2, Check, ChevronDown, KeyRound, MapPin, TrendingUp, Wallet, type LucideIcon } from "lucide-react";
import Header from "./Header";
import LeadForm from "./LeadForm";
import ReadyUnits from "./ReadyUnits";
import { CallButton, HotlineButton, WaButton } from "./Actions";
import { CrossSell, Footer, Head, MapBox, Tenants } from "./Parts";
import { READY_CONTENT } from "@/lib/content-ready";
import { SITE, fmt, mil, route, type Lang } from "@/lib/site";
import { READY_START, READY_UNITS, price } from "@/lib/ready";

const ICONS: Record<string, LucideIcon> = { KeyRound, TrendingUp, Wallet, Building2 };

export default function ReadyPage({ lang }: { lang: Lang }) {
  const C = READY_CONTENT[lang];
  const ar = lang === "ar";
  const P = { lang, project: "ready" as const };
  const from = Math.min(READY_START.northside, READY_START.arc);
  const fromArea = Math.min(READY_START.northsideArea, READY_START.arcArea);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      ...C.projects.items.map((p) => ({
        "@type": "Place",
        name: `${p.name} – ${ar ? "القرية الذكية" : "Smart Village"}`,
        image: `${SITE.url}${p.img}`,
        address: { "@type": "PostalAddress", addressLocality: ar ? "القرية الذكية، طريق مصر إسكندرية الصحراوي" : "Smart Village, Cairo–Alexandria Desert Road", addressRegion: "Giza", addressCountry: "EG" },
      })),
      {
        "@type": "ItemList",
        name: C.units.title,
        itemListElement: READY_UNITS.map((u, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Product",
            name: `${C.units.office} ${u.area} m² – ${u.project === "arc" ? "Arc Business Park" : "Northside"}`,
            offers: { "@type": "Offer", price: price(u.area, 150000), priceCurrency: "EGP", availability: "https://schema.org/InStock" },
          },
        })),
      },
      { "@type": "FAQPage", mainEntity: C.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      { "@type": "RealEstateAgent", name: SITE.brand, telephone: SITE.phoneIntl, url: SITE.url },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header lang={lang} project="ready" nav={[...C.nav, { href: route(lang, "v5"), label: "V5" }]} />
      <main id="top">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-ink pt-24 pb-16 sm:pt-32 sm:pb-24">
          <img src="/images/northside-plaza.webp" alt="" aria-hidden fetchPriority="high" className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover lg:w-[60%]" />
          <div className="absolute inset-0 -z-10 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-ink via-ink/90 to-ink/30" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
            <div className="fade-up text-white">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand/50 bg-brand/15 px-4 py-1.5 text-sm text-brand-2">
                <MapPin className="h-4 w-4" /> {C.hero.kicker}
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
                <span className="block">{C.hero.title}</span>
                <span className="mt-3 block text-2xl font-bold leading-snug text-brand-2 sm:text-3xl">{C.hero.titleSub}</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">{C.hero.body}</p>
              <div className="mt-8 max-w-xl">
                <div className="inline-block bg-brand px-5 py-2 text-lg font-bold">{C.hero.band}</div>
                <div className="grid grid-cols-3 border border-white/10 bg-white/5 backdrop-blur">
                  {[...C.hero.badges, { v: mil(from), l: C.hero.fromLabel }].map((b) => (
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
              <p className="text-sm font-semibold text-brand">{C.hero.formKicker(fromArea)}</p>
              <p className="mt-1 mb-5 text-2xl font-bold text-char">{C.hero.formTitle}</p>
              <LeadForm source="hero" {...P} />
            </div>
          </div>
          <a href="#projects" aria-label="scroll" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-white/50 sm:block">
            <ChevronDown className="h-7 w-7 animate-bounce" />
          </a>
        </section>

        {/* STATS */}
        <section className="bg-char">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {[`${fromArea} m²`, "25%", C.statMonths, C.statDelivery].map((v, i) => (
              <div key={i} className="px-4 py-3 text-center">
                <p className="font-latin text-3xl font-bold text-brand-2" dir="auto">{v}</p>
                <p className="mt-1 text-sm text-white/70">{C.stats[i]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.projects.kicker} title={C.projects.title} center />
            <div className="grid gap-6 lg:grid-cols-2">
              {C.projects.items.map((p) => {
                const start = p.key === "arc" ? READY_START.arc : READY_START.northside;
                return (
                  <article key={p.key} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink/5">
                    <div className="relative">
                      <img src={p.img} alt={p.alt} loading="lazy" className="aspect-[16/11] w-full object-cover" />
                      <div className="absolute bottom-0 start-0 bg-char px-5 py-3 text-white" dir="ltr">
                        <p className="font-latin text-xl tracking-[0.15em]">{p.name.toUpperCase()}</p>
                        <p className="font-latin text-[10px] uppercase tracking-[0.3em] text-brand-2">{p.tag}</p>
                      </div>
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="leading-8 text-ink/75">{p.body}</p>
                      <ul className="mt-5 grid gap-2">
                        {p.points.map((x) => (
                          <li key={x} className="flex items-center gap-3">
                            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand"><Check className="h-3.5 w-3.5" /></span>
                            <span className="font-medium">{x}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-ink/10 pt-5">
                        <div>
                          <p className="text-xs text-ink/50">{ar ? "تبدأ من" : "Starting from"}</p>
                          <p className="font-latin text-3xl font-bold text-brand"><span dir="ltr">{fmt(start)}</span> <span className="text-sm text-ink/60">EGP</span></p>
                        </div>
                        <a href={`?project=${p.key}#units`} className="btn btn-char px-6 py-3">{ar ? "شوف المتاح" : "See units"}</a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <Tenants lang={lang} />

        {/* UNITS */}
        <section id="units" className="bg-white py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.units.kicker} title={C.units.title} sub={C.units.sub} center />
            <ReadyUnits lang={lang} />
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-ink/50">* {ar ? "الأسعار استرشادية حسب آخر شيت متاح، وقابلة للتغيير حسب سياسة المطوّر وتوافر الوحدات." : "Prices are indicative, based on the latest availability sheet, and subject to change."}</p>
          </div>
        </section>

        {/* PAYMENT */}
        <section id="payment" className="relative isolate overflow-hidden bg-char py-20 sm:py-28">
          <img src="/images/arc-business-park.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.payment.kicker} title={C.payment.title} light />
            <div className="grid gap-4 md:grid-cols-3">
              {C.payment.plans.map((p, i) => (
                <div key={p.t} className="relative border border-white/10 bg-white/5 p-7 backdrop-blur">
                  <span className="absolute top-0 start-0 bg-brand px-3 py-1 font-latin text-sm font-bold text-white">0{i + 1}</span>
                  <p className="mt-6 text-3xl font-bold text-white">{p.t}</p>
                  <p className="mt-2 text-lg text-brand-2">{p.d}</p>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-white/75">
                    <span>{C.payment.ppmLabel}: <b className="font-latin text-white">{p.ppm}</b> EGP</span>
                    <span className="rounded-full bg-white/10 px-3 py-1 font-latin text-sm" dir="ltr">{p.p}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-3xl bg-white p-6 sm:flex-row sm:items-center sm:p-7">
              <p className="text-ink/70">{C.payment.note}</p>
              <div className="flex flex-wrap gap-3">
                <WaButton source="payment" {...P} label={C.payment.wa} className="btn btn-wa px-6 py-3" />
                <CallButton source="payment" {...P} className="btn btn-brand px-6 py-3" />
              </div>
            </div>
          </div>
        </section>

        {/* WHY */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.why.kicker} title={C.why.title} center />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <img src="/images/northside-facade.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-15" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker={C.location.kicker} title={C.location.title} light />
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
              {["northside-smart-village", "northside-plaza", "arc-business-park", "arc-courtyard"].map((src, i) => (
                <img key={src} src={`/images/${src}.webp`} alt={C.gallery.alts[i]} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-md transition hover:scale-[1.02]" />
              ))}
            </div>
          </div>
        </section>

        <CrossSell lang={lang} href={route(lang, "v5")} img="/images/v5-offices-smart-village.webp" c={C.crossSell} />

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
          <img src="/images/northside-smart-village.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-30" />
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
            <div className="text-white">
              <img src="/brand/naeem-logo-white.png" alt="Naeem Developments" width={708} height={186} loading="lazy" className="mb-6 h-12 w-auto" />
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
