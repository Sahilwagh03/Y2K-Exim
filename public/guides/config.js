/* ================== SIRF YE FILE EDIT KARO ================== */
window.Y2K = {
  handle: "y2keximofficial",                 // Instagram username (bina @)
  whatsapp: "917774988189",                  // country code ke saath, bina + ke
  // Google Sheet ka Apps Script "Web app" URL (SETUP.md step 2). Khaali ho to form WhatsApp pe bhej dega.
  sheetUrl: "/api/lead",          // y2kexim.com API (Vercel Blob). Leads: /guides/leads?key=...
  popupEverySeconds: 15,                     // baaki site: itne sec baad form (band karne pe phir itne sec mein, submit tak)
  guidesPopupSeconds: 10                     // /guides aur keyword guide pages pe
};

// Nayi reel = sabse upar ek line. id = chhota naam (URL: ?reel=id). tags = search words.
// reel = Instagram reel ka link (post hone ke baad daalo).
window.REELS = [
  { id:"refund", keyword:"REFUND", title:"Export payment + IGST refund: paisa atakne na do", tags:"igst refund rodtep e-brc lc discrepancy bill of lading shipping bill sb005 payment export", link:"docs/refund.html", pdf:"files/Y2K-Payment-Refund-Guide.pdf", thumb:"thumbs/refund.jpg" },
  { id:"iec",    keyword:"IEC",    title:"Pehla export: ₹50,000 se pehle dollar tak", tags:"iec dgft first export start exporting buyer sample advance payment cha blue pottery jaipur handicraft", link:"docs/iec.html", pdf:"files/Y2K-First-Export-Guide.pdf", thumb:"thumbs/iec.jpg" },
  { id:"onion",  keyword:"ONION",  title:"Onion Powder business: trading se export tak", tags:"onion powder mahuva dehydrated garlic export food masala", link:"docs/onion.html",  pdf:"files/Y2K-Onion-Powder-Guide.pdf", thumb:"thumbs/onion.jpg" },
  { id:"export", keyword:"EXPORT", title:"Export ka poora process: packing se payment tak", tags:"export documents packing cbm container lcl igst refund shipping bill", link:"docs/export.html", pdf:"files/Y2K-Export-Guide.pdf", thumb:"thumbs/export.jpg" },
];
/* ============================================================ */
