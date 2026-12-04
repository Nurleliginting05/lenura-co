// Foto di keranjang mengikuti warna yang dipilih
function cartBg(p, color) {
  const v = p.colorImgs && p.colorImgs[color], src = v ? [].concat(v)[0] : p.img;
  return src ? `url(${src}) center/cover` : ((p.swatches && p.swatches[color]) || p.tone);
}
document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("cartList"), sum = document.getElementById("summary");
  function render() {
    const c = Cart.get();
    if (!c.length) { box.innerHTML = `<div class="emptybox"><p>Keranjang masih kosong.</p><a class="btn dark" href="shop.html">Lihat produk</a></div>`; sum.hidden = true; return; }
    sum.hidden = false;
    let total = 0;
    box.innerHTML = c.map((it, i) => {
      const p = PRODUCTS.find(x => x.id === it.id); if (!p) return "";
      total += p.price * it.qty;
      return `<div class="crow"><div class="cph" style="background:${cartBg(p, it.color)}"></div>
        <div class="cinfo"><b>${p.name}</b><small>${it.color} · ${it.size}</small><span>${rupiah(p.price)}</span></div>
        <div class="qty"><button data-a="m" data-i="${i}" aria-label="Kurangi">−</button><span>${it.qty}</span><button data-a="p" data-i="${i}" aria-label="Tambah">+</button></div>
        <div class="line">${rupiah(p.price * it.qty)}</div><button class="del" data-a="d" data-i="${i}" aria-label="Hapus">Hapus</button></div>`;
    }).join("");
    document.getElementById("sub").textContent = rupiah(total);
    document.getElementById("tot").textContent = rupiah(total);
    box.querySelectorAll("button[data-a]").forEach(b => b.onclick = () => {
      const i = +b.dataset.i, a = b.dataset.a;
      a === "p" ? Cart.change(i, 1) : a === "m" ? Cart.change(i, -1) : Cart.remove(i);
      render();
    });
    document.getElementById("checkout").onclick = () => {
      const lines = Cart.get().map(it => { const p = PRODUCTS.find(x => x.id === it.id); return `- ${p.name} (${it.color}, ${it.size}) x${it.qty} = ${rupiah(p.price * it.qty)}`; });
      const msg = "Halo LENURA.CO, saya mau pesan:\n" + lines.join("\n") + "\nTotal: " + rupiah(total);
      window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
    };
  }
  render();
});
