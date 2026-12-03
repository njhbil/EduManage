import { tampil } from "./site";

export type Kebijakan = {
  id: string;
  level: "Undang-Undang" | "Peraturan Pemerintah" | "Peraturan Menteri";
  code: string;
  title: string;
  issuer: string;
  year: string;
  summary: string;
  relevance: string;
  note?: string;
  url: string;
};

export const checkedAt = "2026-12-03";

const semuaKebijakan: Kebijakan[] = [
  {
    id: "permendikdasmen-26",
    level: "Peraturan Menteri",
    code: "Permendikdasmen 26/2025",
    title: "Standar Pengelolaan pada PAUD, Pendidikan Dasar, dan Pendidikan Menengah",
    issuer: "Kementerian Pendidikan Dasar dan Menengah",
    year: "2025",
    summary: "Mengatur kriteria minimal perencanaan, pelaksanaan, dan pengawasan kegiatan pendidikan di satuan pendidikan.",
    relevance: "Acuan utama pengelolaan sekolah.",
    note: "Menggantikan Permendikbudristek 47/2023.",
    url: "https://peraturan.go.id/id/permendikdasmen-no-26-tahun-2025",
  },
  {
    id: "permendikdasmen-7",
    level: "Peraturan Menteri",
    code: "Permendikdasmen 7/2025",
    title: "Penugasan Guru sebagai Kepala Sekolah",
    issuer: "Kementerian Pendidikan Dasar dan Menengah",
    year: "2025",
    summary: "Mengatur persyaratan dan mekanisme penugasan guru sebagai kepala sekolah.",
    relevance: "Berkaitan dengan kepemimpinan sekolah.",
    note: "Mencabut Permendikbudristek 40/2021.",
    url: "https://peraturan.bpk.go.id/Details/321145",
  },
  {
    id: "uu-pdp",
    level: "Undang-Undang",
    code: "UU 27/2022",
    title: "Pelindungan Data Pribadi",
    issuer: "Pemerintah Pusat",
    year: "2022",
    summary: "Mengatur jenis data pribadi, hak subjek data, pemrosesan, serta kewajiban pengendali dan prosesor data.",
    relevance: "Penting saat sekolah mengelola data murid, orang tua, dan pegawai.",
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022",
  },
  {
    id: "pp-perubahan-snp",
    level: "Peraturan Pemerintah",
    code: "PP 4/2022",
    title: "Perubahan atas PP 57/2021 tentang Standar Nasional Pendidikan",
    issuer: "Pemerintah Pusat",
    year: "2022",
    summary: "Mengubah dan menambah beberapa pasal PP 57/2021, antara lain terkait standar pada pendidikan tinggi.",
    relevance: "Dibaca bersama PP 57/2021.",
    url: "https://peraturan.bpk.go.id/Details/196151/pp-no-4-tahun-2022",
  },
  {
    id: "pp-snp",
    level: "Peraturan Pemerintah",
    code: "PP 57/2021",
    title: "Standar Nasional Pendidikan",
    issuer: "Pemerintah Pusat",
    year: "2021",
    summary: "Menetapkan standar nasional yang menjadi kriteria minimal penyelenggaraan pendidikan.",
    relevance: "Dasar penjaminan dan peningkatan mutu.",
    note: "Diubah dengan PP 4/2022.",
    url: "https://peraturan.bpk.go.id/Details/165024/pp-no-57-tahun-2021",
  },
  {
    id: "pp-pendanaan",
    level: "Peraturan Pemerintah",
    code: "PP 48/2008",
    title: "Pendanaan Pendidikan",
    issuer: "Pemerintah Pusat",
    year: "2008",
    summary: "Mengatur tanggung jawab pendanaan serta pengelolaan dana pendidikan.",
    relevance: "Rujukan pengelolaan keuangan pendidikan.",
    note: "Diubah dengan PP 18/2022.",
    url: "https://peraturan.bpk.go.id/Details/4862/pp-no-48-tahun-2008",
  },
  {
    id: "uu-guru-dosen",
    level: "Undang-Undang",
    code: "UU 14/2005",
    title: "Guru dan Dosen",
    issuer: "Pemerintah Pusat",
    year: "2005",
    summary: "Mengatur kedudukan, fungsi, hak, kewajiban, dan profesionalitas guru serta dosen.",
    relevance: "Dasar pengelolaan pendidik.",
    url: "https://peraturan.bpk.go.id/Details/40266/uu-no-14-tahun-2005",
  },
  {
    id: "uu-sisdiknas",
    level: "Undang-Undang",
    code: "UU 20/2003",
    title: "Sistem Pendidikan Nasional",
    issuer: "Pemerintah Pusat",
    year: "2003",
    summary: "Mengatur dasar, fungsi, tujuan, jalur, jenjang, standar, pendanaan, dan akreditasi pendidikan nasional.",
    relevance: "Payung hukum penyelenggaraan pendidikan.",
    note: "Sebagian ketentuan telah diubah atau diuji. Periksa riwayatnya di halaman resmi.",
    url: "https://peraturan.bpk.go.id/Details/43920/uu-no-20-tahun-2003",
  },
];

export const kebijakan: Kebijakan[] = tampil.kebijakan ? semuaKebijakan : [];
