import { tampil } from "./site";

export type Artikel = {
  slug: string;
  kind: "Artikel" | "Berita";
  topic: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  body: { heading?: string; text: string }[];
  conclusion: string;
  sources: { label: string; url: string }[];
};

const author = "Tim EduManage";

const semuaArtikel: Artikel[] = [
  {
    slug: "teknologi-informasi-dalam-manajemen-pendidikan",
    kind: "Artikel",
    topic: "Teknologi informasi",
    title: "Pemanfaatan Teknologi Informasi dalam Manajemen Pendidikan",
    excerpt: "Teknologi merapikan data, administrasi, dan komunikasi, asalkan sesuai kebutuhan dan datanya terlindungi.",
    date: "2026-12-03",
    author,
    body: [
      {
        text: "Teknologi membantu lembaga menyimpan data, mengurus administrasi, menyebarkan informasi, dan memantau kegiatan. Contoh yang paling dekat adalah sistem informasi akademik yang merapikan data peserta didik, jadwal, dan nilai.",
      },
      {
        heading: "Manfaat yang terasa",
        text: "Data yang tercatat di satu tempat tidak perlu disalin berulang. Orang tua dan murid dapat menerima pengumuman lebih cepat, sementara pimpinan bisa melihat kehadiran atau capaian program tanpa menunggu rekap manual.",
      },
      {
        heading: "Yang harus disiapkan",
        text: "Penerapannya menuntut kesiapan sumber daya manusia, infrastruktur, pelatihan, dan perlindungan data. Aplikasi baru tanpa pelatihan sering membuat pekerjaan ganda: manual tetap dikerjakan, digital hanya formalitas.",
      },
      {
        heading: "Perlindungan data",
        text: "Data murid dan pegawai termasuk data pribadi. Sekolah perlu membatasi hak akses, memakai kata sandi yang kuat, dan menentukan berapa lama data disimpan.",
      },
    ],
    conclusion:
      "Teknologi informasi baru benar-benar membantu bila sesuai kebutuhan, dikelola dengan baik, dan datanya terlindungi.",
    sources: [
      { label: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi", url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022" },
    ],
  },
  {
    slug: "transformasi-digital-lembaga-pendidikan",
    kind: "Artikel",
    topic: "Transformasi digital",
    title: "Transformasi Digital di Lembaga Pendidikan: Mulai dari Proses, Bukan Aplikasi",
    excerpt: "Sebelum memilih aplikasi, petakan dulu pekerjaan yang paling menyita waktu dan paling sering keliru.",
    date: "2026-12-03",
    author,
    body: [
      {
        text: "Transformasi digital sering disamakan dengan membeli perangkat atau memasang aplikasi. Padahal yang berubah seharusnya cara kerja: bagaimana informasi dikumpulkan, dipakai, dan dibagikan.",
      },
      {
        heading: "Petakan prosesnya",
        text: "Tuliskan alur yang ada, misalnya peminjaman ruang atau rekap presensi. Tandai langkah yang berulang, rawan salah, atau bergantung pada satu orang. Di titik itulah alat digital paling berguna.",
      },
      {
        heading: "Mulai kecil",
        text: "Uji pada satu proses, kumpulkan tanggapan pengguna, lalu perluas. Pendekatan bertahap memberi waktu bagi warga sekolah untuk belajar dan memperbaiki rancangan.",
      },
    ],
    conclusion: "Aplikasi adalah alat. Keberhasilan transformasi ditentukan oleh proses yang jelas dan orang yang siap menjalankannya.",
    sources: [{ label: "Rumah Pendidikan", url: "https://rumah.pendidikan.go.id/" }],
  },
  {
    slug: "kepemimpinan-kepala-sekolah",
    kind: "Artikel",
    topic: "Kepemimpinan",
    title: "Kepemimpinan Kepala Sekolah yang Dekat dengan Ruang Kelas",
    excerpt: "Pemimpin sekolah memberi dampak ketika perhatian pada administrasi tidak menggeser perhatian pada pembelajaran.",
    date: "2026-12-03",
    author,
    body: [
      {
        text: "Kepala sekolah menghadapi banyak urusan: laporan, anggaran, tamu, dan rapat. Semuanya penting, tetapi tujuan utama sekolah tetap proses belajar.",
      },
      {
        heading: "Kebiasaan yang membantu",
        text: "Jadwalkan kunjungan kelas dengan tujuan mendampingi, beri umpan balik yang spesifik, dan sediakan waktu bagi guru untuk saling belajar.",
      },
      {
        heading: "Keputusan bersama",
        text: "Melibatkan guru, tenaga kependidikan, dan komite saat menyusun program membuat rencana lebih realistis dan lebih didukung saat dijalankan.",
      },
    ],
    conclusion: "Kepemimpinan yang baik terlihat dari guru yang terbantu dan murid yang belajar lebih baik.",
    sources: [{ label: "Permendikdasmen No. 7 Tahun 2025", url: "https://peraturan.bpk.go.id/Details/321145" }],
  },
  {
    slug: "mutu-layanan-akademik",
    kind: "Artikel",
    topic: "Mutu layanan",
    title: "Meningkatkan Mutu Layanan Akademik secara Bertahap",
    excerpt: "Dengarkan keluhan yang berulang, ukur, perbaiki satu hal, lalu periksa kembali.",
    date: "2026-12-03",
    author,
    body: [
      {
        text: "Layanan akademik meliputi surat keterangan, jadwal, nilai, konsultasi, dan informasi. Mutunya dirasakan langsung oleh murid atau mahasiswa.",
      },
      {
        heading: "Cari pola",
        text: "Catat pertanyaan dan keluhan yang sering muncul. Satu pola yang berulang biasanya menunjukkan prosedur yang membingungkan atau informasi yang sulit ditemukan.",
      },
      {
        heading: "Perbaiki lalu periksa",
        text: "Gunakan siklus rencanakan, coba, periksa, dan bakukan. Tetapkan ukuran sederhana, misalnya lama penyelesaian surat, agar perubahan bisa dibuktikan.",
      },
    ],
    conclusion: "Mutu tidak naik karena slogan, melainkan karena perbaikan kecil yang diperiksa dan diteruskan.",
    sources: [{ label: "PP No. 57 Tahun 2021 tentang Standar Nasional Pendidikan", url: "https://peraturan.bpk.go.id/Details/165024/pp-no-57-tahun-2021" }],
  },
  {
    slug: "administrasi-sekolah-rapi",
    kind: "Artikel",
    topic: "Administrasi",
    title: "Administrasi Sekolah yang Rapi Menghemat Waktu Semua Orang",
    excerpt: "Format yang seragam, penamaan arsip yang konsisten, dan tindak lanjut tertulis adalah tiga kebiasaan dasar.",
    date: "2026-12-03",
    author,
    body: [
      {
        text: "Administrasi bukan sekadar menumpuk berkas. Fungsinya membuat keputusan, kegiatan, dan aset sekolah bisa ditelusuri.",
      },
      {
        heading: "Seragamkan format",
        text: "Format notulen, agenda, dan laporan yang sama membuat pembaca tahu di mana mencari informasi. Contohnya tersedia di menu Perangkat Administrasi.",
      },
      {
        heading: "Beri nama arsip dengan pola",
        text: "Pola sederhana seperti tahun, bulan, tanggal, lalu nama kegiatan membantu berkas terurut dengan sendirinya.",
      },
    ],
    conclusion: "Kebiasaan kecil yang konsisten lebih berguna daripada sistem rumit yang jarang dipakai.",
    sources: [{ label: "Permendikdasmen No. 26 Tahun 2025", url: "https://peraturan.go.id/id/permendikdasmen-no-26-tahun-2025" }],
  },
  {
    slug: "standar-pengelolaan-2025",
    kind: "Berita",
    topic: "Kebijakan",
    title: "Standar Pengelolaan Baru Ditetapkan lewat Permendikdasmen 26/2025",
    excerpt: "Peraturan yang diundangkan 17 Desember 2025 ini menggantikan Permendikbudristek 47/2023.",
    date: "2025-12-17",
    author,
    body: [
      {
        text: "Menteri Pendidikan Dasar dan Menengah menetapkan Peraturan Nomor 26 Tahun 2025 tentang Standar Pengelolaan pada Pendidikan Anak Usia Dini, Jenjang Pendidikan Dasar, dan Jenjang Pendidikan Menengah pada 16 Desember 2025. Peraturan diundangkan sehari kemudian.",
      },
      {
        text: "Standar pengelolaan berkaitan dengan perencanaan, pelaksanaan, dan pengawasan kegiatan pendidikan di satuan pendidikan. Pembaca yang membutuhkan rincian pasal perlu membuka naskah resminya.",
      },
    ],
    conclusion: "Rujukan lama tentang standar pengelolaan perlu diperiksa kembali agar mengikuti peraturan yang berlaku.",
    sources: [{ label: "peraturan.go.id: Permendikdasmen No. 26 Tahun 2025", url: "https://peraturan.go.id/id/permendikdasmen-no-26-tahun-2025" }],
  },
  {
    slug: "penugasan-kepala-sekolah-2025",
    kind: "Berita",
    topic: "Kepemimpinan",
    title: "Aturan Penugasan Guru sebagai Kepala Sekolah Diperbarui",
    excerpt: "Permendikdasmen 7/2025 berlaku sejak Mei 2025 dan mencabut Permendikbudristek 40/2021.",
    date: "2025-05-14",
    author,
    body: [
      {
        text: "Peraturan Menteri Pendidikan Dasar dan Menengah Nomor 7 Tahun 2025 mengatur penugasan guru sebagai kepala sekolah. Basis data peraturan BPK mencatatnya diundangkan pada 14 Mei 2025.",
      },
      {
        text: "Peraturan ini mencabut Permendikbudristek Nomor 40 Tahun 2021. Syarat, masa penugasan, dan ketentuan peralihan sebaiknya dibaca langsung dari naskah resmi.",
      },
    ],
    conclusion: "Calon kepala sekolah dan pengelola perlu memakai ketentuan yang baru sebagai acuan.",
    sources: [{ label: "JDIH BPK: Permendikdasmen No. 7 Tahun 2025", url: "https://peraturan.bpk.go.id/Details/321145" }],
  },
];

export const artikel: Artikel[] = tampil.artikel ? semuaArtikel : [];
export const artikelTerbaru = [...artikel].sort((a, b) => b.date.localeCompare(a.date));
