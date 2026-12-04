// Data produk & look rajut. Edit di sini: nama, harga, warna, ukuran, foto.
// Foto produk taruh di images/products/ lalu isi "img" (contoh: "images/products/cardigan-stripe.png")
// Foto look untuk hero taruh di images/hero/ lalu isi "img" pada LOOKS.
// fit: "cover" untuk foto model, "contain" untuk foto produk polos / tanpa background.
const LOOKS = [
  { id: 1, title: "Cardigan Rajut Strip Polo", sub: "Koleksi terbaru", bg: "#403B25",
  img: "images/hero/look-1.jpg", fit: "cover", products: ["cardigan-strip-polo"] },
  { id: 2, title: "Sweater Bunga Pink", sub: "Special collection", bg: "#48171B",
    img: "images/hero/look-2.jpg", fit: "cover", products: ["cardigan-bunga-kertas"] },
  { id: 3, title: "Daily Knit Essentials", sub: "Elegant daily wear", bg: "#2F2B1A",
    img: "images/hero/look-3.jpg", fit: "cover", products: ["knit-kerah-kulit-strip"] }
];

// Semua nama, harga, dan warna di bawah ini CONTOH, silakan ganti.
const PRODUCTS = [
  { id: "cardigan-stripe", name: "Cardigan Rajut Stripe", price: 85000, category: "Cardigan",
    colors: ["Hitam", "Maroon", "Coklat", "Biru", "Olive"], sizes: ["All size"], tone: "#1b1b1b",
    img: "images/products/cardigan-hitam.png",
    desc: "Cardigan garis-garis dengan kancing logam di bagian depan. Motif klasik yang tidak lekang waktu, bisa dipakai kasual maupun semi-formal.",
    material: "Rajut tebal campuran akrilik dan katun, hangat dan kokoh bentuknya.",
    sizeGuide: "All size. Lingkar dada ±102 cm, panjang badan ±57 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { Hitam: "#1b1b1b", Maroon: "#6d1f2a", Coklat: "#4a2c22", Biru: "#3f6f9a", Olive: "#7b7a55" },
    colorImgs: {
      Hitam:  "images/products/cardigan-hitam.png",
      Maroon: "images/products/cardigan-maroon.png",
      Coklat: "images/products/cardigan-coklat.png",
      Biru:   "images/products/cardigan-biru.png",
      Olive:  "images/products/cardigan-olive.png"
    }
  },
  { id: "sweater-bunga", name: "Sweater Rajut Bunga", price: 85000, category: "Sweater",
    colors: ["Abu", "Putih", "Coklat"], sizes: ["All size"], tone: "#3b2f2a",
    img: "images/products/sweater-bunga-coklat.png",
    desc: "Sweater oversize dengan motif bunga pink besar di bagian depan. Potongan longgar yang nyaman dan tampil playful di semua pilihan warna.",
    material: "Rajut lembut campuran akrilik dan wol, hangat, halus, dan tidak gatal.",
    sizeGuide: "All size (fit oversize). Lingkar dada ±108 cm, panjang badan ±60 cm, panjang lengan ±58 cm. Cocok untuk badan S–XL.",
    swatches: { Abu: "#9fb0a8", Putih: "#f2f2f0", Coklat: "#3b2f2a" },
    colorImgs: {
      Abu:    "images/products/sweater-bunga-abu.png",
      Putih:  "images/products/sweater-bunga-putih.png",
      Coklat: "images/products/sweater-bunga-coklat.png"
    }
  },
  { id: "cardigan-labirin", name: "Cardigan Labirin", price: 80000, category: "Cardigan",
    colors: ["Peach", "Hitam"], sizes: ["All size"], tone: "#e3ab94",
    img: "images/products/cardigan-labirin-peach.png",
    desc: "Cardigan dengan motif labirin geometris dan dua saku di bagian dada. Pola grafisnya unik sehingga tampil beda tanpa berlebihan.",
    material: "Rajut jacquard campuran akrilik, motif tidak mudah pudar dan teksturnya padat.",
    sizeGuide: "All size. Lingkar dada ±100 cm, panjang badan ±54 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { Peach: "#e3ab94", Hitam: "#2b2623" },
    colorImgs: {
      Peach: "images/products/cardigan-labirin-peach.png",
      Hitam: "images/products/cardigan-labirin-hitam.png"
    }
  },
  { id: "cardigan-bunga-kertas", name: "Cardigan Bunga Kertas", price: 85000, category: "Cardigan",
    colors: ["Hijau", "Krem", "Pink"], sizes: ["All size"], tone: "#e0a2a6",
    img: "images/products/cardigan-bunga-hijau.png",
    desc: "Cardigan V-neck dengan motif bunga pink bergaya sketsa di atas warna dasar solid. Kerah bergelombang memberi sentuhan lembut dan artistik.",
    material: "Rajut halus campuran akrilik, ringan, lembut, dan nyaman di kulit.",
    sizeGuide: "All size. Lingkar dada ±98 cm, panjang badan ±55 cm, panjang lengan ±55 cm. Cocok untuk badan S–L.",
    swatches: { Hijau: "#7fa22b", Krem: "#f1efc0", Pink: "#e0a2a6" },
    colorImgs: {
      Hijau: "images/products/cardigan-bunga-hijau.png",
      Krem:  "images/products/cardigan-bunga-krem.png",
      Pink:  "images/products/cardigan-bunga-pink.png"
    }
  },
  { id: "knit-kerah-kulit-strip", name: "Knit Kerah Kulit Strip Dada", price: 90000, category: "Knit",
    colors: ["Maroon", "Coklat", "Krem", "Hijau"], sizes: ["All size"], tone: "#8fb02e",
    img: "images/products/knit-kerah-maroon.png",
    desc: "Knit dengan resleting, garis putih di bagian dada, dan kerah kulit sintetis. Gaya sporty-preppy yang tegas dan mudah dipadukan.",
    material: "Rajut tebal campuran akrilik dengan kerah kulit sintetis (PU), hangat dan tahan bentuk.",
    sizeGuide: "All size. Lingkar dada ±104 cm, panjang badan ±58 cm, panjang lengan ±58 cm. Cocok untuk badan S–L.",
    swatches: { Maroon: "#6d1f2a", Coklat: "#4a2c22", Krem: "#f2ead3", Hijau: "#8fb02e" },
    colorImgs: {
      Maroon: "images/products/knit-kerah-maroon.png",
      Coklat: "images/products/knit-kerah-coklat.png",
      Krem:   "images/products/knit-kerah-krem.png",
      Hijau:  "images/products/knit-kerah-hijau.png"
    }
  },
  { id: "sweater-love", name: "Sweater Love", price: 85000, category: "Sweater",
    colors: ["Hijau Neon", "Navy", "Coklat"], sizes: ["All size"], tone: "#b7e03a",
    img: "images/products/sweater-love-hijau-neon.png",
    desc: "Sweater dengan motif hati kecil yang tersebar rapi. Warnanya ceria dan potongan longgarnya nyaman dipakai santai.",
    material: "Rajut lembut campuran akrilik, ringan dan elastis.",
    sizeGuide: "All size. Lingkar dada ±104 cm, panjang badan ±58 cm, panjang lengan ±57 cm. Cocok untuk badan S–L.",
    swatches: { "Hijau Neon": "#b7e03a", "Navy": "#1f2a4d", "Coklat": "#3b2a22" },
    colorImgs: {
      "Hijau Neon": "images/products/sweater-love-hijau-neon.png",
      "Navy":       "images/products/sweater-love-navy.png",
      "Coklat":     "images/products/sweater-love-coklat.png"
    }
  },
  { id: "cardigan-bunga-salju", name: "Cardigan Bunga Salju", price: 85000, category: "Cardigan",
    colors: ["Hitam Putih", "Hitam Pink", "Khaki"], sizes: ["All size"], tone: "#222222",
    img: "images/products/cardigan-bunga-salju-hitam-putih.png",
    desc: "Cardigan V-neck dengan motif bunga bergaya vintage di bagian depan. Kesan elegan dan dramatis, cocok untuk acara santai maupun semi-formal.",
    material: "Rajut jacquard campuran akrilik, motif detail, halus, dan hangat.",
    sizeGuide: "All size. Lingkar dada ±100 cm, panjang badan ±56 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Hitam Putih": "#222222", "Hitam Pink": "#3a2a30", "Khaki": "#b9ad7a" },
    colorImgs: {
      "Hitam Putih": "images/products/cardigan-bunga-salju-hitam-putih.png",
      "Hitam Pink":  "images/products/cardigan-bunga-salju-hitam-pink.png",
      "Khaki":       "images/products/cardigan-bunga-salju-khaki.png"
    }
  },
  { id: "sweater-strip-pita", name: "Sweater Strip Pita", price: 75000, category: "Sweater",
    colors: ["Mauve", "Biru", "Olive"], sizes: ["All size"], tone: "#a98aa0",
    img: "images/products/sweater-strip-pita-mauve.png",
    desc: "Sweater garis-garis dengan kerah polo dan bordir pita kecil di dada. Tampilan manis dan rapi, cocok untuk gaya feminin yang kasual.",
    material: "Rajut halus campuran akrilik dan katun, lembut dan tidak gerah.",
    sizeGuide: "All size. Lingkar dada ±100 cm, panjang badan ±58 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Mauve": "#a98aa0", "Biru": "#5f93c9", "Olive": "#7b7a45" },
    colorImgs: {
      "Mauve": "images/products/sweater-strip-pita-mauve.png",
      "Biru":  "images/products/sweater-strip-pita-biru.png",
      "Olive": "images/products/sweater-strip-pita-olive.png"
    }
  },
  { id: "knit-polo-kerah", name: "Knit Polo Kerah", price: 90000, category: "Knit",
    colors: ["Putih Hitam", "Salmon"], sizes: ["All size"], tone: "#f2efe6",
    img: "images/products/knit-polo-kerah-putih-hitam.png",
    desc: "Knit polo dengan kerah dan motif garis yang tegas di atas warna dasar lembut. Tampilan rapi tapi tetap santai, cocok untuk kuliah, kerja, atau jalan-jalan.",
    material: "Rajut halus campuran akrilik dan katun, lembut, tidak gatal, dan hangat tanpa terasa berat.",
    sizeGuide: "All size. Lingkar dada ±100 cm, panjang badan ±58 cm, panjang lengan ±55 cm. Cocok untuk badan S–L.",
    swatches: { "Putih Hitam": "#f2efe6", "Salmon": "#d9877a" },
    colorImgs: {
      "Putih Hitam": "images/products/knit-polo-kerah-putih-hitam.png",
      "Salmon":      "images/products/knit-polo-kerah-salmon.png"
    }
  },
  { id: "cardigan-kupu", name: "Cardigan Kupu-kupu", price: 85000, category: "Cardigan",
    colors: ["Abu", "Pink"], sizes: ["All size"], tone: "#9aa3a0",
    img: "images/products/cardigan-kupu-abu.png",
    desc: "Cardigan motif kotak dengan hiasan kupu-kupu dan ujung bergelombang di kerah serta lengan. Manis, feminin, dan mudah dipadukan dengan atasan polos.",
    material: "Rajut lembut campuran akrilik, nyaman dipakai seharian dan elastis.",
    sizeGuide: "All size. Lingkar dada ±96 cm, panjang badan ±52 cm, panjang lengan ±54 cm. Cocok untuk badan S–M.",
    swatches: { "Abu": "#9aa3a0", "Pink": "#d96f93" },
    colorImgs: {
      "Abu":  "images/products/cardigan-kupu-abu.png",
      "Pink": "images/products/cardigan-kupu-pink.png"
    }
  },
  { id: "cardigan-manik-kupu", name: "Cardigan Manik Kupu-kupu", price: 85000, category: "Cardigan",
    colors: ["Peach", "Oranye", "Hijau", "Mocca"], sizes: ["All size"], tone: "#e8a690",
    img: "images/products/cardigan-manik-kupu-peach.png",
    desc: "Cardigan rajut model V-neck dengan detail manik berkilau berbentuk kupu-kupu. Kancing besar dan tekstur rajut tebal memberi kesan hangat dan elegan.",
    material: "Rajut tekstur rib campuran akrilik, tebal, hangat, dan tidak mudah melar.",
    sizeGuide: "All size. Lingkar dada ±100 cm, panjang badan ±54 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Peach": "#e8a690", "Oranye": "#c97a1a", "Hijau": "#3f6a2e", "Mocca": "#9a8a76" },
    colorImgs: {
      "Peach":  "images/products/cardigan-manik-kupu-peach.png",
      "Oranye": "images/products/cardigan-manik-kupu-oranye.png",
      "Hijau":  "images/products/cardigan-manik-kupu-hijau.png",
      "Mocca":  "images/products/cardigan-manik-kupu-mocca.png"
    }
  },
  { id: "cardigan-kerah-leopard", name: "Cardigan Kerah Leopard", price: 95000, category: "Cardigan",
    colors: ["Hijau", "Maroon"], sizes: ["All size"], tone: "#9fc02b",
    img: "images/products/cardigan-kerah-leopard-hijau.png",
    desc: "Cardigan polos dengan kerah motif leopard yang jadi pusat perhatian. Warna cerah dan detail kerah membuat penampilan lebih berkarakter.",
    material: "Rajut halus campuran akrilik dan wol, lembut dan hangat.",
    sizeGuide: "All size. Lingkar dada ±98 cm, panjang badan ±55 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Hijau": "#9fc02b", "Maroon": "#6d1f2a" },
    colorImgs: {
      "Hijau":  "images/products/cardigan-kerah-leopard-hijau.png",
      "Maroon": "images/products/cardigan-kerah-leopard-maroon.png"
    }
  },
  { id: "cardigan-cherry", name: "Cardigan Cherry", price: 95000, category: "Cardigan",
    colors: ["Abu", "Hitam", "Mocca", "Maroon"], sizes: ["All size"], tone: "#a9b8ac",
    img: "images/products/cardigan-cherry-abu.png",
    desc: "Cardigan polos dengan bordir kecil buah cherry di dada. Simpel, manis, dan serbaguna untuk dipakai sehari-hari.",
    material: "Rajut halus campuran akrilik, adem, lembut, dan ringan.",
    sizeGuide: "All size. Lingkar dada ±98 cm, panjang badan ±56 cm, panjang lengan ±55 cm. Cocok untuk badan S–L.",
    swatches: { "Abu": "#a9b8ac", "Hitam": "#1b1b1b", "Mocca": "#6e5f56", "Maroon": "#7a1f1f" },
    colorImgs: {
      "Abu":    "images/products/cardigan-cherry-abu.png",
      "Hitam":  "images/products/cardigan-cherry-hitam.png",
      "Mocca":  "images/products/cardigan-cherry-mocca.png",
      "Maroon": "images/products/cardigan-cherry-maroon.png"
    }
  },
    { id: "cardigan-strip-polo", name: "Cardigan Rajut Strip Polo", price: 85000, category: "Cardigan",
    colors: ["Hitam", "Merah", "Pink", "Bronze", "Abu"], sizes: ["All size"], tone: "#1b1b24",
    img: "images/products/cardigan-strip-polo-hitam.png",
    desc: "Cardigan garis-garis tipis dengan bordir kecil di dada dan kancing logam di bagian depan. Tersedia dalam beberapa pilihan warna, mudah dipadukan untuk gaya sehari-hari.",
    material: "Rajut halus campuran akrilik dan katun, lembut, ringan, dan tidak mudah melar.",
    sizeGuide: "All size. Lingkar dada ±98 cm, panjang badan ±55 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Hitam": "#1b1b24", "Merah": "#7a1f2a", "Pink": "#e3a994", "Bronze": "#6b4a22", "Abu": "#a9aaa5" },
    colorImgs: {
      "Hitam":  "images/products/cardigan-strip-polo-hitam.png",
      "Merah":  "images/products/cardigan-strip-polo-merah.png",
      "Pink":   "images/products/cardigan-strip-polo-pink.png",
      "Bronze": "images/products/cardigan-strip-polo-bronze.png",
      "Abu":    "images/products/cardigan-strip-polo-abu.png"
    }
  },
  { id: "knit-double-zipper-motif", name: "Knit Double Zipper Motif", price: 95000, category: "Knit",
    colors: ["Pink", "Maroon", "Hitam"], sizes: ["All size"], tone: "#e78fa8",
    img: "images/products/knit-double-zipper-motif-pink.png",
    desc: "Knit dengan motif huruf G geometris di seluruh badan, kerah tinggi, dan resleting ganda yang bisa dibuka dari atas maupun bawah. Tampilan berani dan stylish.",
    material: "Rajut tebal campuran akrilik, motif jacquard yang padat, hangat, dan tahan bentuk.",
    sizeGuide: "All size (fit agak longgar). Lingkar dada ±106 cm, panjang badan ±56 cm, panjang lengan ±57 cm. Cocok untuk badan S–L.",
    swatches: { "Pink": "#e78fa8", "Maroon": "#6d1f2a", "Hitam": "#1b1b1b" },
    colorImgs: {
      "Pink":   "images/products/knit-double-zipper-motif-pink.png",
      "Maroon": "images/products/knit-double-zipper-motif-maroon.png",
      "Hitam":  "images/products/knit-double-zipper-motif-hitam.png"
    }
  },
  { id: "knit-double-zipper-kerah-kulit", name: "Knit Double Zipper Kerah Kulit", price: 95000, category: "Knit",
    colors: ["Maroon", "Hitam"], sizes: ["All size"], tone: "#7a1f2a",
    img: "images/products/knit-double-zipper-kerah-kulit-maroon.png",
    desc: "Knit model crop dengan resleting ganda dan kerah kulit sintetis. Potongan pendek membuat siluet terlihat rapi, cocok dipadukan dengan celana atau rok high waist.",
    material: "Rajut tebal campuran akrilik dengan kerah kulit sintetis (PU), hangat dan kokoh bentuknya.",
    sizeGuide: "All size (model crop). Lingkar dada ±100 cm, panjang badan ±42 cm, panjang lengan ±56 cm. Cocok untuk badan S–L.",
    swatches: { "Maroon": "#7a1f2a", "Hitam": "#1b1b1b" },
    colorImgs: {
      "Maroon": "images/products/knit-double-zipper-kerah-kulit-maroon.png",
      "Hitam":  "images/products/knit-double-zipper-kerah-kulit-hitam.png"
    }
  },
];
const rupiah = n => "Rp " + n.toLocaleString("id-ID");

// Nomor WhatsApp untuk checkout (awali 62, tanpa + dan spasi). GANTI dengan nomor kamu.
const WA_NUMBER = "6281234567890";
// Opsional per produk (tambahkan di dalam baris produk): desc: "deskripsi", material: "bahan",
// gallery: ["images/products/a.png", "images/products/a-2.png"]  (foto dari sudut lain)
