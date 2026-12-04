// Kontak brand. GANTI sesuai punya kamu. (Nomor WhatsApp ada di products.js: WA_NUMBER)
const IG_USER = "lenura.co";          // username Instagram tanpa @
const EMAIL = "lenura.co@gmail.com";       // email brand
const CS_HOURS = "Senin - Sabtu, 09.00 - 17.00 WIB"; // jam layanan pelanggan
// Mengisi semua link Instagram/WhatsApp di footer
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-ig]").forEach(a => { a.href = "https://instagram.com/" + IG_USER; a.target = "_blank"; a.rel = "noopener"; });
    document.querySelectorAll("[data-wa]").forEach(a => { a.href = "https://wa.me/" + WA_NUMBER; a.target = "_blank"; a.rel = "noopener"; });
});
