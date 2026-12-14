import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import Sumber from "@/components/Sumber";
import { sampulArtikel } from "@/content/foto";
import { artikelTerbaru } from "@/content/artikel";
import { formatDate, site } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => artikelTerbaru.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = artikelTerbaru.find((x) => x.slug === slug);
  return a ? { title: a.title, description: a.excerpt } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = artikelTerbaru.find((x) => x.slug === slug);
  if (!a) notFound();
  const sampul = sampulArtikel[a.slug];
  const words = a.body.map((b) => b.text).join(" ").split(/\s+/).length;
  const others = artikelTerbaru.filter((x) => x.slug !== a.slug);
  const related = [...others.filter((x) => x.topic === a.topic), ...others.filter((x) => x.topic !== a.topic)].slice(0, 3);

  return (
    <article className="narrow" style={{ paddingTop: 28 }}>
      <nav className="crumbs" aria-label="Remah roti">
        <Link href="/artikel">Artikel dan Berita</Link>
        <span aria-hidden="true">/</span>
        <span>{a.topic}</span>
      </nav>
      <h1 style={{ fontSize: "clamp(1.9rem, 4vw, 2.7rem)" }}>{a.title}</h1>
      <p className="muted" style={{ margin: "16px 0 28px" }}>
        {a.kind} oleh {a.author} · Terbit {formatDate(a.date)} · {Math.max(1, Math.round(words / 200))} menit baca
      </p>
      {sampul && (
        <figure className="cover">
          <Image src={sampul.src} alt={sampul.alt} width={1280} height={720} priority sizes="(max-width: 760px) 100vw, 760px" />
          <figcaption>
            <Sumber g={sampul} />
          </figcaption>
        </figure>
      )}
      <div className="prose">
        {a.body.map((b) => (
          <section key={b.text}>
            {b.heading && <h2>{b.heading}</h2>}
            <p style={{ marginTop: 12 }}>{b.text}</p>
          </section>
        ))}
        <p className="callout" style={{ marginTop: 28 }}>
          <strong>Simpulan: </strong>
          {a.conclusion}
        </p>
        <h2>Sumber informasi</h2>
        <ul>
          {a.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} className="link" target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="row" style={{ marginTop: 24 }}>
        <CopyButton text={`${a.title}\n${site.url}/artikel/${a.slug}`} label="Salin tautan" />
      </div>
      <h2 style={{ margin: "44px 0 16px", fontSize: "1.3rem" }}>Baca juga</h2>
      <ul className="group">
        {related.map((r) => (
          <li key={r.slug}>
            <Link href={`/artikel/${r.slug}`} className="item">
              <span className="item-body">
                <strong>{r.title}</strong>
                <span>{r.topic}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
