import { tampil } from "./site";

const semuaGlosarium: { term: string; meaning: string }[] = [
  { term: "Administrasi pendidikan", meaning: "Pengurusan tata usaha dan kerja sama dalam penyelenggaraan pendidikan, termasuk pencatatan dan pelaporan." },
  { term: "Akuntabilitas", meaning: "Kewajiban mempertanggungjawabkan keputusan, kinerja, dan penggunaan sumber daya." },
  { term: "Akreditasi", meaning: "Penilaian kelayakan program atau satuan pendidikan berdasarkan kriteria tertentu." },
  { term: "Efektif", meaning: "Tujuan yang ditetapkan benar-benar tercapai." },
  { term: "Efisien", meaning: "Tujuan dicapai dengan pemakaian tenaga, waktu, dan biaya yang wajar." },
  { term: "Evaluasi", meaning: "Proses mengumpulkan dan menilai bukti untuk mengetahui keberhasilan serta manfaat program." },
  { term: "Inventarisasi", meaning: "Pencatatan barang milik atau yang dikelola lembaga agar dapat dilacak." },
  { term: "Manajemen berbasis sekolah", meaning: "Pendekatan yang memberi sekolah keleluasaan mengelola sumber daya dengan melibatkan warga sekolah dan masyarakat." },
  { term: "Pengawasan", meaning: "Kegiatan memastikan pelaksanaan sesuai rencana dan mengoreksi penyimpangan." },
  { term: "Pengorganisasian", meaning: "Pembagian tugas, wewenang, dan koordinasi untuk menjalankan rencana." },
  { term: "Perencanaan", meaning: "Penetapan tujuan, langkah, sumber daya, dan ukuran keberhasilan." },
  { term: "Peserta didik", meaning: "Anggota masyarakat yang mengembangkan potensi diri melalui proses pembelajaran pada jalur, jenjang, dan jenis pendidikan tertentu." },
  { term: "Standar Nasional Pendidikan", meaning: "Kriteria minimal tentang sistem pendidikan di wilayah hukum Indonesia." },
  { term: "Supervisi akademik", meaning: "Pendampingan kepada guru untuk meningkatkan mutu proses pembelajaran." },
  { term: "Tenaga kependidikan", meaning: "Anggota masyarakat yang mengabdikan diri dan diangkat untuk menunjang penyelenggaraan pendidikan." },
  { term: "Transparansi", meaning: "Keterbukaan informasi mengenai proses dan penggunaan sumber daya kepada pihak yang berhak." },
];

export const glosarium: { term: string; meaning: string }[] = tampil.glosarium ? semuaGlosarium : [];
