"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { search, suggestions } from "@/lib/search";

export default function SearchPage() {
  const params = useSearchParams();
  const fromUrl = params.get("q") ?? "";
  const [state, setState] = useState({ from: fromUrl, query: fromUrl });
  if (state.from !== fromUrl) setState({ from: fromUrl, query: fromUrl });
  const query = state.query;
  const setQuery = (q: string) => setState({ from: fromUrl, query: q });
  const hits = search(query);

  return (
    <>
      <label className="field">
        <span className="sr">Cari materi, artikel, atau referensi</span>
        <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari materi, artikel, atau referensi" />
      </label>
      <p className="muted small" style={{ margin: "14px 0" }} role="status">
        {query.trim() ? `${hits.length} hasil untuk “${query.trim()}”` : "Ketik kata kunci untuk mulai mencari."}
      </p>
      {(!query.trim() || !hits.length) && (
        <div className="row">
          {suggestions.map((s) => (
            <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
      {!!hits.length && (
        <ul className="group">
          {hits.map((h) => (
            <li key={h.href + h.title}>
              <Link href={h.href} className="item">
                <span className="item-body">
                  <strong>{h.title}</strong>
                  <span>{h.text}</span>
                </span>
                <span className="tag">{h.type}</span>
                <CaretRightIcon className="chev" size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
