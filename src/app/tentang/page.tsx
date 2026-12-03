import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Tentang Kami", description: "Siapa di balik EduManage, tujuan, visi, dan misinya." };

const goals = [
  "Memberikan informasi tentang konsep dan praktik manajemen pendidikan.",
  "Memudahkan mahasiswa menemukan materi belajar dan referensi akademik.",
  "Menyampaikan perkembangan, kebijakan, dan isu terkini di bidang pendidikan.",
  "Mengajak pengguna memanfaatkan teknologi informasi untuk belajar.",
  "Menjadi wadah berbagi pengetahuan bagi mahasiswa, pendidik, tenaga kependidikan, dan masyarakat umum.",
];

const missions = ["Menghadirkan informasi yang relevan.", "Menyusun materi secara runtut.", "Menyertakan sumber yang bisa ditelusuri.", "Memperbarui isi website secara rutin."];

export default function Page() {
  const t = site.team;
  return (
    <>
      <PageHead title="Tentang Kami">
        EduManage (Education dan Management) adalah website edukatif yang menyediakan informasi dan sumber belajar di bidang manajemen pendidikan.
      </PageHead>
      <div className="narrow stack" style={{ gap: 36 }}>
        <p>Website ini dibuat agar pengguna bisa mengakses materi, memahami konsep pengelolaan pendidikan, dan menemukan referensi akademik yang sesuai.</p>
        <p className="callout" style={{ marginTop: 0, fontSize: "1.2rem", fontWeight: 650 }}>
          Visi: menjadi media belajar digital yang mudah dijangkau dan bermanfaat bagi perkembangan pengetahuan manajemen pendidikan.
        </p>
        <div className="prose">
          <h2 style={{ marginTop: 0 }}>Misi</h2>
          <ol>
            {missions.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ol>
          <h2>Tujuan</h2>
          <ul>
            {goals.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        </div>
        <section className="panel meet">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/maskot.svg" alt="Maskot Edu" width={200} height={196} />
          <div>
            <h2 style={{ fontSize: "1.4rem" }}>Kenalan dengan Edu</h2>
            <p className="muted" style={{ marginTop: 8 }}>
              Burung hantu kecil bertoga yang selalu membawa daftar periksa. Toganya mewakili semangat belajar, daftar periksanya mewakili kebiasaan mengelola dengan rapi.
            </p>
          </div>
        </section>
        <section className="stack">
          <h2 style={{ fontSize: "1.4rem" }}>Tim penyusun</h2>
          <ul className="group">
            {t.members.map((name) => (
              <li key={name} className="item">
                <span className="tile" aria-hidden="true" style={{ fontWeight: 800 }}>
                  {name
                    .split(" ")
                    .slice(0, 2)
                    .map((w) => w[0])
                    .join("")}
                </span>
                <span className="item-body">
                  <strong>{name}</strong>
                  <span>
                    {t.group}, kelas {t.className}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="muted">
            {t.program}. Mata kuliah {t.course}, dosen pengampu {t.lecturer}.
          </p>
          <div>
            <Link href="/kontak" className="btn">
              Kirim pertanyaan atau saran
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
