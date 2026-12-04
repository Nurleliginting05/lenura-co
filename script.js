document.addEventListener("DOMContentLoaded", () => {
  // ---------- INTRO (sekali per sesi) ----------
  const intro = document.getElementById("intro");
  if (intro) {
    const close = () => { intro.classList.add("out"); sessionStorage.setItem("lenuraIntro", "1"); setTimeout(() => intro.remove(), 1200); document.body.classList.remove("lock"); };
    if (sessionStorage.getItem("lenuraIntro")) intro.remove();
    else {
      document.body.classList.add("lock");
      const t = setTimeout(close, 4200);
      document.getElementById("skip").onclick = () => { clearTimeout(t); close(); };
    }
  }
  // ---------- MENU HP ----------
  const burger = document.getElementById("burger"), nav = document.getElementById("nav");
  burger.onclick = () => { const o = nav.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };

  // ---------- HERO RUNWAY ----------
  const stage = document.getElementById("stage");
  if (!stage) return;
  let i = 0, timer;
  LOOKS.forEach((l, n) => {
    const s = document.createElement("div"); s.className = "slide";
    s.style.setProperty("--bg", l.bg);
    s.innerHTML = l.img ? `<img class="${l.fit || 'cover'}" src="${l.img}" alt="${l.title}">` : `<div class="empty">Foto look ${n + 1}<br>taruh di images/hero/</div>`;
    stage.appendChild(s);
  });
  const slides = [...stage.children];
  function show(n, dir = 1) {
    i = (n + LOOKS.length) % LOOKS.length;
    const l = LOOKS[i];
    slides.forEach((s, k) => { s.className = "slide" + (k === i ? " active" : ""); });
    document.getElementById("hero").style.setProperty("--bg", l.bg);
    document.getElementById("lookNo").textContent = "Look " + String(i + 1).padStart(2, "0");
    document.getElementById("lookTitle").textContent = l.title;
    document.getElementById("lookSub").textContent = l.sub;
    const box = document.getElementById("lookItems");
    box.innerHTML = l.products.map(id => { const p = PRODUCTS.find(x => x.id === id);
      return `<div class="item"><span class="sw" style="background:${p.tone}"></span><div><b>${p.name}</b><small>${rupiah(p.price)}</small></div><button data-id="${p.id}" aria-label="Tambah ${p.name}">+</button></div>`; }).join("");
    box.querySelectorAll("button").forEach(b => b.onclick = () => quickAdd(b.dataset.id));
  }
  const restart = () => { clearInterval(timer); timer = setInterval(() => show(i + 1), 6500); };
  document.getElementById("next").onclick = () => { show(i + 1); restart(); };
  document.getElementById("prev").onclick = () => { show(i - 1); restart(); };
  document.addEventListener("keydown", e => { if (e.key === "ArrowRight") document.getElementById("next").click(); if (e.key === "ArrowLeft") document.getElementById("prev").click(); });
  show(0); restart();

    // ---------- PRODUK UNGGULAN (3 pilihan) ----------
  const FEATURED = ["cardigan-stripe", "knit-kerah-kulit-strip", "sweater-love"];
  const featuredList = FEATURED.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  document.getElementById("featured").innerHTML = featuredList.map(p => `
    <article class="card"><div class="ph" style="background:${p.img ? `url(${p.img}) center/cover` : p.tone}"></div>
    <h3>${p.name}</h3><p>${p.category} · ${p.colors.join(", ")}</p>
    <div class="row"><span>${rupiah(p.price)}</span><button class="btn small" data-id="${p.id}">Add to Cart</button></div></article>`).join("");
  document.querySelectorAll("#featured button").forEach(b => b.onclick = () => quickAdd(b.dataset.id));

  function quickAdd(id) {
    const p = PRODUCTS.find(x => x.id === id);
    Cart.add(id, p.sizes[0], p.colors[0]);
    const t = document.getElementById("toast"); t.textContent = p.name + " masuk keranjang"; t.classList.add("on");
    setTimeout(() => t.classList.remove("on"), 1800);
  }
});
