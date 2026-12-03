import { tampil } from "./site";

export type Referensi = {
  id: string;
  type: "Buku" | "Jurnal" | "Portal";
  title: string;
  author: string;
  year?: string;
  publisher?: string;
  summary: string;
  url: string;
  openAccess: boolean;
};

const semuaReferensi: Referensi[] = [
  {
    id: "usman-manajemen",
    type: "Buku",
    title: "Manajemen: Teori, Praktik, dan Riset Pendidikan (edisi ke-4)",
    author: "Husaini Usman",
    year: "2017",
    publisher: "Bumi Aksara",
    summary: "Pembahasan luas tentang teori manajemen beserta penerapan dan riset di bidang pendidikan.",
    url: "https://www.gramedia.com/products/manajemen-ed-4-teori-praktik-riset-pendidikan",
    openAccess: false,
  },
  {
    id: "usman-administrasi",
    type: "Buku",
    title: "Administrasi, Manajemen, dan Kepemimpinan Pendidikan",
    author: "Husaini Usman",
    publisher: "Bumi Aksara",
    summary: "Menjelaskan mekanisme administrasi, manajemen, dan kepemimpinan dalam pendidikan.",
    url: "https://www.gramedia.com/products/administrasi-manajemen-kepemimpinan-pendidikan",
    openAccess: false,
  },
  {
    id: "hidayah-widodo",
    type: "Buku",
    title: "Buku Ajar Manajemen Pendidikan",
    author: "Nur Hidayah dan Hendro Widodo",
    year: "2020",
    publisher: "K-Media",
    summary: "Buku ajar pengantar yang dapat dibaca dari repositori Universitas Ahmad Dahlan.",
    url: "https://eprints.uad.ac.id/37726/1/Buku%20Ajar%20Manajemen%20Pendidikan_Nur%20H%20dan%20Hw%20%281%29.pdf",
    openAccess: true,
  },
  {
    id: "wiyani",
    type: "Buku",
    title: "Buku Ajar Konsep Dasar Manajemen Pendidikan",
    author: "Novan Ardy Wiyani",
    summary: "Pengantar konsep dasar manajemen pendidikan dari repositori UIN Prof. K.H. Saifuddin Zuhri.",
    url: "https://repository.uinsaizu.ac.id/18615/1/buku%20ajar%20konsep%20dasar%20manajemen%20pendidikan%20by%20novan%20ardy%20wiyani_removed.pdf",
    openAccess: true,
  },
  {
    id: "jamp",
    type: "Jurnal",
    title: "Jurnal Akuntabilitas Manajemen Pendidikan",
    author: "Universitas Negeri Yogyakarta",
    summary: "Jurnal tentang administrasi dan manajemen pendidikan, termasuk kepemimpinan, kebijakan, dan teknologi.",
    url: "https://journal.uny.ac.id/index.php/jamp",
    openAccess: true,
  },
  {
    id: "imp",
    type: "Jurnal",
    title: "Inspirasi Manajemen Pendidikan",
    author: "Jurusan Manajemen Pendidikan, Universitas Negeri Surabaya",
    summary: "Jurnal akses terbuka tentang manajemen dan organisasi pendidikan.",
    url: "https://ejournal.unesa.ac.id/index.php/inspirasi-manajemen-pendidikan",
    openAccess: true,
  },
  {
    id: "garuda",
    type: "Portal",
    title: "GARUDA (Garba Rujukan Digital)",
    author: "Kementerian Pendidikan Tinggi, Sains, dan Teknologi",
    summary: "Mesin pencari publikasi ilmiah Indonesia. Cocok untuk menelusuri artikel per topik.",
    url: "https://garuda.kemdiktisaintek.go.id/",
    openAccess: true,
  },
  {
    id: "doaj",
    type: "Portal",
    title: "Directory of Open Access Journals (DOAJ)",
    author: "DOAJ",
    summary: "Direktori jurnal akses terbuka dari berbagai negara.",
    url: "https://doaj.org/",
    openAccess: true,
  },
  {
    id: "rumah-pendidikan",
    type: "Portal",
    title: "Rumah Pendidikan",
    author: "Kementerian Pendidikan Dasar dan Menengah",
    summary: "Portal layanan dan sumber belajar digital dari kementerian.",
    url: "https://rumah.pendidikan.go.id/",
    openAccess: true,
  },
  {
    id: "jdih",
    type: "Portal",
    title: "Database Peraturan JDIH BPK",
    author: "Badan Pemeriksa Keuangan RI",
    summary: "Tempat menelusuri naskah dan status peraturan perundang-undangan.",
    url: "https://peraturan.bpk.go.id/",
    openAccess: true,
  },
];

export const referensi: Referensi[] = tampil.referensi ? semuaReferensi : [];
export function sitasi(r: Referensi) {
  const year = r.year ?? "t.t.";
  const publisher = r.publisher ? ` ${r.publisher}.` : "";
  return `${r.author}. (${year}). ${r.title}.${publisher} ${r.url}`;
}
