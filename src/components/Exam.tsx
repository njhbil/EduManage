"use client";

import Link from "next/link";
import { useState } from "react";
import { materi } from "@/content/materi";
import { useStored } from "@/lib/storage";
import { Confetti, Edu, Pilihan, susun, type Soal } from "./soal";

type Butir = Soal & { slug: string; topic: string };

const PER_TOPIK = 2;
const TOTAL = materi.length * PER_TOPIK;
const LULUS = Math.ceil(TOTAL * 0.7);

const acak = <T,>(list: T[]) =>
  list
    .map((v) => ({ v, n: Math.random() }))
    .sort((a, b) => a.n - b.n)
    .map((x) => x.v);

function buatNaskah(): Butir[] {
  return acak(
    materi.flatMap((m) =>
      acak(m.quiz)
        .slice(0, PER_TOPIK)
        .map((q) => ({ ...susun(q, acak(q.options.map((_, i) => i))), slug: m.slug, topic: m.title })),
    ),
  );
}

export default function Exam() {
  const [paper, setPaper] = useState<Butir[] | null>(null);
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [step, setStep] = useState(0);
  const [best, setBest] = useStored<number>("ujian-terbaik", -1);

  function start() {
    setPaper(buatNaskah());
    setAnswers([]);
    setStep(0);
    window.scrollTo({ top: 0 });
  }

  if (!paper) {
    return (
      <div className="panel result">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/maskot.svg" alt="" width={190} height={187} />
        <h2>Siap diuji Edu?</h2>
        <p className="muted">
          {TOTAL} soal acak, {PER_TOPIK} dari setiap materi. Lulus bila benar minimal {LULUS}. Pembahasan muncul setelah selesai.
        </p>
        {best >= 0 && (
          <p className="tag blue">
            Nilai terbaikmu: {best} dari {TOTAL}
          </p>
        )}
        <button type="button" className="btn lg" onClick={start}>
          Mulai ujian
        </button>
      </div>
    );
  }

  const score = paper.filter((p, i) => answers[i] === p.answer).length;

  if (step >= paper.length) {
    const passed = score >= LULUS;
    const wrong = paper.map((p, i) => ({ p, picked: answers[i] })).filter(({ p, picked }) => picked !== p.answer);
    return (
      <div className="stack slide-in">
        <div className="panel result" role="status">
          {passed && <Confetti />}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={passed ? "/edu-senang.svg" : "/edu-sedih.svg"} alt="" width={160} height={152} />
          <p className="score">
            {score}
            <span>/{paper.length}</span>
          </p>
          <h2>{passed ? "Selamat, kamu lulus!" : "Belum lulus, tapi sudah mencoba."}</h2>
          <p className="muted">{passed ? "Edu bangga. Coba lagi kapan saja untuk soal yang berbeda." : `Perlu ${LULUS} jawaban benar. Pelajari lagi topik yang masih merah.`}</p>
          <button type="button" className="btn lg" onClick={start}>
            Ujian lagi
          </button>
        </div>

        <h2 className="part">Hasil per topik</h2>
        <ul className="group">
          {materi.map((m) => {
            const benar = paper.filter((p, i) => p.slug === m.slug && answers[i] === p.answer).length;
            return (
              <li key={m.slug}>
                <Link href={`/materi/${m.slug}`} className="item">
                  <span className="item-body">
                    <strong>{m.title}</strong>
                  </span>
                  <span className={`tag ${benar === PER_TOPIK ? "green" : benar === 0 ? "red" : "blue"}`}>
                    {benar}/{PER_TOPIK}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {wrong.length > 0 && (
          <>
            <h2 className="part">Pembahasan yang keliru</h2>
            {wrong.map(({ p, picked }) => (
              <div key={p.q} className="panel stack">
                <p className="muted small">{p.topic}</p>
                <p className="question">{p.q}</p>
                <Pilihan item={p} picked={picked ?? null} reveal onPick={() => {}} />
                <p className="notice">{p.why}</p>
              </div>
            ))}
          </>
        )}
      </div>
    );
  }

  const item = paper[step];
  const picked = answers[step] ?? null;

  function choose(i: number) {
    const next = [...answers];
    next[step] = i;
    setAnswers(next);
  }

  function forward() {
    if (step === paper!.length - 1) {
      if (score > best) setBest(score);
      window.scrollTo({ top: 0 });
    }
    setStep(step + 1);
  }

  const half = Math.floor(paper.length / 2);
  const cheer = step === 0 ? "Mulai! Baca soalnya baik-baik." : step === half ? "Sudah setengah jalan, hebat." : step === paper.length - 1 ? "Soal terakhir. Semangat!" : picked === null ? "Pilih satu jawaban." : "Oke, bisa diganti sebelum lanjut.";

  return (
    <div className="panel stack quiz">
      <div className="bar" role="progressbar" aria-label="Kemajuan ujian" aria-valuemin={0} aria-valuemax={paper.length} aria-valuenow={step}>
        <i style={{ width: "100%", transform: `scaleX(${(step + 1) / paper.length})` }} />
      </div>
      <p className="muted small">
        Soal {step + 1} dari {paper.length} · {item.topic}
      </p>
      <div key={step} className="stack slide-in">
        <Edu mood="biasa">{cheer}</Edu>
        <p className="question">{item.q}</p>
        <Pilihan item={item} picked={picked} reveal={false} onPick={choose} />
      </div>
      <div className="row" style={{ justifyContent: "space-between" }}>
        <button type="button" className="btn ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
          Kembali
        </button>
        <button type="button" className="btn" disabled={picked === null} onClick={forward}>
          {step === paper.length - 1 ? "Kumpulkan" : "Lanjut"}
        </button>
      </div>
    </div>
  );
}
