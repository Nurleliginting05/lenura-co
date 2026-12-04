// Navbar & footer yang dipakai semua halaman selain Home. Edit menu cukup di sini.
(function () {
  const page = location.pathname.split("/").pop() || "index.html";
  const menu = [["Home","index.html"],["Collection","collection.html"],["Shop","shop.html"],["Lookbook","lookbook.html"],["About","about.html"],["Contact","contact.html"]];
  document.getElementById("site-header").innerHTML = `
  <header class="top"><a href="index.html" class="brand"><img src="images/logo-gold.png" alt="LENURA.CO"></a>
  <nav id="nav">${menu.map(m => `<a href="${m[1]}" class="${m[1] === page ? "on" : ""}">${m[0]}</a>`).join("")}</nav>
  <div class="icons"><a href="shop.html">Cari</a><a href="shop.html#wishlist">Wishlist</a><a href="cart.html">Cart (<span class="cart-count">0</span>)</a>
  <button id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><i></i><i></i></button></div></header>`;
  document.getElementById("site-footer").innerHTML = `
  <footer><img src="images/logo-gold.png" alt="LENURA.CO"><p>Rajut feminin untuk gaya sehari-hari yang elegan.</p>
  <nav>${menu.slice(1).map(m => `<a href="${m[1]}">${m[0]}</a>`).join("")}</nav><p><a data-ig href="#">Instagram</a> · <a data-wa href="#">WhatsApp</a></p><small>© 2026 LENURA.CO</small></footer><div id="toast" role="status"></div>`;
  const b = document.getElementById("burger"), n = document.getElementById("nav");
  b.onclick = () => { b.setAttribute("aria-expanded", n.classList.toggle("open")); };
  window.reveal = function () {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
    document.querySelectorAll(".rv:not(.in)").forEach(el => io.observe(el));
  };
  reveal();
})();
