import Link from "next/link";
import { materi } from "@/content/materi";
import { mainNav, site } from "@/content/site";

const cepat = ["/tentang", "/materi", "/artikel", "/referensi", "/kebijakan"];
const populer = ["manajemen-peserta-didik", "kepemimpinan-pendidikan", "pengelolaan-sdm", "sarana-prasarana", "pengelolaan-keuangan"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <p>{site.description}</p>
        <nav aria-label="Menu cepat">
          <strong>MENU CEPAT</strong>
          <Link href="/">Beranda</Link>
          {mainNav
            .filter((n) => cepat.includes(n.href))
            .map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
        </nav>
        <nav aria-label="Kategori populer" hidden={!materi.length}>
          <strong>KATEGORI POPULER</strong>
          {materi
            .filter((m) => populer.includes(m.slug))
            .map((m) => (
              <Link key={m.slug} href={`/materi/${m.slug}`}>
                {m.title}
              </Link>
            ))}
        </nav>
        <nav aria-label="Tim">
          <strong>{site.team.group.toUpperCase()}</strong>
          {site.team.members.map((name) => (
            <span key={name}>{name}</span>
          ))}
          <Link href="/kontak">Kirim pertanyaan dan saran</Link>
        </nav>
      </div>
      <div className="wrap footer-end">
        <span>© 2026 EduManage</span>
        <Link href="/privasi">Kebijakan Privasi</Link>
      </div>
    </footer>
  );
}
