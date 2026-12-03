"use client";

import Link from "next/link";
import {
  BooksIcon,
  CalendarCheckIcon,
  CaretRightIcon,
  ChartLineUpIcon,
  CheckIcon,
  ChalkboardTeacherIcon,
  CompassIcon,
  CoinsIcon,
  BuildingsIcon,
  StudentIcon,
  TreeStructureIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";

const icons = {
  "pengertian-manajemen-pendidikan": CompassIcon,
  "perencanaan-pendidikan": CalendarCheckIcon,
  pengorganisasian: TreeStructureIcon,
  "kepemimpinan-pendidikan": ChalkboardTeacherIcon,
  "pengelolaan-sdm": UsersThreeIcon,
  "manajemen-peserta-didik": StudentIcon,
  "sarana-prasarana": BuildingsIcon,
  "pengelolaan-keuangan": CoinsIcon,
  "evaluasi-dan-mutu": ChartLineUpIcon,
} as Record<string, typeof BooksIcon>;

export default function MateriList({ slugs, progress = false }: { slugs?: string[]; progress?: boolean }) {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const list = slugs ? materi.filter((m) => slugs.includes(m.slug)) : materi;
  const count = materi.filter((m) => done.includes(m.slug)).length;

  return (
    <>
      {progress && (
        <div className="panel stack" style={{ marginBottom: 16 }}>
          <div className="row" style={{ justifyContent: "space-between" }}>
            <strong>Progres belajarmu</strong>
            <span className="muted small">
              {count} dari {materi.length} materi selesai
            </span>
          </div>
          <div className="bar" role="progressbar" aria-label="Progres belajar" aria-valuemin={0} aria-valuemax={materi.length} aria-valuenow={count}>
            <i style={{ transform: `scaleX(${count / materi.length})`, width: "100%" }} />
          </div>
          <p className="muted small">Progres disimpan di perangkat ini saja, tanpa perlu akun.</p>
        </div>
      )}
      <ul className="group">
        {list.map((m) => {
          const finished = done.includes(m.slug);
          const Icon = finished ? CheckIcon : (icons[m.slug] ?? BooksIcon);
          return (
            <li key={m.slug}>
              <Link href={`/materi/${m.slug}`} className="item">
                <span className={finished ? "tile done" : "tile"}>
                  <Icon size={22} weight={finished ? "bold" : "duotone"} aria-hidden="true" />
                </span>
                <span className="item-body">
                  <strong>{m.title}</strong>
                  <span>{finished ? "Sudah selesai dibaca" : m.objectives[0]}</span>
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
