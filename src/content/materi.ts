import { tampil } from "./site";

export type Materi = {
  slug: string;
  title: string;
  summary: string;
  objectives: string[];
  sections: { heading: string; paragraphs: string[]; points?: string[] }[];
  example: string;
  questions: { q: string; guide: string }[];
  quiz: { q: string; options: string[]; answer: number; why: string }[];
  reading: string[];
};

const semuaMateri: Materi[] = [
  {
    slug: "pengertian-manajemen-pendidikan",
    title: "Pengertian dan Ruang Lingkup",
    summary:
      "Manajemen pendidikan adalah proses mengelola sumber daya pendidikan lewat perencanaan, pengorganisasian, pelaksanaan, dan pengawasan agar tujuan pendidikan tercapai secara efektif dan efisien.",
    objectives: [
      "Memahami konsep dasar manajemen pendidikan.",
      "Mengenali fungsi manajemen di lembaga pendidikan.",
      "Mampu menjelaskan contoh penerapannya sehari-hari.",
    ],
    sections: [
      {
        heading: "Apa itu manajemen pendidikan",
        paragraphs: [
          "Manajemen pendidikan memakai prinsip manajemen untuk mengurus lembaga pendidikan. Yang dikelola bukan hanya uang atau gedung, melainkan juga orang, waktu, kurikulum, dan informasi.",
          "Efektif berarti tujuan benar-benar tercapai. Efisien berarti tujuan itu dicapai dengan tenaga, biaya, dan waktu yang wajar. Keduanya perlu dinilai bersama.",
        ],
      },
      {
        heading: "Empat fungsi utama",
        paragraphs: ["Keempat fungsi berikut berjalan sebagai siklus. Hasil pengawasan menjadi bahan perencanaan berikutnya."],
        points: [
          "Perencanaan: menetapkan tujuan, program, jadwal, dan sumber daya.",
          "Pengorganisasian: membagi tugas, wewenang, dan alur koordinasi.",
          "Pelaksanaan: menjalankan program sambil mengarahkan dan memotivasi orang.",
          "Pengawasan: membandingkan hasil dengan rencana lalu memperbaikinya.",
        ],
      },
      {
        heading: "Ruang lingkup",
        paragraphs: ["Ruang lingkupnya mengikuti sumber daya yang dikelola sekolah atau perguruan tinggi."],
        points: [
          "Kurikulum dan pembelajaran",
          "Peserta didik",
          "Pendidik dan tenaga kependidikan",
          "Sarana dan prasarana",
          "Keuangan atau pembiayaan",
          "Hubungan sekolah dengan masyarakat",
        ],
      },
    ],
    example:
      "Kepala sekolah menyusun rencana kerja tahunan, membagi tugas kepada guru dan tenaga kependidikan, menjalankan programnya, lalu menilai hasilnya pada akhir periode.",
    questions: [
      {
        q: "Apa yang dimaksud dengan manajemen pendidikan?",
        guide: "Sebutkan kata kuncinya: proses, sumber daya pendidikan, empat fungsi, serta tujuan yang efektif dan efisien.",
      },
      {
        q: "Apa saja fungsi utama manajemen? Jelaskan.",
        guide: "Uraikan perencanaan, pengorganisasian, pelaksanaan, dan pengawasan, lalu tunjukkan hubungan siklusnya.",
      },
      {
        q: "Berikan satu contoh fungsi perencanaan di lembaga pendidikan.",
        guide: "Contoh yang kuat memuat tujuan, kegiatan, waktu, penanggung jawab, dan perkiraan anggaran.",
      },
    ],
    quiz: [
      {
        q: "Kegiatan membagi tugas piket dan wewenang kepada guru termasuk fungsi apa?",
        options: ["Perencanaan", "Pengorganisasian", "Pengawasan"],
        answer: 1,
        why: "Pembagian tugas, wewenang, dan alur koordinasi adalah inti pengorganisasian.",
      },
      {
        q: "Program tercapai, tetapi biayanya jauh melebihi kebutuhan wajar. Program itu...",
        options: ["Efektif tetapi belum efisien", "Efisien tetapi belum efektif", "Efektif dan efisien"],
        answer: 0,
        why: "Tujuan tercapai (efektif), sedangkan pemakaian sumber daya boros (belum efisien).",
      },
      {
        q: "Hasil pengawasan sebaiknya dipakai untuk...",
        options: ["Disimpan sebagai arsip saja", "Bahan perencanaan berikutnya", "Mengganti seluruh pengurus"],
        answer: 1,
        why: "Fungsi manajemen berjalan sebagai siklus, sehingga temuan menjadi dasar rencana baru.",
      },
      {
        q: "Manakah yang termasuk ruang lingkup manajemen pendidikan?",
        options: ["Kurikulum, peserta didik, dan keuangan", "Hanya urusan gedung sekolah", "Hanya jadwal ujian"],
        answer: 0,
        why: "Ruang lingkupnya mengikuti semua sumber daya yang dikelola lembaga, termasuk kurikulum, peserta didik, dan keuangan.",
      },
      {
        q: "Efisien dalam pengelolaan pendidikan berarti...",
        options: ["Tujuan dicapai dengan tenaga, biaya, dan waktu yang wajar", "Semua kegiatan dilakukan secepat mungkin", "Anggaran dihabiskan seluruhnya"],
        answer: 0,
        why: "Efisiensi menyangkut kewajaran pemakaian sumber daya untuk mencapai tujuan.",
      },
    ],
    reading: ["usman-manajemen", "hidayah-widodo"],
  },
  {
    slug: "perencanaan-pendidikan",
    title: "Perencanaan",
    summary:
      "Perencanaan menentukan tujuan yang ingin dicapai, langkah mencapainya, sumber daya yang dibutuhkan, dan cara mengukur keberhasilannya.",
    objectives: [
      "Menjelaskan kedudukan perencanaan dalam siklus manajemen.",
      "Merumuskan tujuan yang terukur.",
      "Menyusun rencana kegiatan sederhana.",
    ],
    sections: [
      {
        heading: "Mengapa merencanakan",
        paragraphs: [
          "Tanpa rencana, kegiatan sekolah mudah berjalan karena kebiasaan, bukan karena kebutuhan. Rencana memberi arah dan dasar untuk menilai hasil.",
        ],
      },
      {
        heading: "Langkah menyusun rencana",
        paragraphs: ["Urutan berikut dapat disesuaikan dengan ukuran program."],
        points: [
          "Kenali kondisi saat ini memakai data, misalnya hasil evaluasi diri sekolah.",
          "Tentukan masalah atau kebutuhan yang paling mendesak.",
          "Rumuskan tujuan yang jelas, terukur, dan berbatas waktu.",
          "Susun kegiatan, jadwal, penanggung jawab, dan anggaran.",
          "Sepakati indikator keberhasilan sebelum program dimulai.",
        ],
      },
      {
        heading: "Jangka perencanaan",
        paragraphs: [
          "Sekolah biasanya memiliki rencana jangka menengah beberapa tahun dan rencana kerja tahunan. Rencana tahunan menurunkan arah jangka menengah menjadi kegiatan yang bisa dikerjakan.",
        ],
      },
    ],
    example:
      "Sebuah sekolah menemukan minat baca yang rendah. Tim menetapkan tujuan menambah kunjungan perpustakaan dalam satu semester, menyusun jadwal membaca rutin, menunjuk koordinator, dan mencatat kunjungan tiap pekan.",
    questions: [
      {
        q: "Mengapa tujuan dalam perencanaan perlu terukur?",
        guide: "Hubungkan dengan fungsi pengawasan: tanpa ukuran, hasil tidak bisa dibandingkan dengan rencana.",
      },
      {
        q: "Apa bedanya rencana jangka menengah dan rencana tahunan?",
        guide: "Bandingkan rentang waktu, tingkat rincian, dan bagaimana keduanya saling menurunkan.",
      },
      {
        q: "Susun satu rencana singkat untuk masalah keterlambatan siswa.",
        guide: "Cantumkan data awal, tujuan, kegiatan, jadwal, penanggung jawab, dan indikator.",
      },
    ],
    quiz: [
      {
        q: "Rumusan tujuan mana yang paling terukur?",
        options: ["Siswa menjadi rajin membaca", "Kunjungan perpustakaan naik dalam satu semester", "Perpustakaan lebih baik"],
        answer: 1,
        why: "Ada objek yang dihitung (kunjungan) dan batas waktu (satu semester).",
      },
      {
        q: "Langkah pertama sebelum menentukan kegiatan adalah...",
        options: ["Membeli perlengkapan", "Mengenali kondisi saat ini", "Membuat laporan akhir"],
        answer: 1,
        why: "Kegiatan harus menjawab kebutuhan yang terlihat dari kondisi nyata.",
      },
      {
        q: "Indikator keberhasilan sebaiknya disepakati...",
        options: ["Sebelum program dimulai", "Setelah laporan selesai", "Hanya jika program gagal"],
        answer: 0,
        why: "Ukuran yang disepakati di awal membuat penilaian lebih adil.",
      },
      {
        q: "Rencana kerja tahunan sekolah sebaiknya...",
        options: ["Menurunkan arah rencana jangka menengah menjadi kegiatan", "Dibuat terpisah dari rencana jangka menengah", "Berisi daftar keinginan tanpa jadwal"],
        answer: 0,
        why: "Rencana tahunan menjabarkan arah jangka menengah menjadi kegiatan yang bisa dikerjakan.",
      },
      {
        q: "Selain kegiatan dan jadwal, rencana yang lengkap perlu memuat...",
        options: ["Penanggung jawab dan anggaran", "Nama seluruh alumni", "Salinan semua absensi"],
        answer: 0,
        why: "Tanpa penanggung jawab dan anggaran, kegiatan sulit dijalankan dan dipantau.",
      },
    ],
    reading: ["usman-manajemen", "permendikdasmen-26"],
  },
  {
    slug: "pengorganisasian",
    title: "Pengorganisasian",
    summary:
      "Pengorganisasian mengatur siapa mengerjakan apa, dengan wewenang apa, dan bagaimana berkoordinasi agar rencana bisa dijalankan.",
    objectives: [
      "Menjelaskan unsur pengorganisasian.",
      "Membaca dan menyusun struktur pembagian tugas.",
      "Mengenali tanda koordinasi yang bermasalah.",
    ],
    sections: [
      {
        heading: "Unsur yang diatur",
        paragraphs: ["Organisasi yang rapi menjawab beberapa pertanyaan dasar."],
        points: [
          "Pembagian kerja: tugas dipecah menjadi peran yang jelas.",
          "Wewenang: siapa boleh memutuskan apa.",
          "Tanggung jawab: kepada siapa hasil dilaporkan.",
          "Koordinasi: kapan dan lewat mana informasi dibagikan.",
        ],
      },
      {
        heading: "Prinsip praktis",
        paragraphs: [
          "Tempatkan orang sesuai kemampuan, seimbangkan beban kerja, dan hindari satu tugas dipegang dua penanggung jawab. Tuliskan uraian tugas agar tidak bergantung pada ingatan.",
        ],
      },
    ],
    example:
      "Untuk kegiatan pentas seni, sekolah membentuk panitia dengan ketua, sekretaris, bendahara, dan seksi acara serta perlengkapan. Tiap seksi memiliki daftar tugas dan jadwal rapat koordinasi.",
    questions: [
      {
        q: "Apa hubungan wewenang dan tanggung jawab?",
        guide: "Jelaskan bahwa keduanya perlu seimbang: orang yang diminta bertanggung jawab harus diberi wewenang memadai.",
      },
      {
        q: "Apa akibat pembagian tugas yang tumpang tindih?",
        guide: "Pikirkan pekerjaan ganda, saling menunggu, dan sulitnya menelusuri tanggung jawab.",
      },
      {
        q: "Gambarkan struktur panitia untuk seminar pendidikan.",
        guide: "Sebutkan peran inti, tugas utama, dan jalur koordinasinya.",
      },
    ],
    quiz: [
      {
        q: "Uraian tugas tertulis terutama membantu agar...",
        options: ["Rapat tidak diperlukan", "Setiap orang tahu tanggung jawabnya", "Anggaran bertambah"],
        answer: 1,
        why: "Dokumen tugas memperjelas peran dan mengurangi salah paham.",
      },
      {
        q: "Dua orang memegang satu keputusan tanpa pembagian jelas. Risiko utamanya...",
        options: ["Keputusan saling bertentangan", "Program lebih cepat", "Tidak ada risiko"],
        answer: 0,
        why: "Wewenang ganda memicu instruksi yang berbeda dan kebingungan pelaksana.",
      },
      {
        q: "Pengorganisasian dilakukan setelah ada...",
        options: ["Rencana", "Laporan akhir", "Sanksi"],
        answer: 0,
        why: "Struktur disusun untuk menjalankan rencana.",
      },
      {
        q: "Menentukan siapa yang boleh memutuskan suatu hal termasuk mengatur...",
        options: ["Wewenang", "Inventaris", "Daya tampung"],
        answer: 0,
        why: "Wewenang menjelaskan batas keputusan tiap peran.",
      },
      {
        q: "Menetapkan jadwal rapat antarseksi panitia berguna untuk...",
        options: ["Menjaga koordinasi", "Menghapus pembagian tugas", "Mengganti laporan"],
        answer: 0,
        why: "Koordinasi mengatur kapan dan lewat mana informasi dibagikan.",
      },
    ],
    reading: ["usman-administrasi", "wiyani"],
  },
  {
    slug: "kepemimpinan-pendidikan",
    title: "Kepemimpinan Pendidikan",
    summary:
      "Kepemimpinan pendidikan adalah kemampuan memengaruhi dan menggerakkan warga sekolah agar mau bekerja bersama mencapai tujuan pembelajaran.",
    objectives: [
      "Membedakan peran memimpin dan mengelola.",
      "Mengenali beberapa gaya kepemimpinan.",
      "Menganalisis kepemimpinan yang berpusat pada pembelajaran.",
    ],
    sections: [
      {
        heading: "Memimpin dan mengelola",
        paragraphs: [
          "Mengelola berfokus pada keteraturan: jadwal, anggaran, dan prosedur. Memimpin berfokus pada arah dan orang. Kepala sekolah membutuhkan keduanya.",
        ],
      },
      {
        heading: "Gaya yang sering dibahas",
        paragraphs: ["Tidak ada satu gaya yang cocok untuk semua keadaan."],
        points: [
          "Instruksional: mengutamakan mutu proses belajar dan pendampingan guru.",
          "Transformasional: membangun visi bersama dan mendorong perubahan.",
          "Partisipatif: melibatkan warga sekolah dalam pengambilan keputusan.",
          "Situasional: menyesuaikan cara memimpin dengan kesiapan orang yang dipimpin.",
        ],
      },
    ],
    example:
      "Kepala sekolah menjadwalkan observasi kelas, memberi umpan balik yang membantu, lalu memfasilitasi kelompok belajar guru untuk membahas kesulitan yang sama.",
    questions: [
      {
        q: "Mengapa kepala sekolah perlu memperhatikan proses pembelajaran?",
        guide: "Kaitkan tujuan utama sekolah dengan peran pemimpin dalam mendukung guru.",
      },
      {
        q: "Kapan gaya partisipatif sulit diterapkan?",
        guide: "Pertimbangkan keadaan darurat, keterbatasan waktu, dan kesiapan anggota.",
      },
      {
        q: "Ceritakan satu contoh kepemimpinan yang pernah kamu amati.",
        guide: "Uraikan situasi, tindakan pemimpin, dampaknya, dan apa yang bisa diperbaiki.",
      },
    ],
    quiz: [
      {
        q: "Observasi kelas disertai umpan balik paling dekat dengan gaya...",
        options: ["Instruksional", "Otoriter", "Bebas"],
        answer: 0,
        why: "Fokusnya pada mutu proses belajar.",
      },
      {
        q: "Melibatkan guru dalam menyusun program mencerminkan gaya...",
        options: ["Partisipatif", "Birokratis", "Pasif"],
        answer: 0,
        why: "Warga sekolah ikut mengambil keputusan.",
      },
      {
        q: "Pernyataan yang tepat adalah...",
        options: [
          "Satu gaya selalu paling baik",
          "Gaya perlu disesuaikan dengan situasi",
          "Pemimpin tidak perlu mengelola",
        ],
        answer: 1,
        why: "Kondisi orang dan masalah berbeda, sehingga pendekatannya pun berbeda.",
      },
      {
        q: "Membangun visi bersama dan mendorong perubahan adalah ciri gaya...",
        options: ["Transformasional", "Birokratis", "Pasif"],
        answer: 0,
        why: "Gaya transformasional bertumpu pada visi bersama dan perubahan.",
      },
      {
        q: "Fokus utama kegiatan memimpin, dibandingkan mengelola, adalah...",
        options: ["Arah dan orang", "Format surat", "Nomor inventaris"],
        answer: 0,
        why: "Mengelola menekankan keteraturan, sedangkan memimpin menekankan arah dan orang.",
      },
    ],
    reading: ["usman-administrasi", "permendikdasmen-7"],
  },
  {
    slug: "pengelolaan-sdm",
    title: "Pengelolaan SDM",
    summary:
      "Pengelolaan sumber daya manusia mengurus pendidik dan tenaga kependidikan mulai dari kebutuhan, penempatan, pengembangan, penilaian, sampai penghargaan.",
    objectives: [
      "Menjelaskan tahapan pengelolaan pendidik dan tenaga kependidikan.",
      "Menghubungkan penilaian kinerja dengan pengembangan.",
      "Mengenali hak dan kewajiban guru secara umum.",
    ],
    sections: [
      {
        heading: "Tahapan pengelolaan",
        paragraphs: ["Siklus pengelolaan SDM saling berkaitan."],
        points: [
          "Analisis kebutuhan dan beban kerja",
          "Rekrutmen dan penempatan",
          "Orientasi dan pembinaan",
          "Pengembangan kompetensi",
          "Penilaian kinerja dan penghargaan",
        ],
      },
      {
        heading: "Penilaian untuk bertumbuh",
        paragraphs: [
          "Penilaian kinerja lebih bermanfaat bila hasilnya dipakai untuk menentukan pelatihan dan pendampingan, bukan hanya mengisi berkas.",
          "Kedudukan, hak, dan kewajiban guru serta dosen diatur dalam UU Nomor 14 Tahun 2005.",
        ],
      },
    ],
    example:
      "Hasil supervisi menunjukkan beberapa guru kesulitan menyusun asesmen. Sekolah mengadakan pelatihan, menugaskan guru pendamping, lalu meninjau perkembangannya pada semester berikutnya.",
    questions: [
      {
        q: "Mengapa analisis kebutuhan mendahului rekrutmen?",
        guide: "Pikirkan kesesuaian kualifikasi, beban mengajar, dan anggaran.",
      },
      {
        q: "Bagaimana hasil penilaian kinerja dapat membantu guru?",
        guide: "Hubungkan temuan penilaian dengan rencana pengembangan yang spesifik.",
      },
      {
        q: "Sebutkan bentuk pengembangan kompetensi selain pelatihan formal.",
        guide: "Contoh: komunitas belajar, pendampingan sejawat, refleksi, dan studi lanjut.",
      },
    ],
    quiz: [
      {
        q: "Peraturan yang secara khusus mengatur guru dan dosen adalah...",
        options: ["UU 14/2005", "UU 27/2022", "PP 48/2008"],
        answer: 0,
        why: "UU 14/2005 berjudul Guru dan Dosen.",
      },
      {
        q: "Tindak lanjut paling tepat dari hasil supervisi adalah...",
        options: ["Pendampingan sesuai temuan", "Membiarkan berkas tersimpan", "Memberi sanksi tanpa dialog"],
        answer: 0,
        why: "Supervisi bertujuan memperbaiki praktik.",
      },
      {
        q: "Orientasi bagi guru baru termasuk upaya...",
        options: ["Pembinaan", "Pengelolaan keuangan", "Pengadaan sarana"],
        answer: 0,
        why: "Orientasi membantu guru memahami lingkungan dan tugasnya.",
      },
      {
        q: "Langkah yang sebaiknya dilakukan sebelum merekrut tenaga baru adalah...",
        options: ["Analisis kebutuhan dan beban kerja", "Memberi penghargaan", "Menyusun laporan alumni"],
        answer: 0,
        why: "Rekrutmen perlu berangkat dari kebutuhan dan beban kerja yang nyata.",
      },
      {
        q: "Penilaian kinerja paling bermanfaat bila hasilnya dipakai untuk...",
        options: ["Menentukan pelatihan dan pendampingan", "Melengkapi tumpukan berkas", "Mempermalukan yang nilainya rendah"],
        answer: 0,
        why: "Penilaian bertujuan membantu pendidik bertumbuh.",
      },
    ],
    reading: ["uu-guru-dosen", "usman-manajemen"],
  },
  {
    slug: "manajemen-peserta-didik",
    title: "Manajemen Peserta Didik",
    summary:
      "Manajemen peserta didik mengatur layanan bagi murid sejak penerimaan, selama belajar, sampai lulus, agar mereka berkembang secara akademik dan pribadi.",
    objectives: [
      "Menjelaskan alur layanan peserta didik.",
      "Menyebutkan data peserta didik yang perlu dikelola.",
      "Memahami pentingnya melindungi data pribadi murid.",
    ],
    sections: [
      {
        heading: "Alur layanan",
        paragraphs: ["Layanan dimulai sebelum murid duduk di kelas dan berlanjut sampai setelah lulus."],
        points: [
          "Perencanaan daya tampung dan penerimaan murid",
          "Pengenalan lingkungan sekolah",
          "Pengelompokan, presensi, dan pembinaan disiplin",
          "Layanan bimbingan, kesehatan, dan kegiatan pengembangan diri",
          "Kelulusan dan pencatatan alumni",
        ],
      },
      {
        heading: "Data yang harus dijaga",
        paragraphs: [
          "Biodata, nilai, catatan kesehatan, dan data orang tua bersifat pribadi. Batasi akses sesuai tugas dan kumpulkan hanya yang diperlukan, sejalan dengan UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
        ],
      },
    ],
    example:
      "Wali kelas memantau presensi mingguan. Ketika seorang murid sering tidak hadir, ia berkoordinasi dengan guru bimbingan dan orang tua sebelum menentukan tindak lanjut.",
    questions: [
      {
        q: "Layanan apa saja yang diperlukan peserta didik selain pembelajaran?",
        guide: "Pertimbangkan bimbingan, kesehatan, perpustakaan, dan kegiatan pengembangan diri.",
      },
      {
        q: "Mengapa data peserta didik tidak boleh dibagikan sembarangan?",
        guide: "Bahas privasi, risiko penyalahgunaan, dan kewajiban hukum.",
      },
      {
        q: "Bagaimana sekolah sebaiknya menanggapi presensi yang menurun?",
        guide: "Susun urutan: periksa data, cari penyebab, libatkan pihak terkait, pantau hasil.",
      },
    ],
    quiz: [
      {
        q: "Daftar nilai murid sebaiknya diakses oleh...",
        options: ["Siapa saja yang meminta", "Pihak sesuai tugas dan haknya", "Dipajang beserta data orang tua"],
        answer: 1,
        why: "Akses data pribadi perlu dibatasi.",
      },
      {
        q: "Kegiatan pengenalan lingkungan sekolah ditujukan untuk...",
        options: ["Membantu murid baru beradaptasi", "Mengganti pelajaran setahun", "Menilai keuangan sekolah"],
        answer: 0,
        why: "Tujuannya adaptasi dengan warga, aturan, dan fasilitas.",
      },
      {
        q: "Perencanaan daya tampung dipakai saat...",
        options: ["Menjelang penerimaan murid baru", "Setelah murid lulus", "Hanya saat ujian"],
        answer: 0,
        why: "Jumlah penerimaan harus sesuai ruang dan pendidik yang tersedia.",
      },
      {
        q: "Seorang murid sering tidak hadir. Langkah awal yang tepat adalah...",
        options: ["Mencari penyebab bersama guru bimbingan dan orang tua", "Langsung mengeluarkannya", "Mengumumkan namanya di depan umum"],
        answer: 0,
        why: "Tindak lanjut ditentukan setelah penyebabnya dipahami bersama pihak terkait.",
      },
      {
        q: "Undang-undang yang mengatur pelindungan data pribadi adalah...",
        options: ["UU 27/2022", "UU 14/2005", "UU 12/2012"],
        answer: 0,
        why: "UU Nomor 27 Tahun 2022 mengatur Pelindungan Data Pribadi.",
      },
    ],
    reading: ["uu-pdp", "wiyani"],
  },
  {
    slug: "sarana-prasarana",
    title: "Manajemen Sarana dan Prasarana",
    summary:
      "Pengelolaan sarana dan prasarana memastikan fasilitas belajar tersedia, layak, aman, tercatat, dan terawat.",
    objectives: [
      "Membedakan sarana dan prasarana.",
      "Menjelaskan siklus pengelolaan fasilitas.",
      "Menyusun inventaris sederhana.",
    ],
    sections: [
      {
        heading: "Sarana atau prasarana",
        paragraphs: [
          "Sarana dipakai langsung dalam kegiatan belajar, misalnya buku, proyektor, dan alat peraga. Prasarana menunjang keberlangsungan kegiatan, misalnya gedung, halaman, dan jaringan listrik.",
        ],
      },
      {
        heading: "Siklus pengelolaan",
        paragraphs: ["Fasilitas perlu diurus sepanjang masa pakainya."],
        points: [
          "Analisis kebutuhan",
          "Pengadaan",
          "Inventarisasi",
          "Pemakaian dan pemeliharaan",
          "Penghapusan barang yang tidak layak sesuai prosedur",
        ],
      },
    ],
    example:
      "Petugas memberi kode pada setiap proyektor, mencatat kondisinya, membuat jadwal pinjam, dan mengajukan perbaikan ketika lampu mulai redup.",
    questions: [
      {
        q: "Berikan dua contoh sarana dan dua contoh prasarana.",
        guide: "Periksa apakah barang dipakai langsung dalam belajar atau menjadi penunjang.",
      },
      {
        q: "Apa manfaat inventarisasi?",
        guide: "Pikirkan keamanan aset, perencanaan pengadaan, dan pertanggungjawaban.",
      },
      {
        q: "Rancang jadwal pemeliharaan untuk laboratorium komputer.",
        guide: "Bedakan pemeriksaan harian, bulanan, dan perbaikan insidental.",
      },
    ],
    quiz: [
      {
        q: "Manakah yang termasuk prasarana?",
        options: ["Gedung sekolah", "Spidol", "Alat peraga"],
        answer: 0,
        why: "Gedung menunjang kegiatan, bukan alat yang dipakai langsung.",
      },
      {
        q: "Setelah barang dibeli, langkah administrasi pentingnya adalah...",
        options: ["Inventarisasi", "Penghapusan", "Pelelangan"],
        answer: 0,
        why: "Barang perlu dicatat agar bisa dilacak.",
      },
      {
        q: "Pemeliharaan rutin berguna untuk...",
        options: ["Memperpanjang masa pakai", "Menghapus pencatatan", "Menambah kerusakan"],
        answer: 0,
        why: "Kerusakan kecil tertangani sebelum membesar.",
      },
      {
        q: "Proyektor yang dipakai langsung saat mengajar termasuk...",
        options: ["Sarana", "Prasarana", "Pembiayaan"],
        answer: 0,
        why: "Sarana dipakai langsung dalam kegiatan belajar.",
      },
      {
        q: "Barang yang sudah tidak layak pakai sebaiknya...",
        options: ["Dihapus dari inventaris sesuai prosedur", "Dibuang diam-diam", "Tetap dicatat sebagai barang baik"],
        answer: 0,
        why: "Penghapusan mengikuti prosedur agar aset tetap bisa dipertanggungjawabkan.",
      },
    ],
    reading: ["permendikdasmen-26", "wiyani"],
  },
  {
    slug: "pengelolaan-keuangan",
    title: "Pengelolaan Keuangan",
    summary:
      "Pengelolaan keuangan pendidikan mencakup perencanaan anggaran, penggunaan dana, pencatatan, dan pertanggungjawaban secara terbuka.",
    objectives: [
      "Menjelaskan tahapan pengelolaan keuangan sekolah.",
      "Memahami prinsip transparansi dan akuntabilitas.",
      "Menghubungkan anggaran dengan rencana kegiatan.",
    ],
    sections: [
      {
        heading: "Tahapan",
        paragraphs: ["Anggaran yang sehat berangkat dari rencana kegiatan."],
        points: [
          "Penganggaran: memperkirakan sumber dan kebutuhan dana.",
          "Pelaksanaan: membelanjakan sesuai rencana dan aturan.",
          "Penatausahaan: mencatat setiap transaksi beserta buktinya.",
          "Pelaporan dan pemeriksaan: mempertanggungjawabkan penggunaan dana.",
        ],
      },
      {
        heading: "Prinsip",
        paragraphs: [
          "Pengelolaan dana pendidikan menjunjung keadilan, efisiensi, transparansi, dan akuntabilitas publik. Ketentuan pendanaan pendidikan diatur dalam PP Nomor 48 Tahun 2008 beserta perubahannya.",
        ],
      },
    ],
    example:
      "Bendahara mencatat pembelian buku dengan nota, mencocokkannya dengan rencana anggaran, dan melaporkan realisasi pada rapat berkala.",
    questions: [
      {
        q: "Mengapa bukti transaksi harus disimpan?",
        guide: "Hubungkan dengan pemeriksaan dan akuntabilitas.",
      },
      {
        q: "Apa bedanya transparansi dan akuntabilitas?",
        guide: "Transparansi soal keterbukaan informasi, akuntabilitas soal pertanggungjawaban.",
      },
      {
        q: "Apa yang dilakukan bila kebutuhan melebihi anggaran?",
        guide: "Bahas prioritas, revisi rencana sesuai prosedur, dan komunikasi.",
      },
    ],
    quiz: [
      {
        q: "Dasar penyusunan anggaran sekolah sebaiknya...",
        options: ["Rencana kegiatan", "Perkiraan tanpa data", "Permintaan perorangan"],
        answer: 0,
        why: "Dana mengikuti program yang direncanakan.",
      },
      {
        q: "Mencatat setiap transaksi dengan bukti disebut bagian dari...",
        options: ["Penatausahaan", "Orientasi", "Supervisi akademik"],
        answer: 0,
        why: "Penatausahaan adalah pencatatan dan pengarsipan keuangan.",
      },
      {
        q: "Memajang ringkasan realisasi anggaran mendukung prinsip...",
        options: ["Transparansi", "Kerahasiaan", "Sentralisasi"],
        answer: 0,
        why: "Informasi dibuka kepada pihak yang berkepentingan.",
      },
      {
        q: "Mempertanggungjawabkan penggunaan dana lewat laporan yang bisa diperiksa mencerminkan prinsip...",
        options: ["Akuntabilitas", "Spontanitas", "Sentralisasi"],
        answer: 0,
        why: "Akuntabilitas berarti penggunaan dana dapat dipertanggungjawabkan.",
      },
      {
        q: "Ketentuan pendanaan pendidikan diatur antara lain dalam...",
        options: ["PP 48/2008 beserta perubahannya", "UU 27/2022", "UU 14/2005"],
        answer: 0,
        why: "PP Nomor 48 Tahun 2008 mengatur Pendanaan Pendidikan.",
      },
    ],
    reading: ["pp-pendanaan", "usman-manajemen"],
  },
  {
    slug: "evaluasi-dan-mutu",
    title: "Evaluasi dan Peningkatan Mutu",
    summary:
      "Evaluasi mengumpulkan bukti tentang hasil program, sedangkan peningkatan mutu memakai bukti itu untuk memperbaiki layanan secara berkelanjutan.",
    objectives: [
      "Membedakan pemantauan dan evaluasi.",
      "Menjelaskan siklus perbaikan mutu.",
      "Menafsirkan temuan menjadi tindak lanjut.",
    ],
    sections: [
      {
        heading: "Pemantauan dan evaluasi",
        paragraphs: [
          "Pemantauan dilakukan selama program berjalan untuk melihat kesesuaian pelaksanaan. Evaluasi menilai hasil dan manfaat pada titik tertentu.",
        ],
      },
      {
        heading: "Siklus perbaikan",
        paragraphs: ["Salah satu siklus yang banyak dipakai adalah PDCA."],
        points: [
          "Plan: rencanakan perbaikan.",
          "Do: coba dalam skala yang terkendali.",
          "Check: periksa hasilnya dengan data.",
          "Act: bakukan yang berhasil atau perbaiki lagi.",
        ],
      },
      {
        heading: "Standar acuan",
        paragraphs: [
          "Mutu pendidikan di Indonesia mengacu pada Standar Nasional Pendidikan dalam PP Nomor 57 Tahun 2021 yang diubah dengan PP Nomor 4 Tahun 2022.",
        ],
      },
    ],
    example:
      "Sekolah mencoba jadwal remedial baru di dua kelas, membandingkan hasil belajar dan tanggapan siswa, lalu memutuskan apakah jadwal itu diperluas.",
    questions: [
      {
        q: "Mengapa evaluasi perlu data?",
        guide: "Bandingkan keputusan berdasarkan bukti dengan keputusan berdasarkan kesan.",
      },
      { q: "Jelaskan siklus PDCA dengan contoh sekolah.", guide: "Beri satu masalah, lalu isi keempat langkahnya." },
      {
        q: "Apa yang dilakukan bila hasil uji coba belum sesuai harapan?",
        guide: "Telusuri penyebab, ubah rancangan, lalu uji kembali.",
      },
    ],
    quiz: [
      {
        q: "Pemeriksaan selama program masih berjalan disebut...",
        options: ["Pemantauan", "Penghapusan", "Rekrutmen"],
        answer: 0,
        why: "Pemantauan mengikuti proses saat berlangsung.",
      },
      {
        q: "Dalam PDCA, membandingkan hasil dengan target ada pada tahap...",
        options: ["Check", "Plan", "Do"],
        answer: 0,
        why: "Check adalah pemeriksaan hasil.",
      },
      {
        q: "Standar Nasional Pendidikan saat ini diatur dalam...",
        options: ["PP 57/2021 beserta perubahannya", "UU 27/2022", "PP 48/2008"],
        answer: 0,
        why: "PP 57/2021 diubah dengan PP 4/2022.",
      },
      {
        q: "Tahap Act dalam PDCA dilakukan untuk...",
        options: ["Membakukan yang berhasil atau memperbaiki lagi", "Mengumpulkan data awal saja", "Menutup program tanpa catatan"],
        answer: 0,
        why: "Act menindaklanjuti hasil pemeriksaan.",
      },
      {
        q: "Evaluasi program terutama menilai...",
        options: ["Hasil dan manfaat program", "Warna sampul laporan", "Jumlah rapat saja"],
        answer: 0,
        why: "Evaluasi menilai hasil dan manfaat pada titik tertentu.",
      },
    ],
    reading: ["pp-snp", "jamp"],
  },
];

