# EduManage

Website informasi dan sumber belajar manajemen pendidikan. Dibuat dengan Next.js, tanpa database.

## Fitur

- Beranda berisi pencarian utama, fitur, materi pilihan, dan artikel terbaru
- 9 materi dengan tujuan pembelajaran, contoh, pertanyaan evaluasi, kuis 5 soal, dan progres belajar
- Ujian akhir: 18 soal acak dari semua materi, dengan nilai per topik dan pembahasan
- Artikel dan berita
- Referensi akademik yang bisa disaring, disimpan, dan disalin sitasinya
- Kebijakan pendidikan dengan tautan ke sumber resmi
- Perangkat administrasi yang bisa diisi, dicetak (PDF), atau diunduh untuk Word
- Glosarium, galeri, pencarian (Ctrl K), kontak dan saran
- Nyaman dibuka di ponsel

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk versi produksi: `npm run build` lalu `npm start`.

## Mengubah isi

Sebagian isi masih disembunyikan. Tampilkan per bagian lewat `tampil` di `src/content/site.ts` (ubah `false` menjadi `true`).

Semua konten ada di `src/content/`. Foto ditaruh di `public/foto/`, didaftarkan beserta pemotret dan lisensinya di `src/content/foto.ts`, lalu dipakai di `galeri.ts`.

## Pengaturan (opsional)

Salin `.env.example` menjadi `.env.local`.

| Variabel | Fungsi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Alamat website, untuk sitemap dan tautan |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Kunci dari web3forms.com agar pesan kontak masuk ke email |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email pengelola, dipakai bila kunci di atas kosong |

## Deploy

Impor repositori ini di Vercel, isi variabel di atas bila diperlukan, lalu deploy.
