import Link from "next/link";

export default function NotFound() {
  return (
    <div className="narrow page-head">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/maskot.svg" alt="" width={180} height={177} style={{ marginBottom: 16 }} />
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamatnya mungkin salah ketik atau isinya sudah dipindahkan.</p>
      <div className="row" style={{ marginTop: 22 }}>
        <Link href="/" className="btn">
          Kembali ke Beranda
        </Link>
        <Link href="/cari" className="btn ghost">
          Buka pencarian
        </Link>
      </div>
    </div>
  );
}
