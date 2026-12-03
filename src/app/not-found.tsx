import Link from "next/link";

export default function NotFound() {
  return (
    <div className="narrow page-head">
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
