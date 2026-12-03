"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, X } from "lucide-react";
import { SITE, telLink, track, waLink, type Lang, type Project } from "@/lib/site";
import { PROJ, UI } from "@/lib/ui";
import LeadForm from "./LeadForm";

export default function Overlays({ lang }: { lang: Lang }) {
  const path = usePathname() ?? "";
  const onThanks = path.includes("/thank-you");
  const project: Project = path.includes("northside-arc") ? "ready" : "v5";
  const t = UI[lang];
  const P = PROJ[project][lang];
  const [popup, setPopup] = useState(false);
  const [cookie, setCookie] = useState(false);
  const [privacy, setPrivacy] = useState(false);

  useEffect(() => {
    const open = () => setPrivacy(true);
    window.addEventListener("open-privacy", open);
    try { if (!localStorage.getItem("v5_cookie")) setCookie(true); } catch {}
    return () => window.removeEventListener("open-privacy", open);
  }, []);

  useEffect(() => {
    if (onThanks) return;
    let seen = false;
    try { seen = !!sessionStorage.getItem("v5_popup"); } catch {}
    if (seen) return;
    const show = () => {
      try {
        if (sessionStorage.getItem("v5_popup")) return;
        sessionStorage.setItem("v5_popup", "1");
      } catch {}
      setPopup(true);
      cleanup();
    };
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight >= 0.57) show();
    };
    const tm = window.setTimeout(show, 16000);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(tm);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [onThanks]);

  return (
    <>
      {/* أيقونات عائمة */}
      <div className="fixed bottom-5 end-5 z-40 flex flex-col gap-3">
        <a href={waLink(undefined, lang, project)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { source: "floating", project })} aria-label="WhatsApp"
          className="grid h-14 w-14 place-items-center rounded-full bg-wa text-white shadow-xl ring-4 ring-wa/20 transition hover:scale-105">
          <MessageCircle className="h-7 w-7" />
        </a>
        <a href={telLink} onClick={() => track("call_click", { source: "floating", project })} aria-label={`Call ${SITE.phone}`}
          className="grid h-14 w-14 place-items-center rounded-full bg-brand text-white shadow-xl ring-4 ring-brand/25 transition hover:scale-105">
          <Phone className="h-6 w-6" />
        </a>
      </div>

      {popup && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4 backdrop-blur-sm" onClick={() => setPopup(false)}>
          <div className="fade-up relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="relative grid h-32 place-items-center bg-char">
              <img src={P.popupImg} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-50" />
              <img src="/brand/naeem-logo-white.png" alt="Naeem Developments" width={708} height={186} className="relative h-12 w-auto" />
              <button onClick={() => setPopup(false)} aria-label={t.close} className="absolute end-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/40 text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6">
              <p className="text-xl font-bold text-char">{P.popupTitle}</p>
              <p className="mt-1 mb-4 text-sm text-ink/70">{P.popupSub}</p>
              <LeadForm source="popup" lang={lang} project={project} />
            </div>
          </div>
        </div>
      )}

      {privacy && (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/70 p-4" onClick={() => setPrivacy(false)}>
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-char">{t.privacy}</h2>
              <button onClick={() => setPrivacy(false)} aria-label={t.close} className="grid h-9 w-9 place-items-center rounded-full bg-sand">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3 text-sm leading-7 text-ink/80">
              <p>{t.disclosure}</p>
              {t.privacyBody.map(([b, s], i) => (
                <p key={b}><b>{b}</b> {s}{i === t.privacyBody.length - 1 && <> <span dir="ltr">{SITE.phone}</span>.</>}</p>
              ))}
              <p><b>{t.disclaimer}</b> {t.priceNote}</p>
            </div>
          </div>
        </div>
      )}

      {cookie && (
        <div className="fixed bottom-3 start-3 end-24 z-40 max-w-md rounded-2xl bg-ink/95 p-4 text-sm text-white shadow-2xl">
          <p className="leading-6 text-white/80">
            {t.cookie}{" "}
            <button onClick={() => setPrivacy(true)} className="text-brand-2 underline">{t.more}</button>
          </p>
          <button onClick={() => { try { localStorage.setItem("v5_cookie", "1"); } catch {} setCookie(false); }} className="btn btn-brand mt-3 px-6 py-2 text-sm">
            {t.ok}
          </button>
        </div>
      )}
    </>
  );
}
