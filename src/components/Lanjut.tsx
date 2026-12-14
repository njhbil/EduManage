"use client";

import Link from "next/link";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";

export default function Lanjut() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;
  const next = materi.find((m) => !done.includes(m.slug));
  if (!materi.length) return null;

  return (
    <Link href={next ? `/materi/${next.slug}` : "/ujian"} className="lanjut">
      <span className="lanjut-body">
        <span className="muted small">
          {count} dari {materi.length} materi selesai
        </span>
        <strong>{next ? `${count ? "Lanjutkan" : "Mulai dari"}: ${next.title}` : "Semua materi selesai. Coba ujiannya."}</strong>
        <span className="bar" aria-hidden="true">
          <i style={{ transform: `scaleX(${count / materi.length})` }} />
        </span>
      </span>
      <CaretRightIcon size={20} aria-hidden="true" />
    </Link>
  );
}
