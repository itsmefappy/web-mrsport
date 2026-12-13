"use client";

import { useState } from "react";
import Jersey from "@/components/Jersey";
import { whatsappUrl } from "@/config/site";
import type { JerseyPattern } from "@/components/Jersey";

const presets: { label: string; base: string; accent: string; ink: string; pattern: JerseyPattern }[] = [
  { label: "Maroon", base: "#8e1c2e", accent: "#17171b", ink: "#f4f0e8", pattern: "sash" },
  { label: "Chalk", base: "#e7e0d2", accent: "#8e1c2e", ink: "#8e1c2e", pattern: "block" },
  { label: "Court", base: "#d9b36c", accent: "#2a1a14", ink: "#2a1a14", pattern: "yoke" },
  { label: "Night", base: "#17171b", accent: "#c52a43", ink: "#f4f0e8", pattern: "pin" },
];

export default function Hero() {
  const [preset, setPreset] = useState(presets[0]);
  const wa = whatsappUrl("Halo MR Sport, saya ingin konsultasi jersey custom.");

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <p className="eyebrow">MR Sport Apparel · Segoroyoso, Bantul</p>
        <h1>Jersey yang bikin<br /><em>tim kamu disegani.</em></h1>
        <p className="lead">Jersey sepak bola dan futsal custom. Bukan cuma seragam—ini identitas yang kamu pakai dari pemanasan pertama sampai peluit akhir. Desain bebas, bahan solid, jadi dalam <strong>10 hari.</strong></p>
        <div className="actions">
          <a className="button primary" href={wa}>Mulai konsultasi <b>↗</b></a>
          <a className="button ghost" href="#koleksi">Lihat koleksi <b>↓</b></a>
        </div>
        <div className="proof">
          <span><b>10</b><small>hari jadi</small></span>
          <span><b>4.9</b><small>rating pelanggan</small></span>
          <span><b>100%</b><small>custom design</small></span>
        </div>
      </div>

      <div className="hero-art">
        <div className="hero-grid" />
        <div className="hero-circle" />
        <div className="hero-jersey" key={preset.label}>
          <Jersey base={preset.base} accent={preset.accent} ink={preset.ink} pattern={preset.pattern} name="MR SPORT" number="10" />
        </div>
        <div className="hero-swatches" aria-label="Pilih varian warna jersey">
          {presets.map((p) => (
            <button key={p.label} className={preset.label === p.label ? "selected" : ""} style={{ background: p.base, borderColor: p.accent }} onClick={() => setPreset(p)} aria-label={`Pilih warna ${p.label}`}>
              <span>{p.label}</span>
            </button>
          ))}
        </div>
        <div className="hero-label"><span>01</span><b>BUILT TO<br />BELONG</b></div>
        <div className="art-note">CUSTOM JERSEY<br /><strong>YOGYAKARTA</strong></div>
      </div>
    </section>
  );
}
