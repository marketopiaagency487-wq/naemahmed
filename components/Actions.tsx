"use client";

import { Headset, MessageCircle, Phone } from "lucide-react";
import { SITE, hotlineLink, telLink, track, waLink, type Lang, type Project } from "@/lib/site";
import { UI } from "@/lib/ui";

type P = { source: string; lang: Lang; project: Project; className?: string; label?: string; msg?: string };

export function WaButton({ source, lang, project, className = "btn btn-wa px-6 py-3", label, msg }: P) {
  return (
    <a href={waLink(msg, lang, project)} target="_blank" rel="noopener" onClick={() => track("whatsapp_click", { source, project })} className={className}>
      <MessageCircle className="h-5 w-5" /> {label ?? UI[lang].waCta}
    </a>
  );
}

export function CallButton({ source, lang, project, className = "btn btn-brand px-6 py-3", label }: P) {
  return (
    <a href={telLink} onClick={() => track("call_click", { source, project })} className={className}>
      <Phone className="h-5 w-5" /> {label ?? UI[lang].callCta}
    </a>
  );
}

export function PrivacyLink({ lang, className = "" }: { lang: Lang; className?: string }) {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("open-privacy"))} className={className}>
      {UI[lang].privacy}
    </button>
  );
}

export function HotlineButton({ source, lang, project, className = "btn btn-ghost px-6 py-3" }: Omit<P, "label" | "msg">) {
  return (
    <a href={hotlineLink} onClick={() => track("call_click", { source: `${source}-hotline`, project })} className={className}>
      <Headset className="h-5 w-5" /> {lang === "ar" ? "الخط الساخن" : "Hotline"} <span className="font-latin" dir="ltr">{SITE.hotline}</span>
    </a>
  );
}
