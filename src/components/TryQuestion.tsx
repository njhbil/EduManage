"use client";

import Link from "next/link";
import { useState } from "react";
import { materi } from "@/content/materi";
import { Edu, Pilihan, putar } from "./soal";

const pool = materi.map((m) => ({ ...putar(m.quiz[0]), slug: m.slug, topic: m.title }));

export default function TryQuestion() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = pool[index];
  const right = picked === q.answer;

  return (
    <div className="panel stack try-card quiz">
      <Edu mood={picked === null ? "biasa" : right ? "senang" : "sedih"}>{picked === null ? `Topik ${q.topic}. Menurutmu yang mana?` : right ? "Yey, tepat!" : "Hampir. Cek penjelasannya, ya."}</Edu>
      <h3 className="question">{q.q}</h3>
      <Pilihan item={q} picked={picked} reveal={picked !== null} onPick={setPicked} />
      <div aria-live="polite" className="stack">
        {picked !== null && (
          <>
            <p className={`notice ${right ? "good" : "bad"}`}>{q.why}</p>
            <div className="row">
              <Link href={`/materi/${q.slug}`} className="btn sm">
                Pelajari topik ini
              </Link>
              <button
                type="button"
                className="btn ghost sm"
                onClick={() => {
                  setIndex((index + 1) % pool.length);
                  setPicked(null);
                }}
              >
                Soal lain
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
