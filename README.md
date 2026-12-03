# EduManage

Website informasi dan sumber belajar manajemen pendidikan. Dibuat dengan Next.js, tanpa database.

Maskotnya Edu, burung hantu kecil bertoga. Berkas gambar ada di `public/`.

## Fitur

- Beranda dengan daftar isi, penjelajah siklus fungsi manajemen, dan soal coba-coba
- 9 materi dengan tujuan pembelajaran, contoh, pertanyaan evaluasi, kuis 5 soal, dan progres belajar
- Ujian akhir: 18 soal acak dari semua materi, dengan nilai per topik dan pembahasan
- Artikel dan berita
- Referensi akademik yang bisa disaring, disimpan, dan disalin sitasinya
- Kebijakan pendidikan dengan tautan ke sumber resmi
- Perangkat administrasi yang bisa diisi, dicetak (PDF), atau diunduh untuk Word
- Glosarium, galeri, pencarian (Ctrl K), kontak dan saran
- Mode terang dan gelap, dirancang untuk ponsel lebih dulu

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk versi produksi: `npm run build` lalu `npm start`.

## Mengubah isi

Semua konten ada di `src/content/`. Foto galeri ditaruh di `public/galeri/` lalu didaftarkan di `src/content/galeri.ts`.

## Pengaturan (opsional)

Salin `.env.example` menjadi `.env.local`.

| Variabel | Fungsi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Alamat website, untuk sitemap dan tautan |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Kunci dari web3forms.com agar pesan kontak masuk ke email |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email pengelola, dipakai bila kunci di atas kosong |

## Deploy

Impor repositori ini di Vercel, isi variabel di atas bila diperlukan, lalu deploy.
