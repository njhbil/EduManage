"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="narrow page-head" role="alert">
      <h1>Halaman gagal dimuat</h1>
      <p>Terjadi kesalahan saat menampilkan isi. Coba muat ulang bagian ini.</p>
      <button type="button" className="btn" style={{ marginTop: 22 }} onClick={reset}>
        Muat ulang
      </button>
    </div>
  );
}
