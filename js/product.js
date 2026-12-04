document.addEventListener("DOMContentLoaded", () => {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  let size = p.sizes[0], color = p.colors[0], cur = 0, anim = false, imgs = [];
  document.title = p.name + " | LENURA.CO";

  // Foto untuk warna terpilih: colorImgs[warna] dulu, kalau tidak ada pakai gallery / img
  function imgsFor(c) {
    const v = p.colorImgs && p.colorImgs[c];
    if (v) return [].concat(v);
    return p.gallery && p.gallery.length ? p.gallery : (p.img ? [p.img] : []);
  }
  const tone = () => (p.swatches && p.swatches[color]) || p.tone;
  const main = () => imgs.length ? `background:url(${imgs[cur]}) center/contain no-repeat #ece6d6` : `background:${tone()}`;
  const chip = (attr, v, sel) => {
    const dot = attr === "color" && p.swatches && p.swatches[v] ? `<i class="dot" style="background:${p.swatches[v]}"></i>` : "";
    return `<button class="chip ${v === sel ? "on" : ""}" data-${attr}="${v}">${dot}${v}</button>`;
  };

  function draw() {
    imgs = imgsFor(color); if (cur >= imgs.length) cur = 0;
    document.getElementById("detail").innerHTML = `
    <div class="gal"><div class="big" id="big" style="${main()}">${imgs.length ? "" : "<span>Foto produk<br>taruh di images/products/</span>"}</div>
      ${imgs.length > 1 ? `<div class="thumbs">${imgs.map((s, i) => `<button class="thumb ${i === cur ? "on" : ""}" data-i="${i}" style="background:url(${s}) center/cover"></button>`).join("")}</div>` : ""}</div>
    <div class="info">
      <small>${p.category}</small><h1>${p.name}</h1><div class="price">${rupiah(p.price)}</div>
      <p>${p.desc || "Deskripsi produk. Tambahkan desc: \"...\" di products.js."}</p>
      <h4>Warna: ${color}</h4><div class="chips">${p.colors.map(v => chip("color", v, color)).join("")}</div>
      <h4>Ukuran</h4><div class="chips">${p.sizes.map(v => chip("size", v, size)).join("")}</div>
      <div class="actions"><button class="btn dark" id="add">Add to Cart</button><button class="btn dark ghost" id="wish">${Wish.has(p.id) ? "♥ Di wishlist" : "♡ Wishlist"}</button></div>
      <details><summary>Bahan</summary><p>${p.material || "Isi bahan dengan material: \"...\" di products.js."}</p></details>
      <details><summary>Panduan ukuran</summary><p>${p.sizeGuide || "Isi panduan ukuran dengan sizeGuide: \"...\" di products.js."}</p></details>
    </div>`;
    if (anim) { document.getElementById("big").classList.add("swap"); anim = false; }
    document.querySelectorAll("[data-color]").forEach(b => b.onclick = () => { color = b.dataset.color; cur = 0; anim = true; draw(); });
    document.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { size = b.dataset.size; draw(); });
    document.querySelectorAll(".thumb").forEach(b => b.onclick = () => { cur = +b.dataset.i; anim = true; draw(); });
    document.getElementById("add").onclick = () => { Cart.add(p.id, size, color); toast("Masuk keranjang: " + color + ", " + size); };
    document.getElementById("wish").onclick = () => { Wish.toggle(p.id); draw(); };
  }
  draw();
});
