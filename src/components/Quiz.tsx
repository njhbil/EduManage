"use client";

import { useMemo, useState } from "react";
import { CheckCircleIcon, CircleIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";
import type { Materi } from "@/content/materi";
import { NONE, useStored } from "@/lib/storage";
import { putar } from "./soal";

export default function Quiz({ slug, items: asli }: { slug: string; items: Materi["quiz"] }) {
  const items = useMemo(() => asli.map(putar), [asli]);
  const [picked, setPicked] = useState<Record<number, number>>({});
  const answered = Object.keys(picked).length;
  const score = items.filter((it, i) => picked[i] === it.answer).length;
  const [done, setDone] = useStored<string[]>("materi-selesai", NONE);
  const finished = done.includes(slug);

  return (
    <div className="stack">
      {items.map((item, i) => (
        <fieldset key={item.q} className="panel stack" style={{ minWidth: 0 }}>
          <legend className="sr">Soal {i + 1}</legend>
          <p style={{ fontWeight: 700 }}>
            {i + 1}. {item.q}
          </p>
          {item.options.map((option, j) => {
            const shown = picked[i] !== undefined;
            const state = !shown ? "" : j === item.answer ? " right" : picked[i] === j ? " wrong" : "";
            const Icon = state === " right" ? CheckCircleIcon : state === " wrong" ? XCircleIcon : CircleIcon;
            return (
              <button key={option} type="button" className={`option${state}`} disabled={shown} onClick={() => setPicked({ ...picked, [i]: j })}>
                <Icon size={20} weight={state ? "fill" : "regular"} aria-hidden="true" style={{ flex: "none" }} />
                <span>
                  {option}
                  {state === " right" && <span className="sr"> (jawaban benar)</span>}
                  {state === " wrong" && <span className="sr"> (pilihanmu, kurang tepat)</span>}
                </span>
              </button>
            );
          })}
          {picked[i] !== undefined && (
            <p className={`notice ${picked[i] === item.answer ? "good" : "bad"}`} role="status">
              <strong>{picked[i] === item.answer ? "Tepat. " : "Belum tepat. "}</strong>
              {item.why}
            </p>
          )}
        </fieldset>
      ))}
      {answered === items.length && (
        <div className="notice row" style={{ justifyContent: "space-between" }} role="status">
          <strong>
            Skormu {score} dari {items.length}
          </strong>
          <button type="button" className="btn ghost sm" onClick={() => setPicked({})}>
            Ulangi kuis
          </button>
        </div>
      )}
      <div className="row">
        <button type="button" className={finished ? "btn ghost" : "btn"} aria-pressed={finished} onClick={() => setDone(finished ? done.filter((s) => s !== slug) : [...done, slug])}>
          <CheckCircleIcon size={20} weight={finished ? "fill" : "regular"} aria-hidden="true" />
          {finished ? "Selesai (klik untuk batalkan)" : "Tandai materi selesai"}
        </button>
      </div>
    </div>
  );
}
