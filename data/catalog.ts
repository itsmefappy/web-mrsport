export type Category =
  | "Sepak bola"
  | "Futsal"
  | "Basket"
  | "Voli"
  | "Badminton"
  | "Running"
  | "Polo"
  | "Komunitas"
  | "Jaket & Training";

export type JerseyItem = {
  id: string;
  name: string;
  category: Category;
  base: string;
  accent: string;
  ink: string;
  pattern: "stripe" | "sash" | "half" | "yoke" | "pin" | "fade" | "block";
  number: string;
  note: string;
  /** Isi dengan path foto asli, mis. "/images/catalog/rift-01.webp". Kosong = mockup SVG. */
  image?: string;
};

export const categories: Category[] = [
  "Sepak bola",
  "Futsal",
  "Basket",
  "Voli",
  "Badminton",
  "Running",
  "Polo",
  "Komunitas",
  "Jaket & Training",
];

export const catalog: JerseyItem[] = [
  { id: "rift-01", name: "Rift 01", category: "Sepak bola", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "sash", number: "10", note: "Sash diagonal, kerah V, potongan regular fit." },
  { id: "velocity-07", name: "Velocity 07", category: "Sepak bola", base: "#f0df56", accent: "#1c2d42", ink: "#1c2d42", pattern: "stripe", number: "7", note: "Garis vertikal tipis, cocok untuk tim sekolah." },
  { id: "northside", name: "Northside", category: "Sepak bola", base: "#273a4c", accent: "#a7b8c9", ink: "#f4f0e8", pattern: "yoke", number: "9", note: "Yoke bahu kontras, bahan dry-fit premium." },
  { id: "pressure", name: "Pressure", category: "Futsal", base: "#c22b41", accent: "#1f1f24", ink: "#f4f0e8", pattern: "block", number: "8", note: "Blok warna tegas, lengan raglan." },
  { id: "redline", name: "Redline", category: "Futsal", base: "#df5b3f", accent: "#111114", ink: "#f4f0e8", pattern: "fade", number: "11", note: "Gradasi api, printing sublimasi penuh." },
  { id: "futsal-night", name: "Night Court", category: "Futsal", base: "#17171b", accent: "#c22b41", ink: "#f4f0e8", pattern: "pin", number: "4", note: "Pinstripe halus, aksen maroon." },
  { id: "court-v", name: "Court V", category: "Basket", base: "#d9b36c", accent: "#6c1828", ink: "#2a1a14", pattern: "sash", number: "23", note: "Potongan sleeveless, mesh breathable." },
  { id: "switch", name: "Switch", category: "Basket", base: "#ebebed", accent: "#33343b", ink: "#1a1a1d", pattern: "half", number: "0", note: "Setengah warna, jahitan double stitch." },
  { id: "blaze", name: "Blaze", category: "Voli", base: "#da3b37", accent: "#16161a", ink: "#ffffff", pattern: "yoke", number: "6", note: "Lengan pendek longgar, nyaman untuk smash." },
  { id: "rally", name: "Rally", category: "Voli", base: "#d8e8ed", accent: "#39739a", ink: "#224a63", pattern: "stripe", number: "12", note: "Warna terang, kontras nomor tinggi." },
  { id: "smash", name: "Smash Point", category: "Badminton", base: "#1f6b52", accent: "#f4f0e8", ink: "#f4f0e8", pattern: "block", number: "3", note: "Ringan, cepat kering, potongan pas badan." },
  { id: "shuttle", name: "Shuttle", category: "Badminton", base: "#f4f0e8", accent: "#8e1c2e", ink: "#8e1c2e", pattern: "pin", number: "5", note: "Minimalis, cocok untuk komunitas." },
  { id: "pace-02", name: "Pace 02", category: "Running", base: "#a6d8d0", accent: "#183d43", ink: "#12363b", pattern: "fade", number: "02", note: "Reflective print di bagian punggung." },
  { id: "peloton", name: "Peloton", category: "Running", base: "#e3b3c6", accent: "#4b1f37", ink: "#4b1f37", pattern: "yoke", number: "14", note: "Potongan singlet, bahan ultra light." },
  { id: "trail", name: "Trail Line", category: "Running", base: "#c9c6bd", accent: "#8e1c2e", ink: "#22221f", pattern: "sash", number: "21", note: "Aksen maroon, cocok untuk komunitas lari." },
  { id: "clubhouse", name: "Clubhouse", category: "Polo", base: "#e7e0d2", accent: "#6f1425", ink: "#6f1425", pattern: "block", number: "", note: "Polo bordir logo, kerah rajut." },
  { id: "boardroom", name: "Boardroom", category: "Polo", base: "#22242a", accent: "#a9a7a2", ink: "#f4f0e8", pattern: "yoke", number: "", note: "Polo instansi, bordir rapi." },
  { id: "northsport", name: "Northsport", category: "Komunitas", base: "#2a4c6b", accent: "#f4f0e8", ink: "#f4f0e8", pattern: "stripe", number: "", note: "Kaos komunitas, sablon plastisol." },
  { id: "arena", name: "Arena Tee", category: "Komunitas", base: "#8e1c2e", accent: "#e7e0d2", ink: "#f4f0e8", pattern: "fade", number: "", note: "Kaos event, produksi cepat." },
  { id: "warmup", name: "Warm Up 01", category: "Jaket & Training", base: "#141418", accent: "#c22b41", ink: "#f4f0e8", pattern: "block", number: "", note: "Jaket training, rib hem, saku zip." },
  { id: "coach", name: "Coach Jacket", category: "Jaket & Training", base: "#3b4a57", accent: "#e7e0d2", ink: "#e7e0d2", pattern: "pin", number: "", note: "Coach jacket, bordir nama tim." },
];

// Featured items are selected in app/page.tsx.
