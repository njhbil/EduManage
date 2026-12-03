"use client";

import Link from "next/link";
import { CaretRightIcon, CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";
import MateriIcon from "./MateriIcon";

export default function MateriList() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;
  const next = materi.find((m) => !done.includes(m.slug));

  return (
    <>
      <div className="panel progress-card">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/maskot-kepala.svg" alt="" width={84} height={80} />
        <div className="stack" style={{ gap: 8, flex: 1, minWidth: 0 }}>
          <strong>{count === materi.length ? "Hebat, semua materi sudah kamu selesaikan!" : count ? "Lanjutkan, kamu sudah mulai." : "Yuk mulai dari materi pertama."}</strong>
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
      <ul className="group">
        {materi.map((m) => {
          const finished = done.includes(m.slug);
          return (
            <li key={m.slug}>
              <Link href={`/materi/${m.slug}`} className="item">
                <MateriIcon slug={m.slug} />
                <span className="item-body">
                  <strong>{m.title}</strong>
                  <span>{m.objectives[0]}</span>
                </span>
                {finished && (
                  <span className="tag green">
                    <CheckCircleIcon size={14} weight="fill" aria-hidden="true" style={{ display: "inline", verticalAlign: "-2px" }} /> Selesai
                  </span>
                )}
                <CaretRightIcon className="chev" size={16} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
