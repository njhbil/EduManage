import BelumAda from "@/components/BelumAda";
import type { Metadata } from "next";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/dist/ssr";
import PageHead from "@/components/PageHead";
import { checkedAt, kebijakan } from "@/content/kebijakan";
import { formatDate, tampil } from "@/content/site";

export const metadata: Metadata = { title: "Kebijakan Pendidikan", description: "Rangkuman peraturan pendidikan disertai tautan ke sumber resmi." };

export default function Page() {
  return (
    <>
      <PageHead title="Kebijakan Pendidikan">
        Rangkuman peraturan yang berkaitan dengan pengelolaan lembaga pendidikan, disertai rujukan ke sumber resminya.
      </PageHead>
      <div className="narrow stack">
        {tampil.kebijakan ? (
          <p className="notice">Terakhir diperiksa {formatDate(checkedAt)}. Status peraturan bisa berubah, jadi buka naskah resmi sebelum mengutip pasal.</p>
        ) : (
          <BelumAda apa="Rangkuman kebijakan" />
        )}
        {kebijakan.map((k) => (
          <article key={k.id} id={k.id} className="panel stack" style={{ scrollMarginTop: 90, gap: 10 }}>
            <div className="row">
              <span className="tag blue">{k.level}</span>
              <span className="tag">{k.year}</span>
            </div>
            <h2 style={{ fontSize: "1.2rem" }}>
              {k.code}: {k.title}
            </h2>
            <p className="muted small">Diterbitkan oleh {k.issuer}</p>
            <p>{k.summary}</p>
            <p className="small">
              <strong>Kaitannya: </strong>
              {k.relevance} {k.note}
            </p>
            <div>
              <a className="btn ghost sm" href={k.url} target="_blank" rel="noopener noreferrer">
                Buka dokumen resmi <ArrowSquareOutIcon size={16} aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
