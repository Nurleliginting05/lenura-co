// Lookbook memakai data LOOKS dari products.js. Tambah look baru di sana, otomatis muncul di sini.
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("lbList").innerHTML = LOOKS.map((l, i) => {
    const names = l.products.map(id => (PRODUCTS.find(p => p.id === id) || {}).name).filter(Boolean).join(", ");
    const pic = l.img ? `<img class="${l.fit || "cover"}" src="${l.img}" alt="${l.title}">` : `<div class="empty">Foto look ${i + 1}<br>taruh di images/lookbook/</div>`;
    return `<section class="lb rv ${i % 2 ? "flip" : ""}"><div class="lbimg" style="background:${l.bg}">${pic}</div>
      <div class="lbtxt"><small>Look ${String(i + 1).padStart(2, "0")}</small><h2>${l.title}</h2><p>${l.sub}</p>
      <p class="names">${names}</p><a class="btn dark" href="shop.html?look=${l.id}">Shop the look</a></div></section>`;
  }).join("");
  reveal();
});
