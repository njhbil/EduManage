"use client";

import Link from "next/link";
import { useState } from "react";
import { materi } from "@/content/materi";
import { Pilihan, putar } from "./soal";

export default function CobaSoal() {
  const bank = materi.map((m) => ({ slug: m.slug, topik: m.title, item: m.quiz[0] }));
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  if (!bank.length) return null;

  const { slug, topik } = bank[at];
  const item = putar(bank[at].item);

  function next() {
    setAt((at + 1) % bank.length);
    setPicked(null);
  }

  return (
    <div className="panel stack">
      <span className="tag blue">{topik}</span>
      <p className="question">{item.q}</p>
      <Pilihan item={item} picked={picked} reveal={picked !== null} onPick={setPicked} />
      <div aria-live="polite" className="stack">
        {picked !== null && (
          <>
            <p className={`notice ${picked === item.answer ? "good" : "bad"}`}>
              <strong>{picked === item.answer ? "Tepat. " : "Belum tepat. "}</strong>
              {item.why}
            </p>
            <div className="row">
              <button type="button" className="btn" onClick={next}>
                Soal lain
              </button>
              <Link href={`/materi/${slug}`} className="btn ghost">
                Baca materinya
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
