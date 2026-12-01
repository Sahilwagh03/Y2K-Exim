import { NextResponse } from "next/server";
import { cleanLead, isValidKey, istTime, listLeads, saveLead } from "@/lib/leads";

// POST /api/lead  <- popup form on /guides pages (form-encoded or JSON)
export async function POST(req: Request) {
  let data: Record<string, unknown> = {};
  const type = req.headers.get("content-type") || "";
  try {
    if (type.includes("application/json")) data = await req.json();
    else data = Object.fromEntries((await req.formData()).entries());
  } catch {
    return NextResponse.json({ ok: false, error: "bad body" }, { status: 400 });
  }
  if (data.website) return NextResponse.json({ ok: true }); // honeypot: bots fill hidden field
  const lead = cleanLead(data);
  if (!lead) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  await saveLead(lead);
  return NextResponse.json({ ok: true });
}

// GET /api/lead?key=...&format=csv  -> Excel-friendly CSV download
export async function GET(req: Request) {
  const url = new URL(req.url);
  if (!isValidKey(url.searchParams.get("key"))) return new NextResponse("Not found", { status: 404 });
  const leads = await listLeads();
  const esc = (v: string) => `"${String(v).replace(/"/g, '""').replace(/^[=+\-@]/, "'$&")}"`;
  const rows = [["Time (IST)", "Name", "WhatsApp", "City", "Problem", "Source", "Page"]].concat(
    leads.map((l) => [istTime(l.time), l.name, l.phone, l.city, l.problem, l.source, l.page]),
  );
  const csv = "﻿" + rows.map((r) => r.map(esc).join(",")).join("\r\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="y2k-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
