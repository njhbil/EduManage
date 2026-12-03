import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ToolEditor from "@/components/ToolEditor";
import { perangkat } from "@/content/perangkat";

export const dynamicParams = false;
export const generateStaticParams = () => perangkat.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = perangkat.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = perangkat.find((x) => x.slug === slug);
  if (!tool) notFound();

  return (
    <>
      <div className="wrap no-print" style={{ padding: "28px 0 24px" }}>
        <nav className="crumbs" aria-label="Remah roti">
          <Link href="/perangkat">Perangkat Administrasi</Link>
        </nav>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)" }}>{tool.title}</h1>
        <p className="muted" style={{ marginTop: 10 }}>
          {tool.summary}
        </p>
        <div className="notice" style={{ marginTop: 18 }}>
          <strong>Petunjuk pemakaian</strong>
          <ol style={{ marginLeft: 20 }}>
            {tool.howTo.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ol>
          <p className="small" style={{ marginTop: 6 }}>
            Format ini bersifat umum, jadi perlu disesuaikan dengan aturan lembaga.
          </p>
        </div>
      </div>
      <ToolEditor tool={tool} />
    </>
  );
}
