import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { whatsappUrl } from "@/config/site";

export const metadata: Metadata = { title: "Sewa Jersey Futsal Jogja", description: "Sewa jersey futsal untuk turnamen, event, dan kebutuhan tim di Yogyakarta. Cek ketersediaan ukuran dan tarif lewat WhatsApp." };
const items = [["Jersey futsal", "S–XL", "Rp — / pcs / hari"], ["Set latihan", "S–XL", "Rp — / pcs / hari"]];

export default function SewaPage() { return <main><PageHero kicker="Sewa jersey" title="Butuh cepat?" accent="Sewa aja." text="Turnamen dadakan atau event sekolah yang butuh jersey futsal lengkap. Cek stok ukuran dan jadwal lewat chat. Tarif di bawah masih placeholder dan akan diperbarui admin." /><section className="section"><div className="table-wrap"><table><thead><tr><th>Jenis</th><th>Ukuran</th><th>Tarif</th></tr></thead><tbody>{items.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div><div className="prose" style={{ marginTop: 60 }}><h2>Syarat & ketentuan</h2><ul><li>KTP atau identitas penanggung jawab sebagai jaminan.</li><li>Jersey dikembalikan bersih, tanpa kerusakan berat.</li><li>Keterlambatan pengembalian dikenakan biaya tambahan.</li><li>Ketersediaan ukuran dan tanggal dikonfirmasi admin.</li><li>Biaya cuci dan ongkir antar-jemput menyesuaikan kesepakatan.</li></ul><a className="button primary" href={whatsappUrl("Halo MR Sport, saya mau tanya sewa jersey. Tanggal kebutuhan: ")}>Cek ketersediaan <b>↗</b></a></div></section></main>; }
