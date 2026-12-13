import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import CatalogExplorer from "@/components/CatalogExplorer";
import { catalog } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Katalog Jersey Custom — 20 Desain",
  description: "Lihat katalog jersey custom MR Sport Apparel: sepak bola, futsal, basket, voli, badminton, running, polo, komunitas, jaket training. Semua desain bisa diubah warna, logo, nama, dan nomor.",
  alternates: { canonical: "/katalog" },
  openGraph: { title: "Katalog Jersey Custom — MR Sport Apparel", description: "20 base desain jersey custom Jogja. Pilih, sesuaikan, pesan lewat WhatsApp." },
};

export default function KatalogPage() {
  return (
    <main>
      <PageHero kicker="Katalog" title="Pilih base," accent="jadikan milik tim." text={`${catalog.length} desain siap diubah total: warna, logo, nama, nomor—sampai terasa bener-bener punya kamu. Klik desain buat lihat detail, atau langsung chat.`} />
      <section className="section">
        <CatalogExplorer />
        <p className="fine-print" style={{ marginTop: 30 }}>Semua desain adalah milik MR Sport Apparel. Tidak memakai logo klub atau brand lain. Foto produk asli akan menggantikan mockup ini setelah tersedia.</p>
      </section>
    </main>
  );
}
