export type Foto = {
  src: string; // taruh berkas di public/galeri/, contoh: "/galeri/seminar-1.jpg"
  caption: string;
  category: Kategori;
  date?: string;
  credit: string;
};

export const kategori = ["Seminar", "Lokakarya", "Pelatihan", "Diskusi akademik", "Pengembangan kompetensi"] as const;
export type Kategori = (typeof kategori)[number];

// Isi hanya dengan foto yang sudah mendapat izin publikasi dari orang yang tampil.
export const foto: Foto[] = [];
