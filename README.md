# EduManage

Website informasi dan sumber belajar manajemen pendidikan. Dibuat dengan Next.js, tanpa database: semua isi disimpan sebagai file TypeScript di `src/content/`, dan progres belajar disimpan di browser (localStorage).

## Fitur

- Beranda berisi pencarian utama, fitur, materi pilihan, dan artikel terbaru
- 9 materi dengan tujuan pembelajaran, contoh, pertanyaan evaluasi, kuis 5 soal, dan progres belajar
- Ujian akhir: 18 soal acak (2 dari tiap materi), dengan nilai per topik dan pembahasan
- Artikel dan berita
- Referensi akademik yang bisa disaring, disimpan, dan disalin sitasinya
- Kebijakan pendidikan dengan tautan ke sumber resmi
- Perangkat administrasi yang bisa diisi, dicetak (PDF), atau diunduh untuk Word
- Glosarium, galeri, pencarian (Ctrl K), kontak dan saran
- Nyaman dibuka di ponsel

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router) dan React 19
- TypeScript
- [Phosphor Icons](https://phosphoricons.com/) (`@phosphor-icons/react`)
- [Web3Forms](https://web3forms.com/) untuk form kontak (opsional)

## Struktur folder

```
public/foto/      foto untuk galeri
src/app/          halaman (materi, artikel, referensi, kebijakan, perangkat, galeri, glosarium, ujian, cari, kontak, dll.)
src/components/   komponen UI (Header, Quiz, Exam, ToolEditor, SearchPage, dll.)
src/content/      semua isi website (materi, artikel, referensi, glosarium, foto, pengaturan situs)
src/lib/          pencarian dan penyimpanan progres di browser
```

## Menjalankan

Butuh Node.js dan npm.

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Server pengembangan |
| `npm run build` | Build versi produksi |
| `npm start` | Menjalankan hasil build |
| `npm run typecheck` | Cek tipe TypeScript |

## Mengubah isi

Semua konten ada di `src/content/`. Foto ditaruh di `public/foto/`, didaftarkan beserta pemotret dan lisensinya di `src/content/foto.ts`, lalu dipakai di `galeri.ts`.

Tiap bagian (materi, artikel, referensi, kebijakan, perangkat, glosarium, tentang) bisa disembunyikan tanpa menghapus isinya lewat `tampil` di `src/content/site.ts`: ubah `true` menjadi `false`. Saat ini semua bagian ditampilkan.

## Pengaturan (opsional)

Salin `.env.example` menjadi `.env.local`.

| Variabel | Fungsi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Alamat website, untuk sitemap dan tautan |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Kunci dari web3forms.com agar pesan kontak masuk ke email |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email pengelola, dipakai bila kunci di atas kosong |

## Deploy

Impor repositori ini di Vercel, isi variabel di atas bila diperlukan, lalu deploy. Bila `NEXT_PUBLIC_SITE_URL` kosong, alamat produksi Vercel dipakai otomatis.

## Tim

Kelompok 10, kelas 2025 A, S1 Manajemen Pendidikan, mata kuliah Sistem Informasi Manajemen (dosen: Dr. Aditya Chandra Setiawan, S.Pd., M.Pd):

- Nabila Salsabila
- Nur Kamilah Salsabila
- Aufaarelia Erdhinatasya Putri
