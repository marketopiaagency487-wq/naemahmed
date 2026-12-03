"use client";

import { useSearchParams } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { route, type Lang, type Project } from "@/lib/site";
import { PROJ, UI } from "@/lib/ui";
import { CallButton, WaButton } from "./Actions";

export default function ThanksBody({ lang }: { lang: Lang }) {
  const sp = useSearchParams();
  const t = UI[lang];
  const name = sp.get("n") ?? "";
  const unit = sp.get("u") ?? "";
  const via = sp.get("via");
  const project: Project = sp.get("p") === "ready" ? "ready" : "v5";
  return (
    <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-ink px-4 py-16">
      <img src={project === "v5" ? "/images/v5-glass-facade.webp" : "/images/northside-smart-village.webp"} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full object-cover opacity-25" />
      <div className="w-full max-w-lg rounded-3xl bg-white p-8 text-center shadow-2xl">
        <div className="mx-auto mb-4 inline-block rounded-2xl bg-char px-5 py-3">
          <img src="/brand/naeem-logo-white.png" alt="Naeem Developments" width={708} height={186} className="h-10 w-auto" />
        </div>
        <CheckCircle2 className="mx-auto h-14 w-14 text-wa" />
        <h1 className="mt-4 text-2xl font-bold text-char">{t.thanks.title(name)}</h1>
        <p className="mt-3 leading-8 text-ink/70">{via === "call" ? t.thanks.call : t.thanks.wa}</p>
        {unit && (
          <div className="mt-5 rounded-2xl bg-sand p-4 text-sm">
            <p className="text-ink/60">{t.thanks.interest}</p>
            <p className="mt-1 font-bold text-char">{unit} – {PROJ[project][lang].name}</p>
          </div>
        )}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <WaButton source="thank-you" lang={lang} project={project} className="btn btn-wa py-3" label={t.whatsapp} />
          <CallButton source="thank-you" lang={lang} project={project} className="btn btn-brand py-3" label={t.call} />
        </div>
        <a href={route(lang, project)} className="mt-6 inline-block text-sm text-ink/50 underline">{t.thanks.back}</a>
      </div>
    </main>
  );
}
