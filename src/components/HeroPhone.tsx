"use client";

import Link from "next/link";
import { CheckIcon, NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import { materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";
import MateriIcon from "./MateriIcon";

const shown = materi.slice(0, 4);

export default function HeroPhone() {
  const [done] = useStored<string[]>("materi-selesai", NONE);
  const count = materi.filter((m) => done.includes(m.slug)).length;
  const next = materi.find((m) => !done.includes(m.slug)) ?? materi[0];
  const round = 2 * Math.PI * 26;

  return (
    <div className="stage">
      <div className="phone">
        <span className="island" aria-hidden="true" />
        <p className="phone-title">Belajarku</p>
        <Link href={`/materi/${next.slug}`} className="widget progress-widget">
          <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true">
            <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.25)" strokeWidth="7" />
            <circle
              cx="32"
              cy="32"
              r="26"
              fill="none"
              stroke="#ffd24d"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={round}
              strokeDashoffset={round * (1 - count / materi.length)}
              transform="rotate(-90 32 32)"
              opacity={count ? 1 : 0}
            />
            <text x="32" y="37" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">
              {count}/{materi.length}
            </text>
          </svg>
          <span>
            <small>{count ? "Lanjutkan belajar" : "Mulai belajar"}</small>
            <strong>{next.title}</strong>
          </span>
        </Link>
        <ul className="phone-list">
          {shown.map((m) => (
            <li key={m.slug}>
              <Link href={`/materi/${m.slug}`}>
                <MateriIcon slug={m.slug} size={36} />
                <span>{m.title}</span>
                {done.includes(m.slug) && <CheckIcon size={16} weight="bold" aria-label="selesai" />}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mascot-wrap">
        <p className="bubble">Halo, aku Edu! Belajar bareng, yuk.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/maskot.svg" alt="Edu, maskot EduManage: burung hantu kecil bertoga yang membawa daftar periksa" width={570} height={560} fetchPriority="high" />
      </div>

      <Link href="/perangkat/notulen-rapat" className="float-card">
        <span className="app-icon" style={{ width: 40, height: 40, borderRadius: 12, background: "linear-gradient(160deg,#ffd966,#d99a0b)", color: "#17203f" }}>
          <NotePencilIcon size={22} weight="fill" aria-hidden="true" />
        </span>
        <span>
          <strong>Notulen rapat</strong>
          <small>Isi, lalu cetak PDF</small>
        </span>
      </Link>
    </div>
  );
}
