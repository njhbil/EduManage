"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { artikelTerbaru } from "@/content/artikel";
import { sampulArtikel } from "@/content/foto";
import { formatDate } from "@/content/site";

const filters = ["Semua", "Artikel", "Berita"] as const;

export default function ArticleList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const list = artikelTerbaru.filter((a) => filter === "Semua" || a.kind === filter);

  return (
    <>
      <div className="toolbar">
        <div className="chips" role="group" aria-label="Saring jenis tulisan">
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <ul className="cards">
        {list.map((a) => {
          const g = sampulArtikel[a.slug];
          return (
            <li key={a.slug}>
              <Link href={`/artikel/${a.slug}`} className="card">
                {g && <Image src={g.src} alt="" width={640} height={420} sizes="(max-width: 640px) 100vw, 420px" />}
                <span className="card-body">
                  <span className="muted small">
                    {a.kind} · {a.topic} · {formatDate(a.date)}
                  </span>
                  <strong>{a.title}</strong>
                  <span className="muted">{a.excerpt}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
