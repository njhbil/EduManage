"use client";

import Image from "next/image";
import { useState } from "react";
import { foto, kategori, type Kategori } from "@/content/galeri";
import { formatDate } from "@/content/site";

export default function Gallery() {
  const [filter, setFilter] = useState<Kategori | "Semua">("Semua");
  const list = foto.filter((f) => filter === "Semua" || f.category === filter);

  return (
    <>
      <div className="toolbar">
        <div className="row" role="group" aria-label="Saring jenis kegiatan">
          {(["Semua", ...kategori] as const).map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={k === filter} onClick={() => setFilter(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>
      {list.length ? (
        <ul className="gallery">
          {list.map((f) => (
            <li key={f.src}>
              <figure>
                <Image src={f.src} alt={f.caption} width={800} height={600} />
                <figcaption>
                  <strong>{f.caption}</strong>
                  <p className="muted small">
                    {f.category}
                    {f.date ? ` · ${formatDate(f.date)}` : ""} · Dokumentasi: {f.credit}
                  </p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/maskot-kepala.svg" alt="" width={120} height={114} style={{ margin: "0 auto 12px" }} />
          <strong>Belum ada foto {filter === "Semua" ? "kegiatan" : filter.toLowerCase()}</strong>
          Foto akan tampil di sini setelah dokumentasi tersedia dan izin publikasinya diperoleh.
        </div>
      )}
    </>
  );
}
