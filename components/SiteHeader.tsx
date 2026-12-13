"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { whatsappUrl } from "@/config/site";

const links = [
  { href: "/katalog", label: "Katalog" },
  { href: "/printing", label: "Printing" },
  { href: "/sewa-jersey", label: "Sewa" },
  { href: "/proses-produksi", label: "Proses" },
  { href: "/partner", label: "Partner" },
  { href: "/kontak", label: "Kontak" },
];

const wa = whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.");

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="nav">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
        <i>M</i>
        <span>MR SPORT<small>APPAREL</small></span>
      </Link>

      <nav className="nav-links">
        {links.map((l) => (
          <Link key={l.href} href={l.href}>{l.label}</Link>
        ))}
      </nav>

      <a className="nav-cta" href={wa}>Chat WhatsApp <b>↗</b></a>

      <button className={`nav-toggle ${open ? "is-open" : ""}`} aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <span /><span /><span />
      </button>

      <div className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open} inert={!open ? true : undefined}>
        <nav>
          {links.map((l, i) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ transitionDelay: `${80 + i * 40}ms` }}>
              <small>0{i + 1}</small>{l.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="button primary" href={wa} onClick={() => setOpen(false)}>Chat WhatsApp <b>↗</b></a>
          <p>Segoroyoso, Bantul<br />Yogyakarta 55791</p>
        </div>
      </div>
    </header>
  );
}
