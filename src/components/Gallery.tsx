"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { XIcon } from "@phosphor-icons/react/dist/ssr";
import { gambar } from "@/content/foto";
import { foto, kategori, type Foto, type Kategori } from "@/content/galeri";
import { formatDate } from "@/content/site";
import Sumber from "./Sumber";

export default function Gallery() {
  const [filter, setFilter] = useState<Kategori | "Semua">("Semua");
  const [open, setOpen] = useState<Foto | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = foto.filter((f) => filter === "Semua" || f.category === filter);

  function show(f: Foto) {
    setOpen(f);
    dialog.current?.showModal();
  }

  return (
    <>
      <div className="chips" role="group" aria-label="Saring jenis kegiatan">
        {(["Semua", ...kategori] as const).map((k) => (
          <button key={k} type="button" className="chip" aria-pressed={k === filter} onClick={() => setFilter(k)}>
            {k}
          </button>
        ))}
      </div>
      <ul className="gallery">
        {list.map((f) => (
          <li key={f.src}>
            <figure className="shot">
              <button type="button" className="shot-btn" onClick={() => show(f)} aria-label={`Perbesar foto: ${f.caption}`}>
                <Image src={f.src} alt={f.alt} width={800} height={600} sizes="(max-width: 640px) 100vw, 360px" />
              </button>
              <figcaption>
                <strong>{f.caption}</strong>
                <span className="muted small">
                  {f.category}
                  {f.date ? ` · ${formatDate(f.date)}` : ""}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <details id="kredit" className="q kredit">
        <summary>Kredit foto</summary>
        <div>
          <p className="small">Foto dari Wikimedia Commons, sebagian dipotong agar pas di halaman.</p>
          {Object.values(gambar).map((g) => (
            <div key={g.src}>
              <span className="small">{g.alt}</span>
              <Sumber g={g} />
            </div>
          ))}
        </div>
      </details>

      <dialog ref={dialog} className="lightbox" aria-label="Foto diperbesar" onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}>
        {open && (
          <figure>
            <Image src={open.src} alt={open.alt} width={1280} height={960} sizes="100vw" />
            <figcaption>
              <span>{open.caption}</span>
              <button type="button" className="icon-btn" onClick={() => dialog.current?.close()} aria-label="Tutup foto">
                <XIcon size={20} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
