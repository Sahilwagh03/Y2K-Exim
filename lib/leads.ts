import { get, list, put } from "@vercel/blob";

// Website leads (guides popup) stored as one private JSON file each in Vercel Blob store "y2k-leads".
export interface Lead {
  time: string; // ISO
  name: string;
  phone: string;
  city: string;
  problem: string;
  source: string;
  page: string;
  device: string;
}

const PREFIX = "leads/";
const cut = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);

export function cleanLead(input: Record<string, unknown>): Lead | null {
  const phone = cut(input.phone, 20).replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  const lead: Lead = {
    time: new Date().toISOString(),
    name: cut(input.name, 80),
    phone,
    city: cut(input.city, 60),
    problem: cut(input.problem, 600),
    source: cut(input.guide, 40),
    page: cut(input.page, 200),
    device: cut(input.ua, 180),
  };
  if (!lead.name || !/^[6-9]\d{9}$/.test(lead.phone) || lead.problem.length < 3) return null;
  return lead;
}

export async function saveLead(lead: Lead) {
  const stamp = lead.time.replace(/[:.]/g, "-");
  await put(`${PREFIX}${stamp}.json`, JSON.stringify(lead), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: true,
  });
}

export async function listLeads(): Promise<Lead[]> {
  const blobs: { pathname: string }[] = [];
  let cursor: string | undefined;
  do {
    const res = await list({ prefix: PREFIX, cursor, limit: 1000 });
    blobs.push(...res.blobs);
    cursor = res.hasMore ? res.cursor : undefined;
  } while (cursor);

  const leads = await Promise.all(
    blobs.map(async (b) => {
      try {
        const r = await get(b.pathname, { access: "private", useCache: false });
        if (!r || r.statusCode !== 200) return null;
        return JSON.parse(await new Response(r.stream).text()) as Lead;
      } catch {
        return null;
      }
    }),
  );
  return leads.filter((l): l is Lead => !!l).sort((a, b) => b.time.localeCompare(a.time));
}

// Comma-separated secret keys in env LEADS_KEYS (e.g. one for owner, one for client).
export function isValidKey(key: string | null | undefined) {
  const keys = (process.env.LEADS_KEYS || "").split(",").map((k) => k.trim()).filter(Boolean);
  return !!key && keys.includes(key);
}

export function istTime(iso: string) {
  return new Date(iso).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
