import Link from "next/link";
import { CaretRightIcon, MagnifyingGlassIcon, NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import CycleExplorer from "@/components/CycleExplorer";
import MateriList from "@/components/MateriList";
import { artikelTerbaru } from "@/content/artikel";
import { materi } from "@/content/materi";
import { perangkat } from "@/content/perangkat";
import { referensi } from "@/content/referensi";
import { formatDate } from "@/content/site";
import { suggestions } from "@/lib/search";

const featured = ["pengertian-manajemen-pendidikan", "perencanaan-pendidikan", "kepemimpinan-pendidikan", "evaluasi-dan-mutu"];

export default function Home() {
  const [lead, ...rest] = artikelTerbaru;

  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>
            EduManage: Mengenal dan Mengembangkan <span className="mark">Manajemen Pendidikan</span>
          </h1>
          <p className="lead">
            Website informasi dan sumber belajar yang memuat materi, artikel, dan referensi, dibuat agar mahasiswa dan masyarakat lebih mudah memahami cara
            mengelola pendidikan.
          </p>
          <form className="hero-search" action="/cari" role="search">
            <MagnifyingGlassIcon size={20} aria-hidden="true" />
            <label htmlFor="q" className="sr">
              Cari materi, artikel, atau referensi
            </label>
            <input id="q" name="q" required placeholder="Cari materi atau artikel" />
            <button className="btn sm" type="submit">
              Cari
            </button>
          </form>
          <div className="suggest">
            {suggestions.map((s) => (
              <Link key={s} className="chip" href={`/cari?q=${encodeURIComponent(s)}`}>
                {s}
              </Link>
            ))}
          </div>
        </div>
        <CycleExplorer />
      </section>

      <section className="wrap section" aria-labelledby="h-materi">
        <div className="section-head">
          <div>
            <h2 id="h-materi">Materi pilihan</h2>
            <p>Ringkasan, penjelasan, contoh penerapan, dan kuis singkat di setiap topik.</p>
          </div>
          <Link href="/materi" className="btn ghost sm">
            Lihat {materi.length} materi
          </Link>
        </div>
        <MateriList slugs={featured} />
      </section>

      <section className="wrap section" aria-labelledby="h-artikel">
        <div className="section-head">
          <h2 id="h-artikel">Artikel dan berita terbaru</h2>
          <Link href="/artikel" className="btn ghost sm">
            Semua tulisan
          </Link>
        </div>
        <div className="cols" style={{ alignItems: "stretch" }}>
          <Link href={`/artikel/${lead.slug}`} className="feature">
            <span className="small">
              {lead.kind} · {formatDate(lead.date)}
            </span>
            <div>
              <h3>{lead.title}</h3>
              <p>{lead.excerpt}</p>
            </div>
          </Link>
          <ul className="group">
            {rest.slice(0, 4).map((a) => (
              <li key={a.slug}>
                <Link href={`/artikel/${a.slug}`} className="item">
                  <span className="item-body">
                    <strong>{a.title}</strong>
                    <span>
                      {a.kind} · {formatDate(a.date)}
                    </span>
                  </span>
                  <CaretRightIcon className="chev" size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band section" aria-labelledby="h-ref">
        <div className="wrap split">
          <div>
            <h2 id="h-ref">Referensi akademik yang bisa ditelusuri</h2>
            <p className="muted" style={{ marginBlock: "12px 20px" }}>
              Buku, jurnal, dan portal publikasi dengan tautan ke sumber aslinya. Sitasinya bisa disalin.
            </p>
            <div className="row">
              <Link href="/referensi" className="btn">
                Buka daftar referensi
              </Link>
              <Link href="/kebijakan" className="btn ghost">
                Baca kebijakan
              </Link>
            </div>
          </div>
          <ul className="group">
            {referensi
              .filter((r) => ["garuda", "jamp", "imp"].includes(r.id))
              .map((r) => (
                <li key={r.id}>
                  <Link href={`/referensi#${r.id}`} className="item">
                    <span className="item-body">
                      <strong>{r.title}</strong>
                      <span>{r.author}</span>
                    </span>
                    <CaretRightIcon className="chev" size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="h-alat">
        <div className="section-head">
          <div>
            <h2 id="h-alat">Perangkat administrasi siap isi</h2>
            <p>Isi langsung di browser, lalu cetak, simpan sebagai PDF, atau unduh untuk Word.</p>
          </div>
        </div>
        <ul className="tools">
          {perangkat.map((p) => (
            <li key={p.slug}>
              <Link href={`/perangkat/${p.slug}`} className="sheet-card">
                <span className="tile">
                  <NotePencilIcon size={22} weight="duotone" aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p className="muted small">{p.summary}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/glosarium" className="sheet-card" style={{ background: "var(--mark-soft)" }}>
              <h3>Ketemu istilah asing?</h3>
              <p className="small">Buka glosarium untuk penjelasan singkat istilah manajemen pendidikan.</p>
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
