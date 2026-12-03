"use client";

import Link from "next/link";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";

// Daftar isi sungguhan: urutan angkanya adalah urutan belajar.
export default function HeroIndex() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;

  return (
    <div className="peek">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/maskot-kepala.svg" alt="Edu, maskot EduManage, mengintip dari balik daftar isi" width={400} height={380} fetchPriority="high" />
      <nav className="toc" aria-label="Daftar isi materi">
        <div className="toc-head">
          <strong>Daftar isi</strong>
          <span>{count ? `${count} dari ${materi.length} selesai` : `${materi.length} materi`}</span>
        </div>
        <ol>
          {materi.map((m, i) => (
            <li key={m.slug} style={{ animationDelay: `${450 + i * 55}ms` }}>
              <Link href={`/materi/${m.slug}`}>
                <b>{i + 1}</b>
                <span>{m.title}</span>
                {done.includes(m.slug) && <CheckCircleIcon size={18} weight="fill" aria-label="selesai" />}
              </Link>
            </li>
          ))}
        </ol>
      </nav>
    </div>
  );
}
