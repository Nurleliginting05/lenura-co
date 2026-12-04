// Keranjang & wishlist disimpan di localStorage (tidak hilang saat refresh)
const Cart = {
  get() { try { return JSON.parse(localStorage.getItem("lenuraCart")) || []; } catch (e) { return []; } },
  save(c) { localStorage.setItem("lenuraCart", JSON.stringify(c)); Cart.badge(); },
  add(id, size, color) {
    const c = Cart.get(), k = c.find(i => i.id === id && i.size === size && i.color === color);
    k ? k.qty++ : c.push({ id, size, color, qty: 1 });
    Cart.save(c);
  },
  change(index, d) { const c = Cart.get(); c[index].qty = Math.max(1, c[index].qty + d); Cart.save(c); },
  remove(index) { const c = Cart.get(); c.splice(index, 1); Cart.save(c); },
  count() { return Cart.get().reduce((s, i) => s + i.qty, 0); },
  badge() { document.querySelectorAll(".cart-count").forEach(el => el.textContent = Cart.count()); }
};
const Wish = {
  get() { try { return JSON.parse(localStorage.getItem("lenuraWish")) || []; } catch (e) { return []; } },
  has(id) { return Wish.get().includes(id); },
  toggle(id) { let w = Wish.get(); w = w.includes(id) ? w.filter(x => x !== id) : [...w, id]; localStorage.setItem("lenuraWish", JSON.stringify(w)); return w.includes(id); }
};
function toast(msg) {
  const t = document.getElementById("toast"); if (!t) return;
  t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800);
}
document.addEventListener("DOMContentLoaded", Cart.badge);
