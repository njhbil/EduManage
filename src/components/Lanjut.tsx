"use client";

import Link from "next/link";
import { CaretRightIcon, StarIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";

const level = (n: number) => (n >= 9 ? "Ahli Manajemen" : n >= 6 ? "Jagoan" : n >= 3 ? "Rajin" : "Pemula");

export default function Lanjut() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;
  const next = materi.find((m) => !done.includes(m.slug));
  if (!materi.length) return null;

  return (
    <Link href={next ? `/materi/${next.slug}` : "/ujian"} className="lanjut">
      <span className="lanjut-body">
        <span className="muted small">
          Levelmu: <b>{level(count)}</b> · {count} dari {materi.length} bintang
        </span>
        <strong>{next ? `${count ? "Lanjutkan" : "Mulai dari"}: ${next.title}` : "Semua bintang terkumpul. Coba ujiannya!"}</strong>
        <span className="stars" aria-hidden="true">
          {materi.map((m, i) => (
            <StarIcon key={m.slug} size={20} weight="fill" className={i < count ? "on" : undefined} />
          ))}
        </span>
      </span>
      <CaretRightIcon size={20} aria-hidden="true" />
    </Link>
  );
}
