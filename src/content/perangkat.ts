import { tampil } from "./site";

export type Field = { id: string; label: string; long?: boolean; type?: "date" | "text" };

export type Perangkat = {
  slug: string;
  title: string;
  summary: string;
  howTo: string[];
  fields: Field[];
  table: { title: string; columns: string[]; rows: string[][] };
};

const semuaPerangkat: Perangkat[] = [
  {
    slug: "notulen-rapat",
    title: "Format Notulen Rapat",
    summary: "Mencatat pembahasan, keputusan, dan tindak lanjut rapat.",
    howTo: [
      "Isi identitas rapat sebelum rapat dimulai.",
      "Catat pokok pembahasan, bukan setiap kalimat yang diucapkan.",
      "Pastikan tiap tindak lanjut punya penanggung jawab dan batas waktu.",
    ],
    fields: [
      { id: "kegiatan", label: "Nama kegiatan" },
      { id: "tanggal", label: "Hari dan tanggal", type: "date" },
      { id: "waktu", label: "Waktu" },
      { id: "tempat", label: "Tempat" },
      { id: "pimpinan", label: "Pimpinan rapat" },
      { id: "notulis", label: "Notulis" },
      { id: "peserta", label: "Peserta", long: true },
      { id: "agenda", label: "Agenda", long: true },
      { id: "hasil", label: "Hasil pembahasan", long: true },
      { id: "keputusan", label: "Keputusan", long: true },
    ],
    table: { title: "Tindak lanjut", columns: ["Kegiatan", "Penanggung jawab", "Batas waktu"], rows: [["", "", ""]] },
  },
  {
    slug: "agenda-kegiatan",
    title: "Format Agenda Kegiatan",
    summary: "Menyusun urutan acara beserta waktu dan petugasnya.",
    howTo: [
      "Tulis tujuan kegiatan secara singkat.",
      "Urutkan acara menurut waktu.",
      "Bagikan agenda sebelum hari pelaksanaan.",
    ],
    fields: [
      { id: "kegiatan", label: "Nama kegiatan" },
      { id: "tanggal", label: "Tanggal", type: "date" },
      { id: "tempat", label: "Tempat" },
      { id: "penanggung", label: "Penanggung jawab" },
      { id: "tujuan", label: "Tujuan kegiatan", long: true },
    ],
    table: { title: "Susunan acara", columns: ["Waktu", "Acara", "Petugas"], rows: [["", "", ""], ["", "", ""], ["", "", ""]] },
  },
  {
    slug: "laporan-kegiatan",
    title: "Format Laporan Kegiatan",
    summary: "Melaporkan pelaksanaan, hasil, kendala, dan saran.",
    howTo: [
      "Bandingkan hasil dengan tujuan awal.",
      "Tulis kendala apa adanya beserta penanganannya.",
      "Lampirkan bukti pendukung sesuai ketentuan lembaga.",
    ],
    fields: [
      { id: "kegiatan", label: "Nama kegiatan" },
      { id: "tanggal", label: "Tanggal pelaksanaan", type: "date" },
      { id: "tempat", label: "Tempat" },
      { id: "latar", label: "Latar belakang", long: true },
      { id: "tujuan", label: "Tujuan", long: true },
      { id: "pelaksanaan", label: "Uraian pelaksanaan", long: true },
      { id: "hasil", label: "Hasil", long: true },
      { id: "kendala", label: "Kendala dan penanganan", long: true },
      { id: "saran", label: "Saran dan tindak lanjut", long: true },
      { id: "penyusun", label: "Penyusun laporan" },
    ],
    table: { title: "Realisasi anggaran", columns: ["Uraian", "Rencana (Rp)", "Realisasi (Rp)"], rows: [["", "", ""], ["", "", ""]] },
  },
  {
    slug: "daftar-periksa-dokumen",
    title: "Daftar Periksa Kelengkapan Dokumen",
    summary: "Memastikan berkas yang diperlukan sudah tersedia.",
    howTo: [
      "Ganti contoh nama dokumen sesuai kebutuhan lembaga.",
      "Isi kolom status dengan Ada atau Belum.",
      "Catat siapa yang melengkapi dokumen yang belum ada.",
    ],
    fields: [
      { id: "kegiatan", label: "Keperluan pemeriksaan" },
      { id: "tanggal", label: "Tanggal periksa", type: "date" },
      { id: "pemeriksa", label: "Nama pemeriksa" },
    ],
    table: {
      title: "Daftar dokumen",
      columns: ["Dokumen", "Status", "Catatan"],
      rows: [
        ["Rencana kerja tahunan", "", ""],
        ["Rencana anggaran", "", ""],
        ["Struktur organisasi dan uraian tugas", "", ""],
        ["Daftar inventaris", "", ""],
        ["Notulen rapat", "", ""],
      ],
    },
  },
  {
    slug: "inventaris-sederhana",
    title: "Tabel Inventaris Sederhana",
    summary: "Mencatat barang, jumlah, kondisi, dan lokasinya.",
    howTo: [
      "Beri kode unik pada setiap barang.",
      "Perbarui kondisi setiap selesai pemeriksaan.",
      "Simpan salinan lama sebagai riwayat.",
    ],
    fields: [
      { id: "kegiatan", label: "Ruang atau unit" },
      { id: "tanggal", label: "Tanggal pendataan", type: "date" },
      { id: "petugas", label: "Petugas" },
    ],
    table: {
      title: "Inventaris",
      columns: ["Kode", "Nama barang", "Jumlah", "Kondisi", "Lokasi"],
      rows: [["", "", "", "", ""], ["", "", "", "", ""], ["", "", "", "", ""]],
    },
  },
];

export const perangkat: Perangkat[] = tampil.perangkat ? semuaPerangkat : [];
