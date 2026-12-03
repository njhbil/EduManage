"use client";

import { useMemo, useRef, useState } from "react";
import { DownloadSimpleIcon, PlusIcon, PrinterIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";
import { formatDate } from "@/content/site";
import type { Perangkat } from "@/content/perangkat";
import { useStored } from "@/lib/storage";

type Draft = { values: Record<string, string>; rows: string[][] };

export default function ToolEditor({ tool }: { tool: Perangkat }) {
  const empty = useMemo<Draft>(() => ({ values: {}, rows: tool.table.rows }), [tool]);
  const [draft, setDraft] = useStored<Draft>(`dokumen-${tool.slug}`, empty);
  const [confirming, setConfirming] = useState(false);
  const paper = useRef<HTMLDivElement>(null);

  const setValue = (id: string, v: string) => setDraft({ ...draft, values: { ...draft.values, [id]: v } });
  const setCell = (r: number, c: number, v: string) =>
    setDraft({ ...draft, rows: draft.rows.map((row, i) => (i === r ? row.map((cell, j) => (j === c ? v : cell)) : row)) });

  const shown = (id: string, type?: string) => {
    const v = draft.values[id] ?? "";
    return type === "date" && v ? formatDate(v) : v;
  };

  function download() {
    if (!paper.current) return;
    const style =
      "body{font-family:Calibri,Arial,sans-serif;font-size:11pt}h2{text-align:center;text-transform:uppercase}table{width:100%;border-collapse:collapse}th,td{border:1px solid #555;padding:5px 8px;text-align:left;vertical-align:top;white-space:pre-wrap}";
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${style}</style></head><body>${paper.current.innerHTML}</body></html>`;
    const url = URL.createObjectURL(new Blob([String.fromCharCode(0xfeff), html], { type: "application/msword" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${tool.slug}.doc`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="wrap editor">
      <form className="panel stack no-print" onSubmit={(e) => e.preventDefault()} aria-label="Isian dokumen">
        <h2 style={{ fontSize: "1.2rem" }}>Isi dokumen</h2>
        <p className="muted small">Isian tersimpan otomatis di perangkat ini dan tidak dikirim ke mana pun.</p>
        {tool.fields.map((f) => (
          <label key={f.id} className="field">
            {f.label}
            {f.long ? (
              <textarea className="input" value={draft.values[f.id] ?? ""} onChange={(e) => setValue(f.id, e.target.value)} />
            ) : (
              <input className="input" type={f.type ?? "text"} value={draft.values[f.id] ?? ""} onChange={(e) => setValue(f.id, e.target.value)} />
            )}
          </label>
        ))}
        <h3 style={{ marginTop: 8 }}>{tool.table.title}</h3>
        {draft.rows.map((row, r) => (
          <div key={r} className="line-row">
            <div className="row" style={{ justifyContent: "space-between" }}>
              <strong className="small">Baris {r + 1}</strong>
              <button type="button" className="icon-btn" aria-label={`Hapus baris ${r + 1}`} disabled={draft.rows.length === 1} onClick={() => setDraft({ ...draft, rows: draft.rows.filter((_, i) => i !== r) })}>
                <TrashIcon size={18} aria-hidden="true" />
              </button>
            </div>
            {tool.table.columns.map((col, c) => (
              <label key={col} className="field">
                {col}
                <input className="input" value={row[c] ?? ""} onChange={(e) => setCell(r, c, e.target.value)} />
              </label>
            ))}
          </div>
        ))}
        <button type="button" className="btn ghost" onClick={() => setDraft({ ...draft, rows: [...draft.rows, tool.table.columns.map(() => "")] })}>
          <PlusIcon size={18} aria-hidden="true" /> Tambah baris
        </button>
        {confirming ? (
          <div className="notice bad row" role="alert">
            <span style={{ flex: 1 }}>Hapus semua isian dokumen ini?</span>
            <button type="button" className="btn sm" onClick={() => { setDraft(null); setConfirming(false); }}>
              Ya, kosongkan
            </button>
            <button type="button" className="btn ghost sm" onClick={() => setConfirming(false)}>
              Batal
            </button>
          </div>
        ) : (
          <button type="button" className="btn ghost sm" onClick={() => setConfirming(true)}>
            Kosongkan isian
          </button>
        )}
      </form>

      <div className="stack preview">
        <div className="row no-print">
          <button type="button" className="btn" onClick={() => window.print()}>
            <PrinterIcon size={19} aria-hidden="true" /> Cetak atau simpan PDF
          </button>
          <button type="button" className="btn ghost" onClick={download}>
            <DownloadSimpleIcon size={19} aria-hidden="true" /> Unduh untuk Word
          </button>
        </div>
        <div className="paper" ref={paper}>
          <h2>{tool.title.replace(/^(Format|Tabel) /, "")}</h2>
          <table className="meta">
            <tbody>
              {tool.fields.map((f) => (
                <tr key={f.id}>
                  <th scope="row">{f.label}</th>
                  <td>{shown(f.id, f.type) || " "}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>{tool.table.title}</h3>
          <table>
            <thead>
              <tr>
                {tool.table.columns.map((c) => (
                  <th key={c} scope="col">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {draft.rows.map((row, r) => (
                <tr key={r}>
                  {tool.table.columns.map((c, i) => (
                    <td key={c}>{row[i] || " "}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
