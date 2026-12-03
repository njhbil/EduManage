"use client";

import { useState } from "react";
import { ArrowSquareOutIcon, BookmarkSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { referensi, sitasi } from "@/content/referensi";
import { NONE, useStored } from "@/lib/storage";
import CopyButton from "./CopyButton";

const filters = ["Semua", "Buku", "Jurnal", "Portal", "Disimpan"] as const;

export default function ReferenceList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const [query, setQuery] = useState("");
  const [saved, setSaved] = useStored<string[]>("referensi-disimpan", NONE);

  const list = referensi.filter(
    (r) =>
      (filter === "Semua" || (filter === "Disimpan" ? saved.includes(r.id) : r.type === filter)) &&
      `${r.title} ${r.author} ${r.summary}`.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <div className="toolbar">
        <div className="row" role="group" aria-label="Saring jenis referensi">
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <label className="field" style={{ flex: "1 1 220px", maxWidth: 340 }}>
          <span className="sr">Cari referensi</span>
          <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari judul atau penulis" />
        </label>
      </div>
      {!list.length && (
        <div className="empty">
          <strong>{filter === "Disimpan" && !saved.length ? "Belum ada referensi yang disimpan" : "Tidak ada yang cocok"}</strong>
          {filter === "Disimpan" && !saved.length ? "Tekan tombol Simpan pada referensi, lalu kembali ke sini." : "Ubah kata kunci atau pilih saringan Semua."}
        </div>
      )}
      <ul className="cols" style={{ listStyle: "none" }}>
        {list.map((r) => {
          const kept = saved.includes(r.id);
          return (
            <li key={r.id} id={r.id} className="sheet-card" style={{ scrollMarginTop: 90 }}>
              <div className="row">
                <span className="tag blue">{r.type}</span>
                {r.openAccess && <span className="tag green">Bisa dibaca daring</span>}
              </div>
              <h2 style={{ fontSize: "1.08rem" }}>{r.title}</h2>
              <p className="small muted">
                {r.author}
                {r.year ? `, ${r.year}` : ""}
                {r.publisher ? `. ${r.publisher}` : ""}
              </p>
              <p className="small">{r.summary}</p>
              <div className="row" style={{ marginTop: "auto", paddingTop: 6 }}>
                <a className="btn sm" href={r.url} target="_blank" rel="noopener noreferrer">
                  Buka sumber <ArrowSquareOutIcon size={16} aria-hidden="true" />
                </a>
                <CopyButton text={sitasi(r)} label="Salin sitasi" />
                <button type="button" className="btn ghost sm" aria-pressed={kept} onClick={() => setSaved(kept ? saved.filter((s) => s !== r.id) : [...saved, r.id])}>
                  <BookmarkSimpleIcon size={18} weight={kept ? "fill" : "regular"} aria-hidden="true" />
                  {kept ? "Disimpan" : "Simpan"}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
