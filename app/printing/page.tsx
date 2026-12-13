import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Jersey Printing Jogja", description: "Printing sublimasi full print, sablon, dan bordir untuk jersey dan apparel custom MR Sport Apparel." };
const methods = [
  ["Sublimasi full print", "Warna dan grafis menyatu dengan serat kain. Cocok untuk jersey olahraga dengan desain penuh."],
  ["Sablon", "Untuk logo atau tulisan pada kaos komunitas, event, dan apparel dengan area cetak tertentu."],
  ["Bordir", "Detail yang terlihat premium untuk polo, jaket, training, dan apparel instansi."],
];
export default function PrintingPage() { return <main><PageHero kicker="Layanan / Printing" title="Detail yang" accent="tidak pudar." text="Pilih teknik yang pas untuk desain, bahan, dan karakter tim. Admin bantu rekomendasi yang masuk akal." /><section className="section"><div className="card-grid">{methods.map(([title, text], i) => <article className="info-card" key={title}><span className="num">0{i + 1}</span><b>{title}</b><p>{text}</p></article>)}</div><div className="prose" style={{ marginTop: 80 }}><h2>Bahan yang bisa dipilih</h2><p><strong>Dry-fit</strong> untuk aktivitas intens dan cepat kering. <strong>Milano</strong> dengan tekstur sporty yang lebih tebal. <strong>Benzema</strong> untuk rasa ringan dan tampilan premium. Sampel bahan dan harga final dikonfirmasi admin sebelum produksi.</p><a className="button primary" href={whatsappUrl("Halo MR Sport, saya mau konsultasi bahan dan printing jersey.")}>Tanya bahan & printing <b>↗</b></a></div></section></main>; }
