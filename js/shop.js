document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const uniq = k => [...new Set(PRODUCTS.flatMap(p => [].concat(p[k])))];
  const opt = (el, list) => list.forEach(v => el.insertAdjacentHTML("beforeend", `<option>${v}</option>`));
  opt($("fCat"), uniq("category")); opt($("fSize"), uniq("sizes")); opt($("fColor"), uniq("colors"));
  const wishOnly = () => location.hash === "#wishlist";
  const sp = new URLSearchParams(location.search), cat = sp.get("cat"), lk = LOOKS[(sp.get("look") || 0) - 1];
  if (cat) { if (![...$("fCat").options].some(o => o.value === cat)) opt($("fCat"), [cat]); $("fCat").value = cat; }

  function render() {
    const q = $("q").value.trim().toLowerCase();
    let list = PRODUCTS.filter(p =>
      (!q || p.name.toLowerCase().includes(q)) &&
      (!$("fCat").value || p.category === $("fCat").value) &&
      (!$("fSize").value || p.sizes.includes($("fSize").value)) &&
      (!$("fColor").value || p.colors.includes($("fColor").value)) &&
      (!lk || lk.products.includes(p.id)) &&
      (!wishOnly() || Wish.has(p.id)));
    if ($("sort").value === "low") list.sort((a, b) => a.price - b.price);
    if ($("sort").value === "high") list.sort((a, b) => b.price - a.price);
    $("shopTitle").textContent = wishOnly() ? "Wishlist" : lk ? "Shop the look: " + lk.title : "Shop";
    $("empty").hidden = list.length > 0;
    $("grid").innerHTML = list.map(p => `
      <article class="card">
        <a href="product.html?id=${p.id}" class="ph" aria-label="${p.name}" style="background:${p.img ? `url(${p.img}) center/cover` : p.tone}"></a>
        <button class="heart" data-id="${p.id}" aria-label="Wishlist">${Wish.has(p.id) ? "♥" : "♡"}</button>
        <h3>${p.name}</h3><p>${p.category} · ${p.colors.join(", ")}</p>
        <div class="row"><span>${rupiah(p.price)}</span>
        <span><a class="btn small" href="product.html?id=${p.id}">Detail</a> <button class="btn small add" data-id="${p.id}">Add to Cart</button></span></div>
      </article>`).join("");
    document.querySelectorAll(".add").forEach(b => b.onclick = () => {
      const p = PRODUCTS.find(x => x.id === b.dataset.id);
      Cart.add(p.id, p.sizes[0], p.colors[0]); toast(p.name + " masuk keranjang");
    });
    document.querySelectorAll(".heart").forEach(b => b.onclick = () => { Wish.toggle(b.dataset.id); render(); });
  }
  ["q", "fCat", "fSize", "fColor", "sort"].forEach(id => $(id).addEventListener("input", render));
  addEventListener("hashchange", render);
  render();
});
