import { CheckCircleIcon, CircleIcon, RadioButtonIcon, XCircleIcon } from "@phosphor-icons/react/dist/ssr";

export type Soal = { q: string; options: string[]; answer: number; why: string };

export function susun(item: Soal, urutan: number[]): Soal {
  return { ...item, options: urutan.map((i) => item.options[i]), answer: urutan.indexOf(item.answer) };
}

// Urutan pilihan yang tetap untuk tiap soal, sama di server dan browser.
export function putar(item: Soal): Soal {
  const geser = [...item.q].reduce((n, c) => n + c.charCodeAt(0), 0) % item.options.length;
  return susun(item, item.options.map((_, i) => (i + geser) % item.options.length));
}

export function Pilihan({ item, picked, reveal, onPick }: { item: Soal; picked: number | null; reveal: boolean; onPick: (i: number) => void }) {
  return (
    <div className="stack" style={{ gap: 10 }}>
      {item.options.map((option, i) => {
        const right = reveal && i === item.answer;
        const wrong = reveal && picked === i && i !== item.answer;
        const chosen = !reveal && picked === i;
        const Icon = right ? CheckCircleIcon : wrong ? XCircleIcon : chosen ? RadioButtonIcon : CircleIcon;
        return (
          <button
            key={`${item.q}-${option}`}
            type="button"
            className={`option${right ? " right" : ""}${wrong ? " wrong" : ""}${chosen ? " chosen" : ""}`}
            disabled={reveal}
            aria-pressed={reveal ? undefined : chosen}
            onClick={() => onPick(i)}
          >
            <Icon size={22} weight={right || wrong || chosen ? "fill" : "regular"} aria-hidden="true" style={{ flex: "none" }} />
            <span>
              {option}
              {right && <span className="sr"> (jawaban benar)</span>}
              {wrong && <span className="sr"> (pilihanmu, kurang tepat)</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
