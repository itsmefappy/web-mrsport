export const site = {
  name: "MR Sport Apparel",
  url: "https://mrsportapparel.id",
  whatsapp: "6281234567890", // Ganti dengan nomor WhatsApp bisnis.
  instagram: "https://instagram.com/mr_sport_apparel",
  threads: "https://www.threads.net/@mr_sport_apparel",
  address: "Segoroyoso, Bantul, Daerah Istimewa Yogyakarta 55791",
  hours: "Senin–Sabtu, 08.00–20.00 WIB", // Ganti bila perlu.
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
