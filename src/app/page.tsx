import Link from "next/link";
import {
  CaretRightIcon,
  ChalkboardTeacherIcon,
  MagnifyingGlassIcon,
  MegaphoneIcon,
  NewspaperIcon,
  NotePencilIcon,
  StudentIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import CycleExplorer from "@/components/CycleExplorer";
import HeroPhone from "@/components/HeroPhone";
import MateriIcon from "@/components/MateriIcon";
import TryQuestion from "@/components/TryQuestion";
import { artikelTerbaru } from "@/content/artikel";
import { kebijakan } from "@/content/kebijakan";
import { materi } from "@/content/materi";
import { perangkat } from "@/content/perangkat";
import { referensi } from "@/content/referensi";
import { formatDate } from "@/content/site";
import { suggestions } from "@/lib/search";

const facts = [
  { n: materi.length, label: "materi runtut", href: "/materi" },
  { n: materi.reduce((s, m) => s + m.quiz.length, 0), label: "soal latihan", href: "/materi" },
  { n: perangkat.length, label: "format administrasi", href: "/perangkat" },
  { n: kebijakan.length, label: "peraturan dengan sumber resmi", href: "/kebijakan" },
];

const audiences = [
  { Icon: StudentIcon, who: "Mahasiswa", gain: "Ringkasan materi, contoh penerapan, dan referensi yang bisa disalin sitasinya untuk tugas kuliah.", href: "/materi", cta: "Buka materi" },
  { Icon: ChalkboardTeacherIcon, who: "Pendidik dan tenaga kependidikan", gain: "Format notulen, agenda, laporan, dan inventaris yang tinggal diisi lalu dicetak.", href: "/perangkat", cta: "Isi format" },
  { Icon: UsersThreeIcon, who: "Masyarakat umum", gain: "Penjelasan sederhana tentang cara lembaga pendidikan dikelola, lengkap dengan kabar kebijakannya.", href: "/artikel", cta: "Baca tulisan" },
];

export default function Home() {
  const news = artikelTerbaru.slice(0, 3);

  return (
    <>
      <div className="hero-wash">
        <section className="wrap hero">
          <div>
            <h1>
              <span className="h1-brand">EduManage:</span> Mengenal dan Mengembangkan <span className="mark">Manajemen Pendidikan</span>
            </h1>
            <p className="lead">
              EduManage merangkum materi, artikel, dan referensi dalam satu tempat yang enak dipakai, supaya cara mengelola pendidikan lebih mudah dipahami.
            </p>
            <div className="row" style={{ marginTop: 26 }}>
              <Link href={`/materi/${materi[0].slug}`} className="btn lg">
                Mulai materi pertama
              </Link>
              <Link href="#coba" className="btn ghost lg">
                Coba satu soal
              </Link>
            </div>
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
          <HeroPhone />
        </section>
        <ul className="wrap facts">
          {facts.map((f) => (
            <li key={f.label}>
              <Link href={f.href}>
                <strong>{f.n}</strong>
                <span>{f.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <section className="wrap section" aria-labelledby="h-materi">
        <div className="section-head center">
          <h2 id="h-materi">Mau mulai dari topik apa?</h2>
          <p>Setiap topik berisi ringkasan, penjelasan, contoh di sekolah, dan kuis singkat.</p>
        </div>
        <ul className="topics">
          {materi.map((m) => (
            <li key={m.slug}>
              <Link href={`/materi/${m.slug}`}>
                <MateriIcon slug={m.slug} size={58} />
                <span>
                  <strong>{m.title}</strong>
                  <small>{m.objectives[0]}</small>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="band section" aria-labelledby="h-siklus">
        <div className="wrap split">
          <div>
            <h2 id="h-siklus">Pahami inti manajemen lewat satu siklus</h2>
            <p className="muted lead-text">
              Rencana, organisasi, pelaksanaan, dan pengawasan saling menyambung. Pilih satu bagian untuk melihat contohnya di sekolah.
            </p>
            <Link href={`/materi/${materi[0].slug}`} className="btn">
              Pelajari konsep dasarnya
            </Link>
          </div>
          <CycleExplorer />
        </div>
      </section>

      <section className="wrap section split" id="coba" aria-labelledby="h-coba">
        <div className="try-intro">
          <h2 id="h-coba">Sudah seberapa paham? Coba jawab.</h2>
          <p className="muted lead-text">Jawabanmu langsung diberi penjelasan. Tidak ada nilai yang dikirim ke mana pun.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/maskot.svg" alt="" width={570} height={560} loading="lazy" className="try-mascot" />
        </div>
        <TryQuestion />
      </section>

      <section className="wrap section" aria-labelledby="h-siapa">
        <div className="section-head center">
          <h2 id="h-siapa">Dibuat untuk yang ingin belajar dan bekerja lebih rapi</h2>
        </div>
        <ul className="audience">
          {audiences.map(({ Icon, who, gain, href, cta }) => (
            <li key={who}>
              <Icon size={40} weight="duotone" aria-hidden="true" />
              <h3>{who}</h3>
              <p>{gain}</p>
              <Link href={href} className="link">
                {cta}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap section" aria-labelledby="h-artikel">
        <div className="section-head">
          <h2 id="h-artikel">Artikel dan berita terbaru</h2>
          <Link href="/artikel" className="btn ghost sm">
            Semua tulisan
          </Link>
        </div>
        <ul className="covers">
          {news.map((a, i) => {
            const Icon = a.kind === "Berita" ? MegaphoneIcon : NewspaperIcon;
            return (
              <li key={a.slug}>
                <Link href={`/artikel/${a.slug}`}>
                  <span className={`cover c${i + 1}`} aria-hidden="true">
                    <Icon size={64} weight="duotone" />
                  </span>
                  <span className="cover-body">
                    <small>
                      {a.topic} · {formatDate(a.date)}
                    </small>
                    <h3>{a.title}</h3>
                    <p>{a.excerpt}</p>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="band section" aria-labelledby="h-ref">
        <div className="wrap split">
          <div>
            <h2 id="h-ref">Referensi akademik yang bisa ditelusuri</h2>
            <p className="muted lead-text">Buku, jurnal, dan portal publikasi dengan tautan ke sumber aslinya. Sitasinya bisa disalin.</p>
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
              .filter((r) => ["usman-manajemen", "jamp", "imp", "garuda"].includes(r.id))
              .map((r) => (
                <li key={r.id}>
                  <Link href={`/referensi#${r.id}`} className="item">
                    <span className="tag blue">{r.type}</span>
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
                <span className="mini-paper" aria-hidden="true">
                  <NotePencilIcon size={24} weight="duotone" />
                  <i />
                  <i />
                  <i />
                </span>
                <h3>{p.title}</h3>
                <p className="muted small">{p.summary}</p>
              </Link>
            </li>
          ))}
          <li>
            <Link href="/glosarium" className="sheet-card glossary-card">
              <h3>Ketemu istilah asing?</h3>
              <p className="small">Buka glosarium untuk penjelasan singkat istilah manajemen pendidikan.</p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/maskot-kepala.svg" alt="" width={130} height={124} loading="lazy" />
            </Link>
          </li>
        </ul>
      </section>

      <section className="wrap">
        <div className="closing">
          <div>
            <h2>Siap belajar bareng Edu?</h2>
            <p>Mulai dari satu materi hari ini. Tanpa daftar akun, progresmu tersimpan di perangkat.</p>
            <div className="row" style={{ marginTop: 22 }}>
              <Link href={`/materi/${materi[0].slug}`} className="btn lg sun">
                Mulai belajar sekarang
              </Link>
              <Link href="/kontak" className="btn lg outline">
                Kirim saran
              </Link>
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/maskot.svg" alt="" width={570} height={560} loading="lazy" />
        </div>
      </section>
    </>
  );
}
