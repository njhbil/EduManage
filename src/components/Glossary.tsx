"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { glosarium } from "@/content/glosarium";

export default function Glossary() {
  const fromUrl = useSearchParams().get("q") ?? "";
  const [state, setState] = useState({ from: fromUrl, query: fromUrl });
  if (state.from !== fromUrl) setState({ from: fromUrl, query: fromUrl });
  const list = glosarium.filter((g) => g.term.toLowerCase().includes(state.query.trim().toLowerCase()));

  return (
    <>
      <label className="field" style={{ marginBottom: 20 }}>
        <span className="sr">Cari istilah</span>
        <input className="input" type="search" value={state.query} onChange={(e) => setState({ from: fromUrl, query: e.target.value })} placeholder="Cari istilah, misalnya akuntabilitas" />
      </label>
      {list.length ? (
        <dl className="terms">
          {list.map((g) => (
            <div key={g.term}>
              <dt>{g.term}</dt>
              <dd>{g.meaning}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <div className="empty">
          <strong>Istilah belum ada</strong>
          Coba ejaan lain, atau usulkan istilahnya lewat menu Kontak dan Saran.
        </div>
      )}
    </>
  );
}
