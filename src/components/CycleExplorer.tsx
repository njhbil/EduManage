"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { siklus } from "@/content/materi";

// Empat busur lingkaran, searah jarum jam dari atas.
const arcs = [
  "M 108.7 20.5 A 80 80 0 0 1 179.5 91.3",
  "M 179.5 108.7 A 80 80 0 0 1 108.7 179.5",
  "M 91.3 179.5 A 80 80 0 0 1 20.5 108.7",
  "M 20.5 91.3 A 80 80 0 0 1 91.3 20.5",
];

export default function CycleExplorer() {
  const [current, setCurrent] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = siklus[current];

  function onKey(e: React.KeyboardEvent) {
    const move = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (current + move + siklus.length) % siklus.length;
    setCurrent(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="cycle">
      <h2 style={{ fontSize: "1.05rem", marginBottom: 12 }}>Siklus fungsi manajemen</h2>
      <div className="segmented" role="tablist" aria-label="Fungsi manajemen" onKeyDown={onKey}>
        {siklus.map((s, i) => (
          <button
            key={s.key}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${s.key}`}
            aria-selected={i === current}
            aria-controls="panel-siklus"
            tabIndex={i === current ? 0 : -1}
            onClick={() => setCurrent(i)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="cycle-body" role="tabpanel" id="panel-siklus" aria-labelledby={`tab-${step.key}`}>
        <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
          {arcs.map((d, i) => (
            <path key={d} d={d} className={i === current ? "on" : undefined} />
          ))}
          <text x="100" y="106" textAnchor="middle">
            {step.label}
          </text>
        </svg>
        <div>
          <h3>{step.name}</h3>
          <p className="muted">{step.text}</p>
        </div>
        <p className="cycle-example">
          <strong>Di sekolah: </strong>
          {step.example}
        </p>
        <Link href={`/materi/${step.slug}`} className="link">
          Baca materi terkait
        </Link>
      </div>
    </div>
  );
}
