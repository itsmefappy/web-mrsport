import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Proses Produksi Jersey 10 Hari", description: "Alur produksi jersey custom MR Sport Apparel: konsultasi, desain, mockup, DP, produksi, pelunasan, pengiriman. Estimasi 10 hari kerja." };
const steps = [
  ["Konsultasi", "Ceritakan kebutuhan tim sepak bola atau futsal: jumlah, bahan, dan deadline."],
  ["Desain & mockup", "Tim desain menyiapkan mockup berdasarkan referensi kamu."],
  ["Persetujuan", "Revisi sampai desain pas, lalu kamu setujui versi final."],
  ["DP", "Produksi dimulai setelah DP diterima."],
  ["Produksi", "Printing, jahit, dan quality check berjalan sesuai antrean."],
  ["Pelunasan", "Sisa pembayaran diselesaikan sebelum pengiriman."],
  ["Pengiriman", "Dikirim ke alamat tim atau diambil langsung di workshop."],
];

export default function ProsesPage() { return <main><PageHero kicker="Proses produksi" title="Tujuh langkah." accent="Sepuluh hari. Jelas." text="Setiap tahap punya update. Tidak ada tebak-tebakan jersey kamu sudah sampai mana." /><section className="section"><div className="card-grid" style={{ gridTemplateColumns: "repeat(2,1fr)" }}>{steps.map(([title, text], i) => <article className="info-card" key={title}><span className="num">LANGKAH 0{i + 1}</span><b>{title}</b><p>{text}</p></article>)}</div><p className="fine-print" style={{ marginTop: 25 }}>Estimasi 10 hari kerja dihitung setelah desain disetujui dan DP masuk. Jumlah besar atau musim ramai bisa lebih lama dan akan diinformasikan admin.</p><div style={{ marginTop: 50 }}><a className="button primary" href={whatsappUrl("Halo MR Sport, saya mau mulai pesan jersey. Deadline kebutuhan: ")}>Mulai dari langkah pertama <b>↗</b></a></div></section></main>; }
