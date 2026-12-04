document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  $("cWa").href = "https://wa.me/" + WA_NUMBER; $("cWa").textContent = "+" + WA_NUMBER;
  $("cIg").href = "https://instagram.com/" + IG_USER; $("cIg").textContent = "@" + IG_USER;
  $("cMail").href = "mailto:" + EMAIL; $("cMail").textContent = EMAIL;
  $("cHours").textContent = CS_HOURS;
  const rules = {
    name: v => v.trim().length >= 2 || "Nama minimal 2 huruf.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Format email belum benar, contoh: nama@gmail.com.",
    message: v => v.trim().length >= 10 || "Pesan minimal 10 karakter."
  };
  function check(k) { const r = rules[k]($(k).value); $(k + "Err").textContent = r === true ? "" : r; $(k).setAttribute("aria-invalid", r !== true); return r === true; }
  Object.keys(rules).forEach(k => $(k).addEventListener("blur", () => check(k)));
  $("cForm").addEventListener("submit", e => {
    e.preventDefault();
    if (!Object.keys(rules).map(check).every(Boolean)) return;
    const msg = `Halo LENURA.CO,\nNama: ${$("name").value}\nEmail: ${$("email").value}\n\n${$("message").value}`;
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank");
    $("ok").hidden = false; $("cForm").reset();
  });
});
