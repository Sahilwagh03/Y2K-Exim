/* Lead form: page khulne ke 15 sec baad aata hai. Band (×) karo to 15 sec baad phir.
   Ek baar submit ho gaya to is phone/browser pe dobara nahi. Data -> Google Sheet (config.js: sheetUrl). */
(function () {
  if (window.__y2kLead) return; window.__y2kLead = true;
  if (/^\/guides\/leads/.test(location.pathname)) return; // leads dashboard pe form nahi
  const C = window.Y2K || {};
  const KEY = "y2k_lead_done_v2"; // v2: purane test/WhatsApp-fallback submits ko phir se form dikhe
  const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  const force = /[?&]form=1(?:&|$)/.test(location.search); // test: page?form=1 -> form 2 sec mein, chahe pehle submit kiya ho
  if (store.get(KEY) === "1" && !force) return;
  const EVERY = (C.popupEverySeconds || 15) * 1000;
  const FIRST = force ? 2000 : EVERY;
  const guide = document.body.dataset.guide || location.pathname.replace(/^\/+|\/+$/g, "") || "home";
  const logo = C.logo || "/guides/logo.png";

  const wrap = document.createElement("div");
  wrap.className = "ld-ov";
  wrap.innerHTML = `
  <div class="ld-m" role="dialog" aria-modal="true" aria-labelledby="ldT">
    <button class="ld-x" type="button" aria-label="Close">×</button>
    <div class="ld-top"><img src="${logo}" alt=""><div><b id="ldT">Apna issue batao</b><span>Y2K Exim · export-import experts since 2000</span></div></div>
    <p class="ld-lead">Refund atka ho, shipping bill error ho ya maal port pe ruka ho — kaisa bhi case ho, mushkil se mushkil bhi, hamari team solve karti hai. <b>Koi advance fees nahi.</b></p>
    <form class="ld-f" novalidate>
      <label>Aapka naam*<input name="name" autocomplete="name" required maxlength="80"></label>
      <label>WhatsApp number*<input name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="10 digit mobile" maxlength="16"></label>
      <input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;width:1px;height:1px;opacity:0">
      <label>City<input name="city" autocomplete="address-level2" maxlength="60"></label>
      <label>Aapki problem kya hai?*<textarea name="problem" rows="3" required maxlength="600" placeholder="Jaise: IGST refund 6 mahine se pending hai, SB005 error aa raha hai…"></textarea></label>
      <p class="ld-err" hidden></p>
      <button class="ld-b" type="submit">Submit</button>
      <p class="ld-n">Submit karke aap Y2K Exim ko WhatsApp/call pe contact karne ki permission dete ho. Aapki details kisi aur ko nahi di jaati.</p>
    </form>
    <div class="ld-ok" hidden><div class="ld-tick">✓</div><b>Thank you!</b><p>Hamari team aapka case dekh ke jald aapse contact karegi. Abhi baat karni hai?</p><a class="ld-wa" target="_blank" rel="noopener">💬 WhatsApp karo</a><button class="ld-b2" type="button">Close</button></div>
  </div>`;
  document.body.appendChild(wrap);
  const q = (s) => wrap.querySelector(s);
  let timer = null, done = false;

  function open() { if (done) return; wrap.classList.add("show"); document.documentElement.style.overflow = "hidden"; }
  function close() { wrap.classList.remove("show"); document.documentElement.style.overflow = ""; if (!done) { clearTimeout(timer); timer = setTimeout(open, EVERY); } }
  timer = setTimeout(open, FIRST);
  q(".ld-x").onclick = close;
  wrap.addEventListener("click", (e) => { if (e.target === wrap) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && wrap.classList.contains("show")) close(); });

  q(".ld-f").addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = e.target, err = q(".ld-err");
    const d = Object.fromEntries(new FormData(f).entries());
    Object.keys(d).forEach((k) => (d[k] = String(d[k]).trim()));
    const digits = d.phone.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const fail = (m) => { err.textContent = m; err.hidden = false; };
    if (!d.name) return fail("Apna naam likho.");
    if (!/^[6-9]\d{9}$/.test(digits)) return fail("Sahi 10 digit mobile number likho.");
    if (d.problem.length < 5) return fail("Apni problem thodi detail mein likho.");
    err.hidden = true; d.phone = digits;
    const btn = q(".ld-b"); btn.disabled = true; btn.textContent = "Bhej rahe hain…";
    const payload = new URLSearchParams(Object.assign({}, d, { guide, page: location.href.split("?")[0], ua: navigator.userAgent.slice(0, 180) }));
    if (C.sheetUrl) {
      try {
        const sameSite = C.sheetUrl.charAt(0) === "/";
        const r = await fetch(C.sheetUrl, sameSite ? { method: "POST", body: payload } : { method: "POST", mode: "no-cors", body: payload });
        if (sameSite && !r.ok) throw new Error("status " + r.status);
      } catch (x) { btn.disabled = false; btn.textContent = "Submit"; return fail("Submit nahi hua — internet check karke dobara try karo."); }
    }
    done = true; clearTimeout(timer); store.set(KEY, "1");
    const wa = "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(`Hi Y2K Exim, main ${d.name}${d.city ? " (" + d.city + ")" : ""}. Meri problem: ${d.problem}`);
    q(".ld-wa").href = wa; f.hidden = true; q(".ld-ok").hidden = false;
    if (!C.sheetUrl) window.open(wa, "_blank");
  });
  q(".ld-b2").onclick = () => { wrap.classList.remove("show"); document.documentElement.style.overflow = ""; };
})();
