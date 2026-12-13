"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Jersey from "@/components/Jersey";
import { catalog, categories, type JerseyItem } from "@/data/catalog";
import { whatsappUrl } from "@/config/site";

function orderLink(item: JerseyItem) {
  return whatsappUrl(`Halo MR Sport, saya mau pesan desain ini:\n\nDesain: ${item.name}\nKategori: ${item.category}\nCatatan: ${item.note}\n\nMohon info harga dan estimasi produksinya.`);
}

export default function CatalogExplorer() {
  const [active, setActive] = useState<string>("Semua");
  const [selected, setSelected] = useState<JerseyItem | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const items = useMemo(() => (active === "Semua" ? catalog : catalog.filter((i) => i.category === active)), [active]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    const opener = openerRef.current;
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      opener?.focus();
    };
  }, [selected]);

  const open = (item: JerseyItem) => {
    openerRef.current = document.activeElement as HTMLElement | null;
    setSelected(item);
  };

  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter kategori jersey">
        <button role="tab" aria-selected={active === "Semua"} className={active === "Semua" ? "active" : ""} onClick={() => setActive("Semua")}>Semua <small>{catalog.length}</small></button>
        {categories.map((c) => (
          <button key={c} role="tab" aria-selected={active === c} className={active === c ? "active" : ""} onClick={() => setActive(c)}>
            {c} <small>{catalog.filter((i) => i.category === c).length}</small>
          </button>
        ))}
      </div>

      <div className="product-grid" key={active}>
        {items.map((item) => (
          <article className="product product-hover" key={item.id}>
            <button className="product-visual" onClick={() => open(item)} aria-label={`Lihat detail ${item.name}`}>
              {item.image ? (
                <Image 
                  src={item.image} 
                  alt={`Jersey ${item.name} kategori ${item.category}`} 
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  style={{ objectFit: 'cover' }}
                />
              ) : (
                <Jersey base={item.base} accent={item.accent} ink={item.ink} pattern={item.pattern} name={item.name.split(" ")[0]} number={item.number} />
              )}
              <span className="product-index">MR / {item.category}</span>
              <span className="product-overlay"><b>Lihat detail</b><em>↗</em></span>
            </button>
            <div className="product-meta">
              <div><b>{item.name}</b><small>{item.category}</small></div>
              <a href={orderLink(item)} onClick={(e) => e.stopPropagation()} aria-label={`Pesan desain ${item.name} lewat WhatsApp`}>↗</a>
            </div>
          </article>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-label={`Detail ${selected.name}`} onClick={(e) => e.stopPropagation()}>
            <button ref={closeRef} className="modal-close" onClick={() => setSelected(null)} aria-label="Tutup detail">×</button>
            <div className="modal-visual">
              {selected.image ? (
                <Image src={selected.image} alt={`Jersey ${selected.name}`} fill sizes="(max-width: 768px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
              ) : (
                <Jersey base={selected.base} accent={selected.accent} ink={selected.ink} pattern={selected.pattern} name={selected.name.split(" ")[0]} number={selected.number} />
              )}
            </div>
            <div className="modal-body">
              <p className="eyebrow">Desain {String(catalog.indexOf(selected) + 1).padStart(2, "0")}</p>
              <h3>{selected.name}</h3>
              <p className="modal-category">{selected.category}</p>
              <p className="modal-note">{selected.note}</p>
              <dl className="spec-list"><div><dt>Bahan</dt><dd>Dry-fit, Milano, atau Benzema</dd></div><div><dt>Printing</dt><dd>Full sublimasi</dd></div><div><dt>Minimal</dt><dd>12 pcs (gratis 1 pcs)</dd></div></dl>
              <a className="button primary" href={orderLink(selected)}>Pesan desain ini <b>↗</b></a>
              <p className="fine-print">Bisa diubah warna, logo, nama, dan nomor. Biaya final dikonfirmasi admin.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
