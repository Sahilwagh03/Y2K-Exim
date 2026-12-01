"use client";

import React, { useEffect, useMemo, useState } from "react";
import { REEL_GUIDES } from "@/constants/guides";

interface GuidesClientProps {
  whatsappUrl: string;
}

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

  const waHref = `${whatsappUrl}?text=${encodeURIComponent("Hi Y2K Exim, mujhe export ke baare mein help chahiye.")}`;

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_50%_-10%,#1d2a4a_0%,#0b1020_55%)] text-[#f2f4f8] antialiased">
      <div className="mx-auto max-w-[960px] px-4 pb-16 pt-7">
        <header className="mb-5 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/guides/logo.png"
            alt="Y2K Exim logo"
            className="mx-auto mb-3 h-[84px] w-[84px] rounded-full border-[3px] border-[#ff7a00] object-cover shadow-[0_0_30px_rgba(255,122,0,.35)]"
          />
          <h1 className="text-[22px] font-extrabold">@y2keximofficial</h1>
          <p className="mt-1.5 text-sm text-[#97a2ba]">Reel mein jo guide boli thi, yahan milegi 👇</p>
          <span className="mt-3 inline-block rounded-full bg-gradient-to-r from-[#ff7a00] to-[#ff4d2e] px-3.5 py-1.5 text-[13px] font-extrabold text-[#111]">
            ₹0 advance · pehle kaam, phir payment
          </span>
        </header>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Reel ka keyword ya naam search karo (jaise EXPORT)..."
          autoComplete="off"
          aria-label="Search guides"
          className="mb-5 mt-4 w-full rounded-xl border border-[#23304d] bg-[#131b30] px-4 py-3.5 text-[15px] text-[#f2f4f8] outline-none focus:border-[#ff7a00]"
        />

        <div className="grid grid-cols-[repeat(auto-fill,minmax(150px,1fr))] gap-3">
          {list.map((g) => (
            <a
              key={g.id}
              href={`/guides/${g.id}`}
              className="block overflow-hidden rounded-[14px] border border-[#23304d] bg-[#131b30] transition hover:-translate-y-0.5 hover:border-[#ff7a00]"
            >
              <div
                className="relative aspect-[9/14] bg-[#1a2340] bg-cover bg-center"
                style={{ backgroundImage: `url('${g.thumb}')` }}
              >
                <span className="absolute bottom-2 left-2 rounded-md bg-[#ff7a00] px-2 py-0.5 text-[11px] font-extrabold tracking-wide text-[#111]">
                  {g.keyword}
                </span>
              </div>
              <div className="p-2.5 text-[13px] font-semibold leading-snug">{g.title}</div>
            </a>
          ))}
        </div>
        {list.length === 0 && (
          <p className="py-10 text-center text-[#97a2ba]">Koi reel nahi mili. Keyword dobara check karo.</p>
        )}

        <div className="mt-8 rounded-2xl border border-[#23304d] bg-[#131b30] p-5 text-center">
          <b className="mb-1 block text-base">IGST refund atka hai? Container port pe ruka hai?</b>
          <p className="text-[13px] text-[#97a2ba]">
            IEC, customs clearance, RoDTEP, drawback, DGFT licence — Y2K Exim 2000 se exporters ke saath.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block rounded-xl bg-[#18c26a] px-5 py-3 font-extrabold text-white"
          >
            💬 WhatsApp karo
          </a>
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-[#97a2ba]">
          ℹ️ Saari guides free aur sirf educational hain. Rules badalte rehte hain — bada decision lene se pehle latest
          notice ya expert se confirm karein.
        </p>
      </div>
    </main>
  );
}
