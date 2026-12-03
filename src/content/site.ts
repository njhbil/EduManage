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
  { href: "/materi", label: "Materi" },
  { href: "/ujian", label: "Ujian" },
  { href: "/artikel", label: "Artikel" },
  { href: "/referensi", label: "Referensi" },
  { href: "/kebijakan", label: "Kebijakan" },
  { href: "/perangkat", label: "Perangkat" },
];

export const secondaryNav = [
  { href: "/glosarium", label: "Glosarium" },
  { href: "/galeri", label: "Galeri" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/kontak", label: "Kontak dan Saran" },
];

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(iso),
  );
}
