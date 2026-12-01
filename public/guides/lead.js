/* Lead form: guide khulte hi 5 sec baad aata hai. Band (×) karo to har 5 sec mein wapas.
   Ek baar submit ho gaya to is phone/browser pe dobara kabhi nahi. Data -> Google Sheet (config.js: sheetUrl). */
(function () {
  const C = window.Y2K || {};
  const KEY = "y2k_lead_done";
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  if (store.get(KEY) === "1") return;
  const EVERY = (C.popupEverySeconds || 5) * 1000;
  const guide = document.body.dataset.guide || location.pathname.split("/").pop().replace(".html", "");

  const wrap = document.createElement("div");
  wrap.className = "ld-ov";
  wrap.innerHTML = `
  <div class="ld-m" role="dialog" aria-modal="true" aria-labelledby="ldT">
    <button class="ld-x" type="button" aria-label="Band karo">×</button>
    <div class="ld-top"><img src="logo.png" alt=""><div><b id="ldT">Export mein help chahiye?</b><span>Y2K Exim team aapse WhatsApp/call pe baat karegi</span></div></div>
    <div class="ld-usp">₹0 advance · pehle kaam, phir payment</div>
    <form class="ld-f" novalidate>
      <label>Aapka naam*<input name="name" autocomplete="name" required maxlength="80"></label>
      <label>WhatsApp number*<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10 digit mobile" maxlength="16"></label>
      <label>City<input name="city" autocomplete="address-level2" maxlength="60"></label>
      <label>Aap kya karte ho?<select name="role"><option value="">Chuniye</option><option>Already export karta hoon</option><option>Export shuru karna hai</option><option>Manufacturer hoon</option><option>Trader hoon</option><option>Importer hoon</option><option>Student / seekh raha hoon</option></select></label>
      <label>Kis cheez mein help chahiye?<select name="need"><option value="">Chuniye</option><option>IGST refund atka hai</option><option>IEC / GST / LUT / AD Code registration</option><option>Customs clearance / freight</option><option>RoDTEP / Duty Drawback</option><option>DGFT licence (AA / EPCG)</option><option>FSSAI / APEDA / certificates</option><option>Pehli shipment ka poora process</option><option>Kuch aur</option></select></label>
      <label>Product (optional)<input name="product" maxlength="80" placeholder="jaise onion powder, garments…"></label>
      <p class="ld-err" hidden></p>
      <button class="ld-b" type="submit">Submit karo</button>
      <p class="ld-n">Submit karke aap Y2K Exim ko aapse contact karne ki permission dete ho. Aapka number kisi aur ko nahi diya jaata.</p>
    </form>
    <div class="ld-ok" hidden><div class="ld-tick">✓</div><b>Thank you!</b><p>Y2K Exim team jald aapse contact karegi. Abhi baat karni hai?</p><a class="ld-wa" target="_blank" rel="noopener">💬 WhatsApp karo</a><button class="ld-b2" type="button">Guide padho</button></div>
  </div>`;
  document.body.appendChild(wrap);
  const q = (s) => wrap.querySelector(s);
  let timer = null, done = false;

  function open() { if (done) return; wrap.classList.add("show"); document.documentElement.style.overflow = "hidden"; }
  function close() { wrap.classList.remove("show"); document.documentElement.style.overflow = ""; if (!done) { clearTimeout(timer); timer = setTimeout(open, EVERY); } }
  timer = setTimeout(open, EVERY);
  q(".ld-x").onclick = close;
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("show")) close(); });

  const waText = (d) => `Hi Y2K Exim, main ${d.name}${d.city ? " (" + d.city + ")" : ""}. ${d.need || "Export mein help chahiye"}.${d.product ? " Product: " + d.product + "." : ""} (Guide: ${guide})`;

  q(".ld-f").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, err = q(".ld-err");
    const d = Object.fromEntries(new FormData(f).entries());
    Object.keys(d).forEach((k) => (d[k] = String(d[k]).trim()));
    const digits = d.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    if (!d.name) { err.textContent = "Apna naam likho."; err.hidden = false; return; }
    if (!/^[6-9]\d{9}$/.test(digits)) { err.textContent = "Sahi 10 digit mobile number likho."; err.hidden = false; return; }
    err.hidden = true; d.phone = digits;
    const btn = q(".ld-b"); btn.disabled = true; btn.textContent = "Bhej rahe hain…";
    const payload = new URLSearchParams(Object.assign({}, d, { guide, page: location.href.split("?")[0], ua: navigator.userAgent.slice(0, 180) }));
    if (C.sheetUrl) {
      try { await fetch(C.sheetUrl, { method: "POST", mode: "no-cors", body: payload }); }
      catch (x) { btn.disabled = false; btn.textContent = "Submit karo"; err.textContent = "Internet check karke dobara try karo."; err.hidden = false; return; }
    }
    done = true; clearTimeout(timer); store.set(KEY, "1");
    const wa = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(waText(d));
    q(".ld-wa").href = wa; f.hidden = true; q(".ld-ok").hidden = false;
    if (!C.sheetUrl) window.open(wa, "_blank");
  });
  q(".ld-b2").onclick = () => { wrap.classList.remove("show"); document.documentElement.style.overflow = ""; };
})();
