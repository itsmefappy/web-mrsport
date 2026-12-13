import Link from "next/link";
import { whatsappUrl } from "@/config/site";

export default function PageHero({ kicker, title, accent, text, cta = true }: { kicker: string; title: string; accent?: string; text: string; cta?: boolean }) {
  return (
    <section className="page-hero">
      <p className="eyebrow">{kicker}</p>
      <h1>{title} {accent && <em>{accent}</em>}</h1>
      <p>{text}</p>
      {cta && (
        <div className="actions" style={{ marginTop: 28 }}>
          <a className="button primary" href={whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.")}>Mulai konsultasi <b>↗</b></a>
          <Link className="button ghost" href="/katalog">Lihat katalog</Link>
        </div>
      )}
    </section>
  );
}
