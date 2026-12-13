import Link from "next/link";
import { site, whatsappUrl } from "@/config/site";

export default function SiteFooter() {
  return <footer><Link className="brand" href="/"><i>M</i><span>MR SPORT<small>APPAREL</small></span></Link><p>Jersey custom Jogja.<br />Solid. 10 hari.</p><div><Link href="/#koleksi">Katalog</Link><Link href="/#proses">Proses</Link><a href={whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.")}>WhatsApp</a><a href={site.instagram}>Instagram</a></div><small>© 2025 MR Sport Apparel. Dibuat untuk tim yang bergerak.</small></footer>;
}
