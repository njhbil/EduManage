"use client";

import Link from "next/link";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";

export default function MateriList() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;
  const next = materi.find((m) => !done.includes(m.slug));

  return (
    <>
      <div className="panel progress-card">
        <div className="stack" style={{ gap: 8, flex: 1, minWidth: 0 }}>
          <strong>{"Progres belajar"}</strong>
          <div className="bar" role="progressbar" aria-label="Progres belajar" aria-valuemin={0} aria-valuemax={materi.length} aria-valuenow={count}>
            <i style={{ transform: `scaleX(${count / materi.length})`, width: "100%" }} />
          </div>
          <p className="muted small">
            {count} dari {materi.length} materi selesai. Progres tersimpan di perangkat ini, tanpa akun.
          </p>
        </div>
        {next && (
          <Link href={`/materi/${next.slug}`} className="btn sm">
            {count ? "Lanjut belajar" : "Mulai belajar"}
          </Link>
        )}
      </div>
      <ul className="grid3">
        {materi.map((m) => (
          <li key={m.slug} className="box">
            {done.includes(m.slug) && <span className="tag green">Selesai</span>}
            <h3>{m.title}</h3>
            <p>{m.objectives[0]}</p>
            <Link href={`/materi/${m.slug}`} className="btn sm">
              Pelajari
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
