// Foto berlisensi bebas dari Wikimedia Commons. Nama pemotret dan lisensi wajib tetap ditampilkan.
export type Gambar = {
  src: string;
  alt: string;
  credit: string;
  license: string;
  licenseUrl?: string;
  url: string; // halaman sumber
};

const commons = "https://commons.wikimedia.org/wiki/File:";
const bysa = { license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" };

export const gambar = {
  kelas: {
    src: "/foto/kelas-smp.jpg",
    alt: "Murid SMP berkerumun di meja praktik bersama guru di ruang kelas",
    credit: "USAID Indonesia",
    license: "Domain publik",
    url: commons + "Murid-murid_SMP_program_USAID_PRIORITAS_belajar_tentang_gelombang_dan_getaran_(16630734923).jpg",
  },
  seminar: { src: "/foto/seminar-padang.jpg", alt: "Peserta seminar duduk di meja bundar", credit: "Abdul Harits Ritonga", ...bysa, url: commons + "Mestika_Zed_P3SI_23_April_2019_-_01.jpg" },
  lokakarya: { src: "/foto/lokakarya-samarinda.jpg", alt: "Peserta lokakarya berfoto bersama di ruang pelatihan", credit: "Fitri Penyalai", ...bysa, url: commons + "Lokakarya_SPT_di_Samarinda_5.jpg" },
  tik: { src: "/foto/pelatihan-tik.jpg", alt: "Guru berlatih di depan laptop", credit: "Singgih Afifa Putra", ...bysa, url: commons + "Pelatihan_Guru_SMK.jpg" },
  wiki: { src: "/foto/pelatihan-wiki.jpg", alt: "Guru mengikuti pelatihan di ruang komputer", credit: "Annayu", ...bysa, url: commons + "WikiPelatih_PGRIJakarta_2020.jpg" },
  diskusi: { src: "/foto/diskusi-jakarta.jpg", alt: "Peserta diskusi berfoto bersama sambil memegang poster", credit: "Dian (WMID)", ...bysa, url: commons + "Democracy_Talks_by_Swedish_Embassy.jpg" },
  maluku: { src: "/foto/kurikulum-maluku.jpg", alt: "Dua guru menulis saat pelatihan kurikulum", credit: "Yudimuchtar25", ...bysa, url: commons + "Peningkatan_Kapasitas_Guru_di_Maluku.jpg" },
  upacara: { src: "/foto/upacara.jpg", alt: "Murid sekolah dasar mengikuti upacara bendera di halaman sekolah", credit: "Dan.aries", ...bysa, url: commons + "Upacara_Bendera_hari_senin.jpg" },
  presentasi: { src: "/foto/presentasi-kelas.jpg", alt: "Presentasi di depan kelas berisi murid", credit: "Rabbanie aulia althaaf", ...bysa, url: commons + "Materi1.jpg" },
} satisfies Record<string, Gambar>;

export const sampulArtikel: Record<string, Gambar> = {
  "teknologi-informasi-dalam-manajemen-pendidikan": gambar.tik,
  "transformasi-digital-lembaga-pendidikan": gambar.wiki,
  "kepemimpinan-kepala-sekolah": gambar.upacara,
  "mutu-layanan-akademik": gambar.presentasi,
  "administrasi-sekolah-rapi": gambar.maluku,
  "standar-pengelolaan-2025": gambar.kelas,
  "penugasan-kepala-sekolah-2025": gambar.seminar,
};
