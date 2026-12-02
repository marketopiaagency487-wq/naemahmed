import {
  Building2, CalendarClock, Car, Check, ChevronDown, MapPin, Store, TrendingUp, Wallet, type LucideIcon,
} from "lucide-react";
import Header from "@/components/Header";
import LeadForm from "@/components/LeadForm";
import UnitsCatalog from "@/components/UnitsCatalog";
import { CallButton, PrivacyLink, WaButton } from "@/components/Actions";
import { C } from "@/lib/content";
import { SITE, fmt, mil } from "@/lib/site";
import { START, UNITS, plan } from "@/lib/units";

const ICONS: Record<string, LucideIcon> = { Building2, MapPin, CalendarClock, Wallet, Store, TrendingUp };

function Head({ kicker, title, sub, light = false, center = false }: { kicker: string; title: string; sub?: string; light?: boolean; center?: boolean }) {
  return (
    <div className={`mb-10 max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <span className="kicker">{kicker}</span>
      <h2 className={`mt-2 text-3xl font-bold leading-snug sm:text-4xl ${light ? "text-white" : "text-char"}`}>{title}</h2>
      <div className={`brand-line mt-4 ${center ? "mx-auto" : ""}`} />
      {sub && <p className={`mt-4 text-lg leading-8 ${light ? "text-white/70" : "text-ink/70"}`}>{sub}</p>}
    </div>
  );
}

const ex = plan(START.office);

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Place",
      name: "V5 Business Hub – V5 القرية الذكية",
      description: C.meta.description,
      image: `${SITE.url}/images/v5-business-hub-smart-village.webp`,
      address: { "@type": "PostalAddress", addressLocality: "القرية الذكية، طريق مصر إسكندرية الصحراوي", addressRegion: "الجيزة", addressCountry: "EG" },
    },
    {
      "@type": "ItemList",
      name: "المتاح في V5 Business Hub",
      itemListElement: UNITS.map((u, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: `${u.kind === "office" ? "مكتب إداري" : "محل تجاري"} ${u.area} م² – V5 القرية الذكية`,
          offers: { "@type": "Offer", price: u.total, priceCurrency: "EGP", availability: "https://schema.org/InStock" },
        },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: C.faq.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    { "@type": "RealEstateAgent", name: SITE.brand, telephone: SITE.phoneIntl, url: SITE.url },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="top">
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-ink pt-24 pb-16 sm:pt-32 sm:pb-24">
          <img src="/images/v5-glass-facade.webp" alt="" aria-hidden fetchPriority="high" className="absolute inset-y-0 left-0 -z-20 h-full w-full object-cover lg:w-[60%]" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink via-ink/90 to-ink/30" />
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

              {/* شريط على طريقة إعلانات نعيم */}
              <div className="mt-8 max-w-xl">
                <div className="inline-block bg-brand px-5 py-2 text-lg font-bold">استلام 2027</div>
                <div className="grid grid-cols-3 border border-white/10 bg-white/5 backdrop-blur">
                  {[
                    { v: "10%", l: "مقدم" },
                    { v: "4", l: "سنين تقسيط" },
                    { v: `${mil(START.office)}`, l: "مليون – تبدأ من" },
                  ].map((b) => (
                    <div key={b.l} className="border-white/10 p-3 text-center not-last:border-e sm:p-4">
                      <p className="font-latin text-2xl font-bold sm:text-3xl" dir="ltr">{b.v}</p>
                      <p className="mt-1 text-xs text-white/70 sm:text-sm">{b.l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-3 lg:hidden">
                <WaButton source="hero" />
                <CallButton source="hero" className="btn btn-ghost px-6 py-3" />
              </div>
            </div>
            <div className="fade-up rounded-3xl bg-white p-6 shadow-2xl sm:p-8" style={{ animationDelay: "0.15s" }}>
              <p className="text-sm font-semibold text-brand">مساحات تبدأ من {START.officeArea} م²</p>
              <p className="mt-1 mb-5 text-2xl font-bold text-char">اعرف المتاح وأسعار V5</p>
              <LeadForm source="hero" />
            </div>
          </div>
          <a href="#about" aria-label="انزل" className="absolute bottom-4 left-1/2 hidden -translate-x-1/2 text-white/50 sm:block">
            <ChevronDown className="h-7 w-7 animate-bounce" />
          </a>
        </section>

        {/* STATS */}
        <section className="bg-char">
          <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 py-8 sm:px-6 lg:grid-cols-4">
            {[
              { v: `${START.officeArea} m²`, l: "أصغر مساحة مكتب" },
              { v: "10% + 10%", l: "مقدم + بعد سنة" },
              { v: "80%", l: "على 4 سنين" },
              { v: "2027", l: "الاستلام" },
            ].map((s) => (
              <div key={s.l} className="px-4 py-3 text-center">
                <p className="font-latin text-3xl font-bold text-brand-2" dir="ltr">{s.v}</p>
                <p className="mt-1 text-sm text-white/70">{s.l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="py-20 sm:py-28">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
            <div className="relative">
              <img src="/images/v5-plaza.webp" alt="V5 Business Hub القرية الذكية – مبنى مكاتب إدارية ومحلات من نعيم للتطوير العقاري" width={630} height={940} loading="lazy" className="aspect-[4/4.4] w-full rounded-3xl object-cover object-top shadow-xl" />
              <div className="absolute -bottom-6 left-6 flex items-center gap-3 bg-char px-6 py-4 text-white shadow-xl">
                <img src="/brand/v5-logo-white.png" alt="V5 Business Hub" width={182} height={178} loading="lazy" className="h-12 w-auto" />
                <div>
                  <p className="font-latin text-sm font-semibold text-brand-2">Business Hub</p>
                  <p className="text-sm text-white/70">القرية الذكية</p>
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
            <Head
              kicker="Availability & Prices"
              title="أسعار V5 القرية الذكية – المكاتب والمحلات المتاحة"
              sub="اختار نوع الوحدة وشوف المساحة والسعر والمقدم والقسط الشهري لكل وحدة متاحة دلوقتي."
              center
            />
            <div className="mb-10 grid gap-5 md:grid-cols-2">
              {[
                { t: "مكاتب إدارية", from: START.office, area: START.officeArea, ppm: "160,000", img: "/images/v5-business-hub-smart-village.webp", alt: "مكاتب إدارية للبيع في القرية الذكية – V5" },
                { t: "محلات تجارية", from: START.retail, area: START.retailArea, ppm: "170,000", img: "/images/v5-entrance-dusk.webp", alt: "محلات للبيع في القرية الذكية – V5 Business Hub" },
              ].map((k, i) => (
                <article key={k.t} className={`relative isolate overflow-hidden rounded-3xl p-7 text-white ${i === 0 ? "bg-char" : "bg-ink"}`}>
                  <img src={k.img} alt={k.alt} loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-35" />
                  <div className="absolute inset-0 -z-10 bg-gradient-to-l from-ink via-ink/80 to-transparent" />
                  <h3 className="text-2xl font-bold">{k.t}</h3>
                  <p className="mt-1 text-sm text-white/70">مساحات تبدأ من {k.area} م² · <span className="whitespace-nowrap">سعر المتر من {k.ppm} ج</span></p>
                  <p className="mt-5 text-xs text-white/60">تبدأ من</p>
                  <p className="font-latin text-4xl font-bold text-brand-2" dir="ltr">{fmt(k.from)} <span className="text-base font-medium text-white">EGP</span></p>
                  <p className="mt-3 text-sm text-white/80"><span className="whitespace-nowrap">مقدم {fmt(Math.round(k.from * 0.1))} ج</span> · <span className="whitespace-nowrap">قسط شهري من {fmt(plan(k.from).monthly)} ج</span></p>
                </article>
              ))}
            </div>
            <UnitsCatalog />
            <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-6 text-ink/50">* {C.priceNote}</p>
          </div>
        </section>

        {/* PAYMENT */}
        <section id="payment" className="relative isolate overflow-hidden bg-char py-20 sm:py-28">
          <img src="/images/v5-offices-smart-village.webp" alt="" aria-hidden loading="lazy" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-10" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker="Payment Plan" title="نظام السداد في V5 – مكاتب بالتقسيط في القرية الذكية" light />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { v: "10%", t: "مقدم", d: "عند التعاقد" },
                { v: "10%", t: "بعد 12 شهر", d: "دفعة تانية بعد سنة من التعاقد" },
                { v: "80%", t: "على 4 سنين", d: "أقساط على 48 شهر" },
              ].map((p, i) => (
                <div key={p.t} className="relative border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <span className="absolute top-0 right-0 bg-brand px-3 py-1 font-latin text-sm font-bold text-white">0{i + 1}</span>
                  <p className="mt-6 font-latin text-5xl font-bold text-brand-2">{p.v}</p>
                  <p className="mt-2 text-xl font-bold text-white">{p.t}</p>
                  <p className="mt-1 text-white/65">{p.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 grid items-center gap-6 rounded-3xl bg-white p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <p className="text-sm font-semibold text-brand">مثال على مكتب {START.officeArea} م²</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  {[
                    { l: "المقدم 10%", v: ex.down },
                    { l: "بعد سنة 10%", v: ex.afterYear },
                    { l: "القسط الشهري", v: ex.monthly },
                  ].map((x) => (
                    <div key={x.l} className="rounded-2xl bg-sand p-3 sm:p-4">
                      <p className="font-latin text-lg font-bold text-char sm:text-2xl" dir="ltr">{fmt(x.v)}</p>
                      <p className="mt-1 text-xs text-ink/60 sm:text-sm">{x.l}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-ink/50">إجمالي الوحدة {fmt(START.office)} جنيه – القسط الشهري تقريبي لـ 80% على 48 شهر.</p>
              </div>
              <div className="flex flex-col gap-3">
                <WaButton source="payment" label="ابعتلي خطة السداد واتساب" className="btn btn-wa px-6 py-3.5" />
                <CallButton source="payment" className="btn btn-brand px-6 py-3.5" />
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
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-char text-brand-2 transition group-hover:bg-brand group-hover:text-white">
                      <I className="h-6 w-6" />
                    </span>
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
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-2" />
                    <span className="leading-7">{p}</span>
                  </li>
                ))}
              </ul>
              <div className="min-h-[360px] overflow-hidden rounded-3xl border border-white/10">
                <iframe
                  title={C.location.mapTitle}
                  src="https://www.google.com/maps?q=Smart+Village,+Cairo-Alexandria+Desert+Road,+Giza&z=14&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[360px] w-full grayscale-[30%]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <Head kicker="Gallery" title="صور V5 Business Hub" center />
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {[
                { src: "/images/v5-glass-facade.webp", alt: "واجهة V5 الزجاجية – القرية الذكية" },
                { src: "/images/v5-offices-smart-village.webp", alt: "مكاتب وواجهات V5 – مكاتب للبيع في القرية الذكية" },
                { src: "/images/v5-plaza.webp", alt: "الممشى التجاري في V5 القرية الذكية" },
                { src: "/images/v5-entrance-dusk.webp", alt: "مدخل V5 والمحلات التجارية" },
              ].map((im) => (
                <img key={im.src} src={im.src} alt={im.alt} loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover object-top shadow-md transition hover:scale-[1.02]" />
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
              <img src="/brand/naeem-logo-white.png" alt="نعيم للتطوير العقاري – Naeem Developments" width={708} height={186} loading="lazy" className="h-16 w-auto sm:h-20" />
              <p className="mt-5 text-center text-white/70">المطوّر العقاري لمشروع V5 Business Hub – القرية الذكية</p>
            </div>
          </div>
        </section>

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
                <WaButton source="footer-cta" className="btn btn-wa px-7 py-3.5" />
                <CallButton source="footer-cta" className="btn btn-ghost px-7 py-3.5" />
              </div>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
              <p className="mb-5 text-xl font-bold text-char">احجز وحدتك في V5</p>
              <LeadForm source="footer-cta" />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-28 pt-10 text-sm text-white/60 sm:pb-10">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:px-6">
          <p className="leading-7">{C.disclosure}</p>
          <p className="leading-7">{C.priceNote}</p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <p>© {new Date().getFullYear()} {SITE.brand} – وسيط عقاري مستقل</p>
            <div className="flex items-center gap-4">
              <PrivacyLink className="hover:text-brand-2" />
              <a href={`tel:${SITE.phoneIntl}`} dir="ltr" className="text-brand-2">{SITE.phone}</a>
            </div>
          </div>
          <p className="text-center text-xs text-white/40" dir="ltr">
            Designed &amp; Managed by{" "}
            <a href={SITE.agencyUrl} target="_blank" rel="nofollow noopener" className="hover:text-white/70">{SITE.agencyName}</a>
          </p>
        </div>
      </footer>
    </>
  );
}
