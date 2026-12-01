"use client";

/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import { REEL_GUIDES } from "@/constants/guides";

interface GuidesClientProps {
  whatsappUrl: string;
}

const ISSUES = [
  { icon: "fa-indian-rupee-sign", title: "IGST refund pending", text: "Refund months se atka hai? Root cause dhoondh ke clear karwate hain." },
  { icon: "fa-triangle-exclamation", title: "SB001–SB009 errors", text: "Invoice / GSTIN mismatch, EGM aur bank validation issues." },
  { icon: "fa-ship", title: "Container stuck at port", text: "Customs query, documents ya detention — clearance turant." },
  { icon: "fa-file-invoice", title: "Shipping bill mistakes", text: "Amendment, RoDTEP / drawback claim chhoot gaya ho to bhi." },
  { icon: "fa-stamp", title: "DGFT licences & EO", text: "Advance Authorisation, EPCG, EO extension aur closure." },
  { icon: "fa-id-card", title: "First-time export setup", text: "IEC, GST + LUT, AD Code, ICEGATE, RCMC — sab ek jagah." },
];

export default function GuidesClient({ whatsappUrl }: GuidesClientProps) {
  const [query, setQuery] = useState("");

  // Direct link from a reel/DM: /guides?reel=export or ?reel=ONION
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("reel")?.toLowerCase();
    if (!want) return;
    const hit = REEL_GUIDES.find((g) => g.id === want || g.keyword.toLowerCase() === want);
    if (hit) window.location.replace(`/guides/${hit.id}`);
  }, []);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return REEL_GUIDES.filter((g) => !q || `${g.title} ${g.keyword} ${g.tags}`.toLowerCase().includes(q));
  }, [query]);

  const waHref = `${whatsappUrl}?text=${encodeURIComponent("Hi Y2K Exim, mujhe export/import case mein help chahiye.")}`;

  return (
    <div className="min-h-screen bg-kc-paper text-kc-ink antialiased">
      <link rel="stylesheet" href="/guides/lead.css" />

      {/* Top bar — same brand lockup as the main site */}
      <header className="sticky top-0 z-50 bg-gradient-to-r from-kc-navy-900 to-kc-navy-700 shadow-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
          <a href="/" className="flex items-center gap-3">
            <img src="/img/y2k-logo.webp" alt="Y2K Exim Logo" className="h-10 w-10 rounded-full border border-white/20 object-cover shadow-sm" />
            <div className="flex flex-col">
              <span className="font-display text-base font-extrabold leading-none tracking-wide text-white md:text-lg">Y2k Exim</span>
              <span className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.2em] text-kc-gold md:text-[9px]">Services Pvt Ltd</span>
            </div>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white shadow hover:bg-emerald-600"
          >
            <i className="fab fa-whatsapp text-base" aria-hidden="true" />
            <span className="hidden sm:inline">Talk to an expert</span>
            <span className="sm:hidden">WhatsApp</span>
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-14">
        {/* Hero — compact */}
        <section className="pb-5 pt-6 md:pt-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-kc-orange">Export-import experts · since 2000</p>
          <h1 className="mt-2 max-w-3xl font-display text-[27px] font-bold leading-tight md:text-5xl">
            Export ki koi bhi problem? <span className="text-kc-orange">Hum solve karte hain.</span>
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-600 md:text-base">
            IGST refund se lekar port clearance tak — 5,000+ exporters ke mushkil se mushkil case humne close kiye hain.
            Aapke case pe kaam shuru karne ke liye koi advance fees nahi.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[13px] font-semibold text-stone-700">
            <span><i className="fas fa-circle-check mr-1.5 text-emerald-600" aria-hidden="true" />No advance fees</span>
            <span><i className="fas fa-circle-check mr-1.5 text-emerald-600" aria-hidden="true" />PAN-India customs &amp; DGFT</span>
            <span><i className="fas fa-circle-check mr-1.5 text-emerald-600" aria-hidden="true" />Nhava Sheva · Mundra · Chennai</span>
          </div>
        </section>

        {/* Issues we solve */}
        <section aria-labelledby="issues" className="pb-6">
          <h2 id="issues" className="mb-3 text-sm font-extrabold uppercase tracking-wider text-stone-500">Issues we solve</h2>
          <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-3">
            {ISSUES.map((it) => (
              <div key={it.title} className="flex items-center gap-2.5 rounded-2xl border border-stone-200 bg-white p-2.5 shadow-sm sm:items-start sm:gap-3 sm:p-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-kc-blue-100 text-sm text-kc-orange sm:h-10 sm:w-10 sm:rounded-xl sm:text-base">
                  <i className={`fas ${it.icon}`} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[12.5px] font-bold leading-tight sm:text-[15px] sm:leading-snug">{it.title}</p>
                  <p className="mt-0.5 hidden text-[13px] leading-snug text-stone-600 sm:block">{it.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Reel guides */}
        <section aria-labelledby="guides" className="rounded-3xl bg-kc-navy-900 p-4 text-white md:p-6">
          <div className="flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 id="guides" className="font-display text-2xl font-bold">Free guides from our reels</h2>
              <p className="text-sm text-stone-300">Reel mein jo guide boli thi, yahan milegi — padho ya PDF download karo.</p>
            </div>
          </div>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Keyword search karo (jaise EXPORT, ONION)…"
            autoComplete="off"
            aria-label="Search guides"
            className="mb-4 mt-4 w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-[15px] text-white placeholder:text-stone-400 outline-none focus:border-kc-gold"
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {list.map((g) => (
              <a
                key={g.id}
                href={`/guides/${g.id}`}
                className="block overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:-translate-y-0.5 hover:border-kc-gold"
              >
                <div className="relative aspect-[9/14] bg-stone-800 bg-cover bg-center" style={{ backgroundImage: `url('${g.thumb}')` }}>
                  <span className="absolute bottom-2 left-2 rounded-md bg-kc-gold px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-black">
                    {g.keyword}
                  </span>
                </div>
                <div className="p-2.5 text-[13px] font-semibold leading-snug">{g.title}</div>
              </a>
            ))}
          </div>
          {list.length === 0 && <p className="py-8 text-center text-stone-400">Koi guide nahi mili. Keyword dobara check karo.</p>}
        </section>

        {/* CTA */}
        <section className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between md:p-6">
          <div>
            <p className="font-display text-xl font-bold">Aapka case kitna bhi uljha ho, ek baar baat karo.</p>
            <p className="mt-1 text-sm text-stone-600">
              Apna issue WhatsApp pe bhejo — hamari team review karke raasta batayegi. Advance fees zero.
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-shrink-0 items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 font-bold text-white shadow hover:bg-emerald-600"
          >
            <i className="fab fa-whatsapp text-lg" aria-hidden="true" /> +91 77749 88189
          </a>
        </section>

        <p className="mt-6 text-center text-xs leading-relaxed text-stone-500">
          Guides free aur sirf educational hain. Rules badalte rehte hain — koi bhi bada decision lene se pehle latest notice ya
          expert se confirm karein. ·{" "}
          <a href="/" className="font-semibold text-kc-orange">y2kexim.com</a>
        </p>
      </main>

      <Script src="/guides/config.js" strategy="afterInteractive" />
      <Script src="/guides/lead.js" strategy="afterInteractive" />
    </div>
  );
}
