import Link from "next/link";
import {
  CaretRightIcon,
  ChalkboardTeacherIcon,
  MegaphoneIcon,
  NewspaperIcon,
  NotePencilIcon,
  StudentIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import CycleExplorer from "@/components/CycleExplorer";
import EduHero from "@/components/EduHero";
import ExamCard from "@/components/ExamCard";
import MateriIcon from "@/components/MateriIcon";
import TryQuestion from "@/components/TryQuestion";
import { artikelTerbaru } from "@/content/artikel";
import { materi } from "@/content/materi";
import { perangkat } from "@/content/perangkat";
import { referensi } from "@/content/referensi";
import { formatDate } from "@/content/site";
import { namaPendek } from "@/content/tema";

const audiences = [
  { Icon: StudentIcon, color: "#0a5ec7", who: "Mahasiswa", gain: "Ringkasan materi, contoh penerapan, dan referensi yang bisa disalin sitasinya untuk tugas kuliah.", href: "/materi", cta: "Buka materi" },
  { Icon: ChalkboardTeacherIcon, color: "#b25a00", who: "Pendidik dan tenaga kependidikan", gain: "Format notulen, agenda, laporan, dan inventaris yang tinggal diisi lalu dicetak.", href: "/perangkat", cta: "Isi format" },
  { Icon: UsersThreeIcon, color: "#1b7a47", who: "Masyarakat umum", gain: "Penjelasan sederhana tentang cara lembaga pendidikan dikelola, lengkap dengan kabar kebijakannya.", href: "/artikel", cta: "Baca tulisan" },
];

export default function Home() {
  const news = artikelTerbaru.slice(0, 3);

  return (
    <>
      <section className="wrap hero">
        <div className="hero-copy">
          <p className="h1-brand">EduManage</p>
          <h1>
            Mengenal dan Mengembangkan{" "}
            <span className="scribble">
              Manajemen Pendidikan
              <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M4 12 C 62 5, 150 3, 296 8 M 30 15 C 110 11, 190 11, 262 13" pathLength="1" />
              </svg>
            </span>
          </h1>
          <p className="lead">Materi, artikel, dan referensi untuk memahami cara mengelola pendidikan. Baca satu topik, lihat contohnya di sekolah, lalu uji pemahamanmu.</p>
          <div className="row hero-actions">
            <Link href={`/materi/${materi[0].slug}`} className="btn lg">
              Mulai materi pertama
            </Link>
            <Link href="#coba" className="link">
              atau coba satu soal dulu
            </Link>
          </div>
        </div>
        <EduHero />
      </section>

      <section className="wrap apps-wrap" aria-labelledby="h-materi">
        <h2 id="h-materi">Pilih topik</h2>
        <ul className="apps">
          {materi.map((m) => (
            <li key={m.slug}>
              <Link href={`/materi/${m.slug}`} aria-label={m.title}>
                <MateriIcon slug={m.slug} size={64} />
                <span>{namaPendek[m.slug]}</span>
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

      <div className="wrap">
        <ExamCard />
      </div>

      <section className="wrap section" aria-labelledby="h-siapa">
        <div className="section-head center">
          <h2 id="h-siapa">Dibuat untuk yang ingin belajar dan bekerja lebih rapi</h2>
        </div>
        <ul className="group benefits">
          {audiences.map(({ Icon, color, who, gain, href, cta }) => (
            <li key={who}>
              <span className="app-icon" style={{ width: 52, height: 52, borderRadius: 14, background: color }} aria-hidden="true">
                <Icon size={28} weight="fill" />
              </span>
              <div>
                <h3>{who}</h3>
                <p>{gain}</p>
                <Link href={href} className="link">
                  {cta}
                </Link>
              </div>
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
