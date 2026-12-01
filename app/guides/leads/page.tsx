import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidKey, istTime, listLeads } from "@/lib/leads";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Leads",
  robots: { index: false, follow: false },
};

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ key?: string }> }) {
  const { key } = await searchParams;
  if (!isValidKey(key)) notFound();
  const leads = await listLeads();
  const today = new Date().toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" });
  const todayCount = leads.filter((l) => new Date(l.time).toLocaleDateString("en-IN", { timeZone: "Asia/Kolkata" }) === today).length;

  return (
    <div className="min-h-screen bg-kc-paper text-kc-ink">
      <header className="bg-gradient-to-r from-kc-navy-900 to-kc-navy-700 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/y2k-logo.webp" alt="Y2K Exim" className="h-9 w-9 rounded-full border border-white/20" />
            <div>
              <p className="font-display text-base font-extrabold leading-none">Website Leads</p>
              <p className="mt-0.5 text-[10px] font-bold uppercase tracking-[0.2em] text-kc-gold">Y2k Exim · guides popup</p>
            </div>
          </div>
          <a
            href={`/api/lead?key=${encodeURIComponent(key!)}`}
            className="rounded-full bg-emerald-500 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-600"
          >
            <i className="fas fa-file-excel mr-1.5" aria-hidden="true" />Download Excel
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5">
        <div className="mb-4 flex flex-wrap gap-3">
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-sm"><b className="text-2xl">{leads.length}</b><span className="ml-2 text-sm text-stone-500">total leads</span></div>
          <div className="rounded-2xl border border-stone-200 bg-white px-4 py-3 shadow-sm"><b className="text-2xl text-kc-orange">{todayCount}</b><span className="ml-2 text-sm text-stone-500">aaj</span></div>
          <a href="" className="self-center text-sm font-semibold text-kc-orange">↻ Refresh</a>
        </div>

        {leads.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-stone-300 bg-white p-8 text-center text-stone-500">Abhi koi lead nahi aayi. Jaise hi koi form bharega, yahan dikhega.</p>
        ) : (
          <div className="space-y-3">
            {leads.map((l, i) => (
              <div key={l.time + i} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-base font-bold">{l.name}{l.city && <span className="font-medium text-stone-500"> · {l.city}</span>}</p>
                    <p className="text-xs text-stone-500">{istTime(l.time)} · {l.source || "site"}</p>
                  </div>
                  <div className="flex gap-2">
                    <a href={`https://wa.me/91${l.phone}?text=${encodeURIComponent(`Hi ${l.name}, Y2K Exim se baat kar rahe hain. Aapne website pe bataya: "${l.problem.slice(0, 120)}"`)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg bg-emerald-500 px-3 py-1.5 text-sm font-bold text-white"><i className="fab fa-whatsapp mr-1" aria-hidden="true" />{l.phone}</a>
                    <a href={`tel:+91${l.phone}`} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-bold"><i className="fas fa-phone" aria-hidden="true" /><span className="sr-only">Call</span></a>
                  </div>
                </div>
                <p className="mt-2 whitespace-pre-wrap rounded-xl bg-kc-blue-100/60 px-3 py-2 text-sm leading-relaxed">{l.problem}</p>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
