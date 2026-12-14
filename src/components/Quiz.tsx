"use client";

import { useMemo, useState } from "react";
import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { Materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";
import Edu from "./Edu";
import { Pilihan, putar } from "./soal";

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
    if (step === soal.length - 1 && passed && !finished) setDone([...done, slug]);
    setStep(step + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  return (
    <div className="stack">
      <div className="panel stack">
        <div className="steps" role="img" aria-label={`${answers.length} dari ${soal.length} soal terjawab`}>
          {soal.map((s, i) => (
            <i key={s.q} className={answers[i] === undefined ? (i === step ? "now" : "") : answers[i] === s.answer ? "ok" : "no"} />
          ))}
        </div>

        {item ? (
          <div key={step} className="stack slide-in">
            <span className="muted small">
              Soal {step + 1} dari {soal.length}
            </span>
            <p className="question">{item.q}</p>
            <Pilihan item={item} picked={picked} reveal={picked !== null} onPick={(i) => setAnswers([...answers, i])} />
            <div aria-live="polite" className="stack">
              {picked !== null && (
                <>
                  <p className={`notice ${picked === item.answer ? "good" : "bad"}`}>
                    <strong>{picked === item.answer ? "Tepat. " : "Belum tepat. "}</strong>
                    {item.why}
                  </p>
                  <button type="button" className="btn" onClick={next}>
                    {step === soal.length - 1 ? "Lihat hasil" : "Soal berikutnya"}
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="result slide-in" role="status">
            {passed && (
              <div className="confetti" aria-hidden="true">
                {Array.from({ length: 24 }, (_, i) => (
                  <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 0.08}s`, background: ["#2447a8", "#ffd24d", "#e8861c", "#17693a"][i % 4] }} />
                ))}
              </div>
            )}
            <Edu size={110} kata={passed ? ["Yeay, kamu keren!", "Satu bintang buat kamu."] : ["Tidak apa-apa, coba lagi ya.", "Aku temani sampai bisa."]} />
            <p className="score">
              {score}
              <span>/{soal.length}</span>
            </p>
            <strong>{passed ? "Bagus. Materi ini ditandai selesai." : "Sedikit lagi. Baca ulang bagian yang keliru, lalu coba lagi."}</strong>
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
