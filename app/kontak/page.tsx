import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { site, whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Kontak & Lokasi", description: "Hubungi MR Sport Apparel di Segoroyoso, Bantul, Yogyakarta. Konsultasi custom jersey melalui WhatsApp dan Instagram." };
export default function KontakPage() {
  return <main><PageHero kicker="Kontak & lokasi" title="Ketemu langsung" accent="atau chat aja." text="Workshop di Segoroyoso, Bantul. Bisa ambil langsung atau kirim ke seluruh Indonesia. Lebih nyaman chat dulu? Gas aja." /><section className="section contact-layout"><div className="contact-info"><p className="eyebrow">MR Sport Apparel</p><h2>Datang atau<br /><em>chat kami.</em></h2><div className="contact-list"><div><b>Alamat</b><p>{site.address}</p></div><div><b>Jam operasional</b><p>{site.hours}</p></div><div><b>Online</b><p><a href={site.instagram}>Instagram @mr_sport_apparel</a><br /><a href={site.threads}>Threads @mr_sport_apparel</a></p></div></div><a className="button primary" href={whatsappUrl("Halo MR Sport, saya ingin datang / konsultasi jersey custom.")}>Chat WhatsApp <b>↗</b></a></div><div className="map-placeholder"><span>MAP PLACEHOLDER</span><b>Segoroyoso<br />Bantul 55791</b><small>Ganti bidang ini dengan Google Maps embed setelah URL lokasi final tersedia.</small></div></section></main>;
}
