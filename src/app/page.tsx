import BelumAda from "@/components/BelumAda";
import Link from "next/link";
import { BooksIcon, BookOpenTextIcon, EnvelopeSimpleIcon, ImagesIcon, ListChecksIcon, MagnifyingGlassIcon, NewspaperIcon, NotePencilIcon, ScalesIcon } from "@phosphor-icons/react/dist/ssr";
import { artikelTerbaru } from "@/content/artikel";
import { materi } from "@/content/materi";
import { formatDate, site, tampil } from "@/content/site";
import { suggestions } from "@/lib/search";

const fitur = [
  { href: "/materi", Icon: BookOpenTextIcon, judul: "Materi Manajemen", isi: "Ringkasan materi dan konsep dasar manajemen pendidikan yang disusun runtut." },
  { href: "/artikel", Icon: NewspaperIcon, judul: "Artikel dan Berita", isi: "Tulisan dan kabar pendidikan untuk memahami perkembangan isu terkini." },
  { href: "/referensi", Icon: BooksIcon, judul: "Referensi Akademik", isi: "Buku, jurnal, dan portal publikasi untuk mendukung tugas kuliah." },
  { href: "/kebijakan", Icon: ScalesIcon, judul: "Kebijakan Pendidikan", isi: "Daftar peraturan penting dengan tautan ke sumber resminya." },
  { href: "/perangkat", Icon: NotePencilIcon, judul: "Perangkat Administrasi", isi: "Format dokumen administrasi sekolah yang bisa diisi dan dicetak." },
  { href: "/galeri", Icon: ImagesIcon, judul: "Galeri Kegiatan", isi: "Dokumentasi seminar, lokakarya, dan diskusi akademik." },
  { href: "/cari", Icon: MagnifyingGlassIcon, judul: "Pencarian", isi: "Temukan materi, artikel, dan referensi dengan kata kunci." },
  { href: "/ujian", Icon: ListChecksIcon, judul: "Latihan Kuis", isi: "Kuis tiap materi dan ujian dari seluruh materi." },
  { href: "/kontak", Icon: EnvelopeSimpleIcon, judul: "Kontak dan Saran", isi: "Sampaikan pertanyaan, saran, dan masukan untuk EduManage." },
];

const pilihan = ["pengertian-manajemen-pendidikan", "perencanaan-pendidikan", "manajemen-peserta-didik"];

export default function Home() {
  return (
    <>
      <div className="wrap">
        <section className="hero">
          <h1>EduManage: Manajemen Pendidikan</h1>
          <p>{site.description.replace("Website", "EduManage adalah website")}</p>
          <div className="row">
            <Link href="/materi" className="btn">
              Mulai Belajar
            </Link>
            <Link href="/artikel" className="btn ghost">
              Baca Artikel
            </Link>
          </div>
        </section>
      </div>

      <section className="tint section center" aria-labelledby="h-cari">
        <div className="wrap">
          <h2 id="h-cari">Pencarian Utama</h2>
          <p>Cari materi, artikel, atau referensi akademik di EduManage.</p>
          <form className="home-search" action="/cari" role="search">
            <label htmlFor="q" className="sr">
              Kata kunci
            </label>
            <input id="q" name="q" required placeholder="manajemen peserta didik..." />
            <button className="btn" type="submit">
              Cari Sekarang
            </button>
          </form>
          <p className="suggest" hidden={!tampil.materi}>
            {suggestions.map((s) => (
              <Link key={s} href={`/cari?q=${encodeURIComponent(s)}`} className="gold">
                {s}
              </Link>
            ))}
          </p>
        </div>
      </section>

      <section className="wrap section" aria-labelledby="h-fitur">
        <h2 id="h-fitur" className="title">
          Jelajahi Fitur EduManage
        </h2>
        <ul className="grid3">
          {fitur.map(({ href, Icon, judul, isi }) => (
            <li key={href}>
              <Link href={href} className="box">
                <Icon size={34} aria-hidden="true" />
                <h3>{judul}</h3>
                <p>{isi}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="h-pilihan">
        <h2 id="h-pilihan" className="title">
          Materi Pilihan
        </h2>
        {tampil.materi ? (
          <ul className="grid3">
            {materi
              .filter((m) => pilihan.includes(m.slug))
              .map((m) => (
                <li key={m.slug} className="box">
                  <h3>{m.title}</h3>
                  <p>{m.summary}</p>
                  <Link href={`/materi/${m.slug}`} className="btn sm">
                    Pelajari
                  </Link>
                </li>
              ))}
          </ul>
        ) : (
          <BelumAda apa="Materi pilihan" />
        )}
      </section>

      <section className="wrap section" aria-labelledby="h-artikel">
        <h2 id="h-artikel">Artikel Terbaru</h2>
        {tampil.artikel ? (
          <ul className="grid3">
            {artikelTerbaru.slice(0, 3).map((a) => (
              <li key={a.slug} className="box">
                <small>{formatDate(a.date)}</small>
                <h3>{a.title}</h3>
                <p>{a.excerpt}</p>
                <Link href={`/artikel/${a.slug}`} className="gold">
                  Baca Selengkapnya
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <BelumAda apa="Artikel" />
        )}
      </section>
    </>
  );
}
