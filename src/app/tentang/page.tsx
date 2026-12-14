import BelumAda from "@/components/BelumAda";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowsClockwiseIcon, CheckCircleIcon, LinkIcon, ListNumbersIcon, MegaphoneIcon } from "@phosphor-icons/react/dist/ssr";
import Edu from "@/components/Edu";
import PageHead from "@/components/PageHead";
import { tampil, site } from "@/content/site";

export const metadata: Metadata = { title: "Tentang Kami", description: "Siapa di balik EduManage, tujuan, visi, dan misinya." };

const goals = [
  "Memberikan informasi tentang konsep dan praktik manajemen pendidikan.",
  "Memudahkan mahasiswa menemukan materi belajar dan referensi akademik.",
  "Menyampaikan perkembangan, kebijakan, dan isu terkini di bidang pendidikan.",
  "Mengajak pengguna memanfaatkan teknologi informasi untuk belajar.",
  "Menjadi wadah berbagi pengetahuan bagi mahasiswa, pendidik, tenaga kependidikan, dan masyarakat umum.",
];

const missions = [
  { Icon: MegaphoneIcon, warna: "#c2410c", teks: "Menghadirkan informasi yang relevan." },
  { Icon: ListNumbersIcon, warna: "#2447a8", teks: "Menyusun materi secara runtut." },
  { Icon: LinkIcon, warna: "#0f766e", teks: "Menyertakan sumber yang bisa ditelusuri." },
  { Icon: ArrowsClockwiseIcon, warna: "#6d28d9", teks: "Memperbarui isi website secara rutin." },
];

export default function Page() {
  const t = site.team;
  if (!tampil.tentang) {
    return (
      <>
        <PageHead title="Tentang Kami" />
        <div className="narrow">
          <BelumAda apa="Profil EduManage" />
        </div>
      </>
    );
  }
  return (
    <div className="about">
      <header className="about-head">
        <h1>Tentang Kami</h1>
        <p>EduManage (Education dan Management) adalah website edukatif yang menyediakan informasi dan sumber belajar di bidang manajemen pendidikan.</p>
        <Edu size={96} kata={["Kami Kelompok 10. Salam kenal!", "Aku Edu, teman belajarmu di sini.", "Ada saran? Tulis lewat halaman Kontak."]} />
      </header>

      <p className="visi">Visi kami: menjadi media belajar digital yang mudah dijangkau dan bermanfaat bagi perkembangan pengetahuan manajemen pendidikan.</p>

      <section>
        <h2>Misi</h2>
        <ul className="misi">
          {missions.map(({ Icon, warna, teks }) => (
            <li key={teks}>
              <span className="app-icon" style={{ background: warna }}>
                <Icon size={28} weight="fill" aria-hidden="true" />
              </span>
              {teks}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Tujuan</h2>
        <ul className="group">
          {goals.map((g) => (
            <li key={g} className="item">
              <CheckCircleIcon size={24} weight="fill" className="cek" aria-hidden="true" />
              <span className="item-body">{g}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Tim penyusun</h2>
        <ul className="tim">
          {t.members.map((name, i) => (
            <li key={name}>
              <span className="avatar" style={{ background: ["#2447a8", "#c2410c", "#0f766e"][i % 3] }} aria-hidden="true">
                {name.split(" ").slice(0, 2).map((w) => w[0]).join("")}
              </span>
              <strong>{name}</strong>
              <span className="muted small">
                {t.group}, kelas {t.className}
              </span>
            </li>
          ))}
        </ul>
        <p className="muted small">
          {t.program}. Mata kuliah {t.course}, dosen pengampu {t.lecturer}.
        </p>
        <Link href="/kontak" className="btn">
          Kirim pertanyaan atau saran
        </Link>
      </section>
    </div>
  );
}