export const siklus = [
  {
    key: "rencana",
    label: "Rencana",
    name: "Perencanaan",
    text: "Menetapkan tujuan, program, jadwal, dan sumber daya.",
    example: "Kepala sekolah menyusun rencana kerja tahunan bersama tim.",
    slug: "perencanaan-pendidikan",
  },
  {
    key: "organisasi",
    label: "Organisasi",
    name: "Pengorganisasian",
    text: "Membagi tugas, wewenang, dan jalur koordinasi.",
    example: "Guru dan tenaga kependidikan menerima tugas yang jelas.",
    slug: "pengorganisasian",
  },
  {
    key: "laksana",
    label: "Pelaksanaan",
    name: "Pelaksanaan",
    text: "Menjalankan program sambil mengarahkan dan memotivasi.",
    example: "Program berjalan sesuai jadwal dengan pendampingan pimpinan.",
    slug: "kepemimpinan-pendidikan",
  },
  {
    key: "awas",
    label: "Pengawasan",
    name: "Pengawasan",
    text: "Membandingkan hasil dengan rencana, lalu memperbaiki.",
    example: "Hasil dinilai dan menjadi bahan rencana tahun berikutnya.",
    slug: "evaluasi-dan-mutu",
  },
];

export const materi: Materi[] = tampil.materi ? semuaMateri : [];
