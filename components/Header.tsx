"use client";

import { useEffect, useState } from "react";
import { Globe, Headset, Menu, Phone, X } from "lucide-react";
import { SITE, hotlineLink, route, telLink, track, type Lang, type Project } from "@/lib/site";
import { UI } from "@/lib/ui";

export default function Header({ lang, project, nav }: { lang: Lang; project: Project; nav: { href: string; label: string }[] }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const t = UI[lang];

  useEffect(() => {
    const f = () => setSolid(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  const other = route(t.langSwitch.lang, project);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition ${solid || open ? "bg-ink/95 shadow-lg backdrop-blur" : "bg-transparent"}`}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <a href={route(lang, project)} className="flex shrink-0 items-center gap-3">
          <img src="/brand/naeem-logo-white.png" alt={lang === "ar" ? "نعيم للتطوير العقاري Naeem Developments" : "Naeem Developments"} width={708} height={186} className="h-8 w-auto sm:h-9" />
          {project === "v5" ? (
            <>
              <span className="hidden h-8 w-px bg-white/25 sm:block" />
              <img src="/brand/v5-logo-white.png" alt="V5 Business Hub" width={182} height={178} className="hidden h-10 w-auto sm:block" />
            </>
          ) : (
            <>
              <span className="hidden h-8 w-px bg-white/25 sm:block" />
              <span className="hidden font-latin text-sm leading-tight tracking-[0.18em] text-white sm:block" dir="ltr">NORTHSIDE<br /><span className="text-brand-2">ARC</span></span>
            </>
          )}
        </a>
        <nav className="hidden items-center gap-6 text-sm text-white/85 xl:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-brand-2">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={other} hrefLang={t.langSwitch.lang} className="hidden items-center gap-1.5 rounded-full border border-white/30 px-3 py-2 text-sm text-white hover:bg-white/10 sm:inline-flex">
            <Globe className="h-4 w-4" /> {t.langSwitch.label}
          </a>
          <a href={hotlineLink} onClick={() => track("call_click", { source: "header-hotline", project })} className="hidden items-center gap-1.5 rounded-full border border-brand/60 px-3 py-2 text-sm font-bold text-brand-2 hover:bg-brand/10 md:inline-flex">
            <Headset className="h-4 w-4" /> <span className="font-latin">{SITE.hotline}</span>
          </a>
          <a href={telLink} onClick={() => track("call_click", { source: "header", project })} className="btn btn-brand px-4 py-2 text-sm">
            <Phone className="h-4 w-4" />
            <span dir="ltr" className="font-latin">{SITE.phone}</span>
          </a>
          <button onClick={() => setOpen(!open)} aria-label={t.menu} className="grid h-10 w-10 place-items-center rounded-full text-white xl:hidden">
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-white/10 px-4 pb-4 xl:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-white/90">{n.label}</a>
          ))}
          <a href={hotlineLink} className="flex items-center gap-2 border-b border-white/5 py-3 text-white/90">
            <Headset className="h-4 w-4 text-brand-2" /> {lang === "ar" ? "الخط الساخن" : "Hotline"} <span className="font-latin">{SITE.hotline}</span>
          </a>
          <a href={other} hrefLang={t.langSwitch.lang} className="flex items-center gap-2 py-3 text-brand-2">
            <Globe className="h-4 w-4" /> {t.langSwitch.label}
          </a>
        </nav>
      )}
    </header>
  );
}
