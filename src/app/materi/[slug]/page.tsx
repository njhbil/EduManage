import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr";
import Quiz from "@/components/Quiz";
import { kebijakan } from "@/content/kebijakan";
import { materi } from "@/content/materi";
import { referensi } from "@/content/referensi";

export const dynamicParams = false;
export const generateStaticParams = () => materi.map((m) => ({ slug: m.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const m = materi.find((x) => x.slug === slug);
  return m ? { title: m.title, description: m.summary } : {};
}

function reading(id: string) {
  const r = referensi.find((x) => x.id === id);
  if (r) return { href: `/referensi#${r.id}`, label: r.title, by: r.author };
  const k = kebijakan.find((x) => x.id === id);
  if (k) return { href: `/kebijakan#${k.id}`, label: `${k.code}: ${k.title}`, by: k.issuer };
  throw new Error(`Bacaan lanjutan tidak dikenal: ${id}`);
}

const toc = [
  ["tujuan", "Tujuan pembelajaran"],
  ["contoh", "Contoh penerapan"],
  ["evaluasi", "Pertanyaan evaluasi"],
  ["kuis", "Kuis 5 soal"],
  ["bacaan", "Bacaan lanjutan"],
];

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const i = materi.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const m = materi[i];
  const prev = materi[i - 1];
  const next = materi[i + 1];

  return (
    <div className="wrap" style={{ paddingTop: 28 }}>
      <nav className="crumbs" aria-label="Remah roti">
        <Link href="/materi">Materi</Link>
        <span aria-hidden="true">/</span>
        <span>
          Topik {i + 1} dari {materi.length}
        </span>
      </nav>
      <div className="reader">
        <article className="prose">
          <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>{m.title}</h1>
          <p style={{ fontSize: "1.12rem", marginTop: 16 }}>{m.summary}</p>
          <h2 id="tujuan">Tujuan pembelajaran</h2>
          <ol>
            {m.objectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ol>
          {m.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.points && (
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <h2 id="contoh">Contoh penerapan</h2>
          <p className="callout">{m.example}</p>
          <h2 id="evaluasi">Pertanyaan evaluasi</h2>
          <p className="muted small" style={{ marginBlock: "0 12px" }}>
            Jawab dulu dengan kata-katamu, baru buka petunjuknya.
          </p>
          <div className="stack">
            {m.questions.map((q) => (
              <details key={q.q} className="q">
                <summary>
                  {q.q}
                  <CaretDownIcon size={16} aria-hidden="true" />
                </summary>
                <div>
                  <p>
                    <strong>Petunjuk jawaban: </strong>
                    {q.guide}
                  </p>
                </div>
              </details>
            ))}
          </div>
          <h2 id="kuis">Kuis {m.quiz.length} soal</h2>
          <Quiz key={m.slug} slug={m.slug} items={m.quiz} />
          <h2 id="bacaan">Bacaan lanjutan</h2>
          <ul>
            {m.reading.map(reading).map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="link">
                  {r.label}
                </Link>
                <span className="muted small"> · {r.by}</span>
              </li>
            ))}
          </ul>
          <div className="row" style={{ marginTop: 36, justifyContent: "space-between" }}>
            {prev ? (
              <Link href={`/materi/${prev.slug}`} className="btn ghost">
                Sebelumnya: {prev.title}
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link href={`/materi/${next.slug}`} className="btn">
                Berikutnya: {next.title}
              </Link>
            )}
          </div>
        </article>
        <aside className="panel stack" aria-label="Daftar isi">
          <strong>Di halaman ini</strong>
          {toc.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="link">
              {label}
            </a>
          ))}
        </aside>
      </div>
    </div>
  );
}
