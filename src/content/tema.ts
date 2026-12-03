// Warna ikon tiap materi, supaya topik cepat dikenali seperti ikon aplikasi di ponsel.
// Semua cukup gelap agar ikon putih tetap kontras.
export const warnaMateri: Record<string, [string, string]> = {
  "pengertian-manajemen-pendidikan": ["#5479e4", "#2447a8"],
  "perencanaan-pendidikan": ["#7b6ee0", "#4a3ba8"],
  pengorganisasian: ["#2f93a8", "#146478"],
  "kepemimpinan-pendidikan": ["#d9822b", "#a8560f"],
  "pengelolaan-sdm": ["#c9637f", "#9a3555"],
  "manajemen-peserta-didik": ["#3f9a6c", "#1f6b46"],
  "sarana-prasarana": ["#6c7a99", "#414d6b"],
  "pengelolaan-keuangan": ["#a98a22", "#7a610b"],
  "evaluasi-dan-mutu": ["#4a82c4", "#22578f"],
};

export const gradien = (slug: string) => {
  const [a, b] = warnaMateri[slug] ?? ["#5479e4", "#2447a8"];
  return `linear-gradient(160deg, ${a}, ${b})`;
};
