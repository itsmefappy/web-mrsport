export type Category = "Sepak bola" | "Futsal";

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

export const categories: Category[] = ["Sepak bola", "Futsal"];

export const catalog: JerseyItem[] = [
  { id: "rift-01", name: "Rift 01", category: "Sepak bola", base: "#8e1c2e", accent: "#0d0d0f", ink: "#f4f0e8", pattern: "sash", number: "10", note: "Sash diagonal, kerah V, potongan regular fit." },
  { id: "velocity-07", name: "Velocity 07", category: "Sepak bola", base: "#f0df56", accent: "#1c2d42", ink: "#1c2d42", pattern: "stripe", number: "7", note: "Garis vertikal tipis, cocok untuk tim sekolah." },
  { id: "northside", name: "Northside", category: "Sepak bola", base: "#273a4c", accent: "#a7b8c9", ink: "#f4f0e8", pattern: "yoke", number: "9", note: "Yoke bahu kontras, bahan dry-fit premium." },
  { id: "pressure", name: "Pressure", category: "Futsal", base: "#c22b41", accent: "#1f1f24", ink: "#f4f0e8", pattern: "block", number: "8", note: "Blok warna tegas, lengan raglan." },
  { id: "redline", name: "Redline", category: "Futsal", base: "#df5b3f", accent: "#111114", ink: "#f4f0e8", pattern: "fade", number: "11", note: "Gradasi api, printing sublimasi penuh." },
  { id: "futsal-night", name: "Night Court", category: "Futsal", base: "#17171b", accent: "#c22b41", ink: "#f4f0e8", pattern: "pin", number: "4", note: "Pinstripe halus, aksen maroon." },
];

// Featured items are selected in app/page.tsx.
