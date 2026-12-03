"use client";

import { useState } from "react";

const sapaan = [
  "Halo, aku Edu! Ketuk aku, deh.",
  "Mulai dari satu materi saja dulu.",
  "Rencana yang baik punya penanggung jawab.",
  "Sudah coba ujian akhirnya?",
  "Hasil evaluasi itu bahan rencana berikutnya.",
];

export default function EduHero() {
  const [n, setN] = useState(0);
  return (
    <div className="hero-edu">
      <p className="bubble" key={n} aria-live="polite">
        {sapaan[n % sapaan.length]}
      </p>
      <button type="button" onClick={() => setN(n + 1)} aria-label="Sapa Edu">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img key={n} className={n ? "hop" : "enter"} src="/maskot.svg" alt="Edu, maskot EduManage: burung hantu kecil bertoga yang membawa daftar periksa" width={570} height={560} fetchPriority="high" />
      </button>
    </div>
  );
}
