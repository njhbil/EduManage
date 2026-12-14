import Image from "next/image";
import Link from "next/link";
import {
  BooksIcon, BookOpenTextIcon, CaretRightIcon, EnvelopeSimpleIcon, ImagesIcon, ListChecksIcon,
  MagnifyingGlassIcon, NewspaperIcon, NotePencilIcon, ScalesIcon,
} from "@phosphor-icons/react/dist/ssr";
import BelumAda from "@/components/BelumAda";
import CobaSoal from "@/components/CobaSoal";
import Lanjut from "@/components/Lanjut";
import Sumber from "@/components/Sumber";
import { artikelTerbaru } from "@/content/artikel";
import { gambar, sampulArtikel } from "@/content/foto";
import { foto } from "@/content/galeri";
import { materi } from "@/content/materi";
import { formatDate, site, tampil } from "@/content/site";
import { suggestions } from "@/lib/search";

const fitur = [
  { href: "/materi", Icon: BookOpenTextIcon, warna: "#2447a8", judul: "Materi" },
  { href: "/artikel", Icon: NewspaperIcon, warna: "#c2410c", judul: "Artikel" },
  { href: "/referensi", Icon: BooksIcon, warna: "#0f766e", judul: "Referensi" },
  { href: "/kebijakan", Icon: ScalesIcon, warna: "#6d28d9", judul: "Kebijakan" },
  { href: "/perangkat", Icon: NotePencilIcon, warna: "#15803d", judul: "Administrasi" },
  { href: "/galeri", Icon: ImagesIcon, warna: "#be185d", judul: "Galeri" },
  { href: "/ujian", Icon: ListChecksIcon, warna: "#a16207", judul: "Kuis" },
  { href: "/glosarium", Icon: MagnifyingGlassIcon, warna: "#0369a1", judul: "Glosarium" },
  { href: "/kontak", Icon: EnvelopeSimpleIcon, warna: "#4b5563", judul: "Kontak" },
];

const pilihan = ["pengertian-manajemen-pendidikan", "perencanaan-pendidikan", "manajemen-peserta-didik"];

function Judul({ id, href, children }: { id: string; href: string; children: React.ReactNode }) {
  return (
    <div className="head">
      <h2 id={id}>{children}</h2>
      <Link href={href} className="more">
        Lihat semua
      </Link>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-text">
          <h1>{site.title}</h1>
          <p>{site.description.replace("Website", "EduManage adalah website")}</p>
          <form className="search" action="/cari" role="search">
            <MagnifyingGlassIcon size={20} aria-hidden="true" />
            <label htmlFor="q" className="sr">
              Cari materi, artikel, atau referensi
            </label>
            <input id="q" name="q" required placeholder="Cari materi, artikel, referensi" />
            <button className="btn sm" type="submit">
              Cari
            </button>
          </form>
          <div className="chips" hidden={!tampil.materi}>
            {suggestions.map((s) => (
              <Link key={s} href={`/cari?q=${encodeURIComponent(s)}`} className="chip">
                {s}
              </Link>
            ))}
          </div>
        </div>
        <figure className="hero-photo">
          <Image src={gambar.kelas.src} alt={gambar.kelas.alt} width={1280} height={853} priority sizes="(max-width: 900px) 100vw, 540px" />
          <figcaption>
            <Sumber g={gambar.kelas} />
          </figcaption>
        </figure>
      </section>

      <nav className="wrap section" aria-label="Fitur EduManage">
        <ul className="apps">
          {fitur.map(({ href, Icon, warna, judul }) => (
            <li key={href}>
              <Link href={href} className="app">
                <span className="app-icon" style={{ background: warna }}>
                  <Icon size={30} weight="fill" aria-hidden="true" />
                </span>
                {judul}
              </Link>
            </li>
          ))}
        </ul>
        <Lanjut />
      </nav>

      <section className="wrap section split" aria-labelledby="h-pilihan">
        <div>
          <Judul id="h-pilihan" href="/materi">
            Materi pilihan
          </Judul>
          {tampil.materi ? (
            <ul className="group">
              {materi
                .filter((m) => pilihan.includes(m.slug))
                .map((m) => (
                  <li key={m.slug}>
                    <Link href={`/materi/${m.slug}`} className="item">
                      <span className="item-body">
                        <strong>{m.title}</strong>
                        <span>{m.objectives[0]}</span>
                      </span>
                      <CaretRightIcon className="chev" size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          ) : (
            <BelumAda apa="Materi pilihan" />
          )}
        </div>
        <div>
          <div className="head">
            <h2>Coba satu soal</h2>
          </div>
          {tampil.materi ? <CobaSoal /> : <BelumAda apa="Latihan soal" />}
        </div>
      </section>

      <section className="wrap section" aria-labelledby="h-artikel">
        <Judul id="h-artikel" href="/artikel">
          Artikel terbaru
        </Judul>
        {tampil.artikel ? (
          <ul className="cards">
            {artikelTerbaru.slice(0, 3).map((a) => (
              <li key={a.slug}>
                <Link href={`/artikel/${a.slug}`} className="card">
                  {sampulArtikel[a.slug] && <Image src={sampulArtikel[a.slug].src} alt="" width={640} height={420} sizes="(max-width: 640px) 100vw, 360px" />}
                  <span className="card-body">
                    <span className="muted small">{formatDate(a.date)}</span>
                    <strong>{a.title}</strong>
                    <span className="muted">{a.excerpt}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <BelumAda apa="Artikel" />
        )}
      </section>

      <section className="wrap section" aria-labelledby="h-galeri">
        <Judul id="h-galeri" href="/galeri">
          Kegiatan pendidikan
        </Judul>
        <ul className="strip">
          {foto.map((f) => (
            <li key={f.src}>
              <Link href="/galeri">
                <Image src={f.src} alt={f.alt} width={480} height={320} sizes="280px" />
                <span>{f.category}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="muted small">Foto ilustrasi dari Wikimedia Commons. Nama pemotret dan lisensi ada di halaman Galeri.</p>
      </section>
    </>
  );
}
