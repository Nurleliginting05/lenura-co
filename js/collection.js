// Kategori Collection. "cat" harus sama persis dengan category di products.js.
// Kalau mau foto sampul sendiri, tambahkan: img: "images/lookbook/sweater.jpg"
const CATS = [
  { name: "Sweater", desc: "Sweater rajut untuk sehari-hari", cat: "Sweater" },
  { name: "Knit", desc: "Atasan knit dengan detail kerah", cat: "Knit" },
  { name: "Cardigan", desc: "Cardigan rajut berbagai motif", cat: "Cardigan" }
];
const TONES = ["#403B25", "#48171B", "#2F2B1A"];
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("cgrid").innerHTML = CATS.map((c, i) => {
    const p = PRODUCTS.find(x => x.category === c.cat);
    const photo = c.img || (p && p.img);
    const bg = photo ? `url(${photo}) center/cover` : TONES[i % TONES.length];
    return `<a class="tile rv" href="shop.html?cat=${encodeURIComponent(c.cat)}" style="background:${bg}"><div><h2>${c.name}</h2><p>${c.desc}</p><span class="btn">Lihat koleksi</span></div></a>`;
  }).join("");
  reveal();
});