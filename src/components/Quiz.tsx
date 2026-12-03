"use client";

import { useMemo, useState } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { Materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";
import { Confetti, Edu, Pilihan, putar } from "./soal";

export default function Quiz({ slug, items }: { slug: string; items: Materi["quiz"] }) {
  const soal = useMemo(() => items.map(putar), [items]);
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const [done, setDone] = useStored<string[]>("materi-selesai", NONE);
  const finished = done.includes(slug);

  const item = soal[step];
  const picked = answers[step] ?? null;
  const score = soal.filter((s, i) => answers[i] === s.answer).length;
  const passed = score >= Math.ceil(soal.length * 0.8);

  function next() {
    const last = step === soal.length - 1;
    if (last && passed && !finished) setDone([...done, slug]);
    setStep(step + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  return (
    <div className="stack">
      <div className="panel stack quiz">
        <div className="steps" role="img" aria-label={`${answers.length} dari ${soal.length} soal terjawab`}>
          {soal.map((s, i) => (
            <i key={s.q} className={answers[i] === undefined ? (i === step ? "now" : "") : answers[i] === s.answer ? "ok" : "no"} />
          ))}
        </div>

        {item ? (
          <div key={step} className="stack slide-in">
            <Edu mood={picked === null ? "biasa" : picked === item.answer ? "senang" : "sedih"}>
              {picked === null ? `Soal ${step + 1} dari ${soal.length}. Pelan-pelan saja.` : picked === item.answer ? "Yey, tepat!" : "Belum pas. Cek penjelasannya, ya."}
            </Edu>
            <p className="question">{item.q}</p>
            <Pilihan item={item} picked={picked} reveal={picked !== null} onPick={(i) => setAnswers([...answers, i])} />
            <div aria-live="polite" className="stack">
              {picked !== null && (
                <>
                  <p className={`notice ${picked === item.answer ? "good" : "bad"}`}>{item.why}</p>
                  <button type="button" className="btn lg" onClick={next}>
                    {step === soal.length - 1 ? "Lihat hasil" : "Soal berikutnya"}
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="result slide-in" role="status">
            {passed && <Confetti />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={passed ? "/edu-senang.svg" : "/maskot-kepala.svg"} alt="" width={150} height={142} />
            <p className="score">
              {score}
              <span>/{soal.length}</span>
            </p>
            <strong>{passed ? "Keren! Materi ini ditandai selesai." : "Sedikit lagi. Baca ulang bagian yang keliru, lalu coba lagi."}</strong>
            <button type="button" className="btn ghost" onClick={restart}>
              Ulangi kuis
            </button>
          </div>
        )}
      </div>
      <div className="row">
        <button type="button" className={finished ? "btn ghost" : "btn"} aria-pressed={finished} onClick={() => setDone(finished ? done.filter((s) => s !== slug) : [...done, slug])}>
          <CheckCircleIcon size={20} weight={finished ? "fill" : "regular"} aria-hidden="true" />
          {finished ? "Selesai (klik untuk batalkan)" : "Tandai materi selesai"}
        </button>
      </div>
    </div>
  );
}
