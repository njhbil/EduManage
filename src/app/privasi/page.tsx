import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Privasi", description: "Cara EduManage memperlakukan data pengunjung." };

export default function Page() {
  return (
    <>
      <PageHead title="Privasi">Penjelasan singkat tentang data yang dipakai website ini.</PageHead>
      <div className="narrow panel prose">
        <h2 style={{ marginTop: 0 }}>Tanpa akun</h2>
        <p>Kamu tidak perlu mendaftar untuk membaca materi atau memakai perangkat administrasi.</p>
        <h2>Disimpan di perangkatmu</h2>
        <p>
          Progres belajar, nilai terbaik ujian, referensi yang disimpan, pilihan tema, dan isian dokumen disimpan di penyimpanan browser. Data itu tidak dikirim ke pengelola.
          Menghapus data browser akan menghapusnya.
        </p>
        <p>Jika memakai komputer bersama, kosongkan isian dokumen setelah selesai.</p>
        <h2>Formulir kontak</h2>
        <p>
          Nama dan email bersifat opsional. Pesan diteruskan ke pengelola lewat layanan pengiriman formulir (Web3Forms) atau lewat aplikasi email milikmu,
          dan hanya dipakai untuk membalas sesuai tujuan pengumpulannya.
        </p>
        <h2>Tautan luar</h2>
        <p>Referensi dan kebijakan mengarah ke situs lain yang memiliki aturan privasinya sendiri.</p>
      </div>
    </>
  );
}
