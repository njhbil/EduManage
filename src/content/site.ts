// Sakelar isi. Isinya tetap tersimpan di src/content, hanya disembunyikan.
// Ubah false menjadi true pada bagian yang sudah siap ditampilkan.
export const tampil: Record<"materi" | "artikel" | "referensi" | "kebijakan" | "perangkat" | "glosarium" | "tentang", boolean> = {
  materi: false, // termasuk kuis tiap materi dan latihan kuis
  artikel: false,
  referensi: false,
  kebijakan: false,
  perangkat: false,
  glosarium: false,
  tentang: false,
};

export const site = {
  name: "EduManage",
  title: "EduManage: Mengenal dan Mengembangkan Manajemen Pendidikan",
  description:
    "Website informasi dan sumber belajar yang memuat materi, artikel, dan referensi seputar manajemen pendidikan.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  formKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  team: {
    group: "Kelompok 10",
    members: ["Nabila Salsabila", "Nur Kamilah Salsabila", "Aufaarelia Erdhinatasya Putri"],
    className: "2025 A",
    program: "S1 Manajemen Pendidikan",
    course: "Sistem Informasi Manajemen",
    lecturer: "Dr. Aditya Chandra Setiawan, S.Pd., M.Pd",
  },
};

export const mainNav = [
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/materi", label: "Materi" },
  { href: "/referensi", label: "Referensi" },
  { href: "/kebijakan", label: "Kebijakan" },
  { href: "/perangkat", label: "Administrasi" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
  { href: "/glosarium", label: "Glosarium" },
  { href: "/ujian", label: "Kuis" },
  { href: "/artikel", label: "Artikel" },
];

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}
