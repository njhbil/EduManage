"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircleIcon, CircleIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";

const pool = materi.map((m) => ({ ...m.quiz[0], slug: m.slug, topic: m.title }));

export default function TryQuestion() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const q = pool[index];
  const right = picked === q.answer;

  return (
    <div className="panel stack try-card">
      <p className="muted small">Topik: {q.topic}</p>
      <h3 style={{ fontSize: "1.2rem", lineHeight: 1.35 }}>{q.q}</h3>
      {q.options.map((option, j) => {
        const state = picked === null ? "" : j === q.answer ? " right" : picked === j ? " wrong" : "";
        const Icon = state === " right" ? CheckCircleIcon : state === " wrong" ? XCircleIcon : CircleIcon;
        return (
          <button key={`${index}-${option}`} type="button" className={`option${state}`} disabled={picked !== null} onClick={() => setPicked(j)}>
            <Icon size={20} weight={state ? "fill" : "regular"} aria-hidden="true" style={{ flex: "none" }} />
            {option}
          </button>
        );
      })}
      <div aria-live="polite" className="stack">
        {picked !== null && (
          <>
            <p className={`notice ${right ? "good" : "bad"}`}>
              <strong>{right ? "Tepat sekali. " : "Hampir. "}</strong>
              {q.why}
            </p>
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
