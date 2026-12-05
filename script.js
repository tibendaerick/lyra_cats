(function () {
  const S = SITE, C = S.campaign, $ = (id) => document.getElementById(id);
  const money = (n) => C.currency + Math.round(n).toLocaleString("en-GB");
  const ugx = (g) => "UGX " + Math.round(g * C.ugxRate).toLocaleString("en-GB");
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let gift = S.tiers.length > 1 ? S.tiers[1].gbp : S.tiers[0].gbp;

  // Text content
  document.title = S.name + " | Help rescued cats";
  $("brandName").textContent = S.name;
  $("footName").textContent = S.name + " · " + S.location;
  $("headline").textContent = S.headline;
  $("subhead").textContent = S.subhead;
  $("storyTitle").textContent = S.story.title;
  $("storyBody").innerHTML = S.story.paragraphs.map((p) => "<p>" + esc(p) + "</p>").join("");

  // Progress
  const pct = Math.min(100, Math.round((C.raised / C.target) * 100));
  $("raised").textContent = money(C.raised);
  $("ofTarget").textContent = "raised of " + money(C.target) + " goal";
  $("pct").textContent = pct + "%";
  $("donors").textContent = C.donors;
  $("bar").setAttribute("aria-valuenow", pct);
  requestAnimationFrame(() => setTimeout(() => ($("barFill").style.width = pct + "%"), 250));

  // Images (broken image falls back to the dark panel)
  const img = (i) => {
    const el = document.createElement("img");
    el.src = i.src; el.alt = i.alt; el.loading = "lazy";
    el.onerror = () => el.remove();
    return el;
  };
  $("heroImg").appendChild(img(S.images[0]));
  S.images.forEach((i) => {
    const f = document.createElement("figure");
    f.appendChild(img(i));
    const c = document.createElement("figcaption");
    c.textContent = i.caption;
    f.appendChild(c);
    $("galleryGrid").appendChild(f);
  });

  // Money split
  $("splitList").innerHTML = C.split.map((s) =>
    '<div class="srow"><div><span>' + esc(s.label) + "</span><span>" + s.pct + '%</span></div><b><i style="width:' + s.pct + '%"></i></b></div>').join("");

  // Tiers
  const tiersEl = $("tiers");
  tiersEl.innerHTML = S.tiers.map((t) =>
    '<button class="tier" aria-pressed="false" data-g="' + t.gbp + '"><strong>' + money(t.gbp) + "</strong><small>" + esc(t.does) + "</small></button>").join("");
  function setGift(g) {
    gift = g;
    tiersEl.querySelectorAll(".tier").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.g === g && !$("custom").value)));
    $("paySum").textContent = "Your gift: " + money(g) + " (about " + ugx(g) + ")";
    const msg = "Hello " + S.name + ", I have donated " + money(g) + " to the cat rescue campaign.";
    $("waDone").href = "https://wa.me/" + S.social.whatsapp + "?text=" + encodeURIComponent(msg);
  }
  tiersEl.addEventListener("click", (e) => {
    const b = e.target.closest(".tier");
    if (b) { $("custom").value = ""; setGift(+b.dataset.g); }
  });
  $("custom").addEventListener("input", (e) => { const v = +e.target.value; if (v > 0) setGift(v); else setGift(gift); });

  // Payment panels
  const copyBtn = (v) => '<button class="copy" data-copy="' + esc(v) + '">Copy number</button>';
  const acct = (l, a) => '<div class="acct"><div><span>' + l + "</span><strong>" + esc(a.number) + "</strong><span>" + esc(a.name) + "</span></div>" + copyBtn(a.number) + "</div>";
  const steps = (arr) => '<ol class="steps">' + arr.map((s) => "<li>" + esc(s) + "</li>").join("") + "</ol>";
  const accts = acct("MTN Mobile Money", S.pay.mtn) + acct("Airtel Money", S.pay.airtel);
  $("panelMobile").innerHTML = accts + steps(S.pay.mobileSteps);
  $("panelRemitly").innerHTML = accts + steps(S.pay.remitlySteps);

  document.querySelector(".pay-card").addEventListener("click", (e) => {
    const c = e.target.closest(".copy");
    if (!c) return;
    const done = () => { c.textContent = "Copied"; setTimeout(() => (c.textContent = "Copy number"), 1600); };
    (navigator.clipboard ? navigator.clipboard.writeText(c.dataset.copy) : Promise.reject()).then(done, done);
  });

  // Tabs
  document.querySelectorAll(".tabs button").forEach((b) => b.addEventListener("click", () => {
    document.querySelectorAll(".tabs button").forEach((x) => x.setAttribute("aria-selected", String(x === b)));
    $("panelMobile").hidden = b.dataset.tab !== "mobile";
    $("panelRemitly").hidden = b.dataset.tab !== "remitly";
  }));

  // Testimonials
  $("quotes").innerHTML = S.testimonials.map((t) => "<blockquote>“" + esc(t.quote) + "”<cite>" + esc(t.who) + "</cite></blockquote>").join("");

  // Social links
  const wa = "https://wa.me/" + S.social.whatsapp;
  $("fab").href = wa; $("socWa").href = wa;
  $("socTt").href = S.social.tiktok; $("tiktokLink").href = S.social.tiktok;
  $("socIg").href = S.social.instagram;

  setGift(gift);
})();