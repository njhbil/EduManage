"use client";

import Link from "next/link";
import { useState } from "react";
import { CaretRightIcon, MegaphoneIcon, NewspaperIcon } from "@phosphor-icons/react/dist/ssr";
import { artikelTerbaru } from "@/content/artikel";
import { formatDate } from "@/content/site";

const filters = ["Semua", "Artikel", "Berita"] as const;

export default function ArticleList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Semua");
  const list = artikelTerbaru.filter((a) => filter === "Semua" || a.kind === filter);

  return (
    <>
      <div className="toolbar">
        <div className="row" role="group" aria-label="Saring jenis tulisan">
          {filters.map((f) => (
            <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
      </div>
      <ul className="group">
        {list.map((a) => {
          const Icon = a.kind === "Berita" ? MegaphoneIcon : NewspaperIcon;
          return (
            <li key={a.slug}>
              <Link href={`/artikel/${a.slug}`} className="item" style={{ paddingBlock: 20 }}>
                <span className="tile">
                  <Icon size={22} weight="duotone" aria-hidden="true" />
                </span>
                <span className="item-body">
                  <strong>{a.title}</strong>
                  <span>{a.excerpt}</span>
                  <span>
                    {a.kind} · {a.topic} · {formatDate(a.date)}
                  </span>
                </span>
                <CaretRightIcon className="chev" size={16} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
