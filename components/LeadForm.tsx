"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { SITE, telLink, track, waLink, type Lang, type Project } from "@/lib/site";
import { PROJ, UI } from "@/lib/ui";

export default function LeadForm({ source, lang, project, dark = false }: { source: string; lang: Lang; project: Project; dark?: boolean }) {
  const t = UI[lang];
  const P = PROJ[project][lang];
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [unit, setUnit] = useState(P.units[0]);
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");

  function valid() {
    const p = phone.replace(/[\s-]/g, "");
    if (name.trim().length < 2) return t.errName;
    if (!/^(\+?\d{8,15})$/.test(p)) return t.errPhone;
    return "";
  }

  function go(kind: "wa" | "call") {
    if (hp) return; // honeypot
    const e = valid();
    setErr(e);
    if (e) return;
    const q = new URLSearchParams({ n: name.trim(), u: unit, via: kind, p: project }).toString();
    try { sessionStorage.setItem("v5_popup", "1"); } catch {}
    track("lead_form", { source, unit, via: kind, project });
    if (kind === "wa") {
      track("whatsapp_click", { source: `${source}-form`, project });
      window.open(waLink(P.waMsg(name.trim(), phone.trim(), unit), lang, project), "_blank", "noopener");
    } else {
      track("call_click", { source: `${source}-form`, project });
      window.location.href = telLink;
    }
    router.push(`${lang === "ar" ? "" : "/en"}/thank-you?${q}`);
  }

  const label = dark ? "text-white/80" : "text-ink/70";

  return (
    <form onSubmit={(e) => { e.preventDefault(); go("wa"); }} className="space-y-3" noValidate>
      <label className="block">
        <span className={`mb-1 block text-sm ${label}`}>{t.name}</span>
        <input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder={t.namePh} />
      </label>
      <label className="block">
        <span className={`mb-1 block text-sm ${label}`}>{t.phone}</span>
        <input className="field text-start" dir="ltr" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="01xxxxxxxxx" style={{ textAlign: lang === "ar" ? "right" : "left" }} />
      </label>
      <label className="block">
        <span className={`mb-1 block text-sm ${label}`}>{t.unit}</span>
        <select className="field" value={unit} onChange={(e) => setUnit(e.target.value)}>
          {P.units.map((u) => <option key={u}>{u}</option>)}
        </select>
      </label>
      <input type="text" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" aria-hidden />
      {err && <p className="text-sm font-medium text-red-500">{err}</p>}
      <div className="grid grid-cols-2 gap-3 pt-1">
        <button type="button" onClick={() => go("wa")} className="btn btn-wa py-3.5 text-base">
          <MessageCircle className="h-5 w-5" /> {t.whatsapp}
        </button>
        <button type="button" onClick={() => go("call")} className="btn btn-brand py-3.5 text-base">
          <Phone className="h-5 w-5" /> {t.call}
        </button>
      </div>
      <p className={`text-center text-xs ${dark ? "text-white/50" : "text-ink/50"}`}>
        {t.agree}{" "}
        <button type="button" onClick={() => window.dispatchEvent(new Event("open-privacy"))} className="underline">{t.privacy}</button>{" "}
        · <span dir="ltr">{SITE.phone}</span>
      </p>
    </form>
  );
}
