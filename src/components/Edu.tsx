"use client";

import { useState } from "react";
import EduSvg from "./EduSvg";

// Edu: ketuk untuk melompat dan ganti ucapan.
export default function Edu({ kata, size = 96 }: { kata: string[]; size?: number }) {
  const [n, setN] = useState(0);
  return (
    <div className="edu">
      <button type="button" className="edu-btn" onClick={() => setN(n + 1)} aria-label="Sapa Edu si burung hantu">
        <span key={n} className={n ? "edu-hop" : "edu-float"}>
          <EduSvg size={size} />
        </span>
      </button>
      <p className="bubble" aria-live="polite">
        {kata[n % kata.length]}
      </p>
    </div>
  );
}
