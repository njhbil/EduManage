import { gambar, type Gambar } from "./foto";

export const kategori = ["Seminar", "Lokakarya", "Pelatihan", "Diskusi akademik", "Pengembangan kompetensi"] as const;
export type Kategori = (typeof kategori)[number];

export type Foto = Gambar & { caption: string; category: Kategori; date?: string };

// Dokumentasi kegiatan sendiri: taruh berkas di public/foto/ dan pakai hanya dengan izin orang yang tampil.
export const foto: Foto[] = [
  { ...gambar.seminar, category: "Seminar", date: "2019-04-23", caption: "Seminar nasional Program Studi Pendidikan Sejarah se-Indonesia di Padang" },
  { ...gambar.lokakarya, category: "Lokakarya", date: "2023-01-28", caption: "Lokakarya Sumber Pembelajaran Terbuka di Samarinda" },
  { ...gambar.tik, category: "Pelatihan", caption: "Pelatihan guru SMK di bidang teknologi informasi dan komunikasi" },
  { ...gambar.wiki, category: "Pelatihan", date: "2020-03-17", caption: "Pelatihan menulis Wikipedia bagi guru PGRI di Jakarta" },
  { ...gambar.diskusi, category: "Diskusi akademik", date: "2022-06-08", caption: "Diskusi Democracy Talks di Kedutaan Besar Swedia, Jakarta" },
  { ...gambar.maluku, category: "Pengembangan kompetensi", date: "2023-05-03", caption: "Pelatihan kurikulum baru bagi guru di Kepulauan Tanimbar, Maluku" },
];
