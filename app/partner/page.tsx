import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Partner Jersey Sepak Bola & Futsal", description: "Program kemitraan MR Sport Apparel untuk reseller, EO event, sekolah, dan tim sepak bola serta futsal di Yogyakarta." };
const perks = [
  ["Harga reseller", "Skema harga khusus untuk pesanan rutin dan volume besar."],
  ["Desain dibantu", "Tim desain membantu menyiapkan mockup untuk klien kamu."],
  ["Produksi terjadwal", "Antrean produksi yang jelas agar deadline event tetap aman."],
  ["Materi promosi", "Katalog dan foto produk siap pakai untuk kebutuhan jualan."],
];

export default function PartnerPage() {
  return (
    <main>
      <PageHero kicker="Partner & klien" title="Kerja bareng," accent="tumbuh bareng." text="Terbuka untuk reseller, EO, sekolah, instansi, dan tim sepak bola atau futsal yang butuh partner produksi konsisten. Bukan cuma supplier—partner yang paham deadline kamu sama pentingnya dengan kualitas." />
      <section className="section">
        <div className="card-grid">{perks.map(([title, text], i) => <article className="info-card" key={title}><span className="num">0{i + 1}</span><b>{title}</b><p>{text}</p></article>)}</div>
        <div style={{ marginTop: 80 }}>
          <p className="eyebrow">Klien & partner</p>
          <div className="partner-grid">
            {["Tim Futsal Kampus", "Tim Sepak Bola Kampung", "SSB & Sekolah", "Instansi", "EO Event", "Perusahaan"].map((c) => <div key={c} className="partner-tile"><span>LOGO PLACEHOLDER</span><b>{c}</b></div>)}
          </div>
          <p className="fine-print" style={{ marginTop: 20 }}>Ganti kotak ini dengan logo klien yang sudah memberi izin. Jangan memakai logo klub atau brand tanpa persetujuan.</p>
        </div>
        <div style={{ marginTop: 50 }}><a className="button primary" href={whatsappUrl("Halo MR Sport, saya mau tanya program reseller/partner.")}>Ajukan kerja sama <b>↗</b></a></div>
      </section>
    </main>
  );
}
