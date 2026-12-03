import { artikel } from "@/content/artikel";
import { glosarium } from "@/content/glosarium";
import { kebijakan } from "@/content/kebijakan";
import { materi } from "@/content/materi";
import { perangkat } from "@/content/perangkat";
import { referensi } from "@/content/referensi";

export type Hit = { type: string; title: string; text: string; href: string; haystack: string };

const make = (type: string, title: string, text: string, href: string, extra = ""): Hit => ({
  type,
  title,
  text,
  href,
  haystack: `${title} ${text} ${extra}`.toLowerCase(),
});

export const index: Hit[] = [
  make("Latihan", "Ujian Akhir", "Soal acak dari seluruh materi manajemen pendidikan.", "/ujian", "kuis tes evaluasi nilai"),
  ...materi.map((m) =>
    make(
      "Materi",
      m.title,
      m.summary,
      `/materi/${m.slug}`,
      `manajemen ${m.sections.map((s) => [s.heading, ...s.paragraphs, ...(s.points ?? [])].join(" ")).join(" ")} ${m.example}`,
    ),
  ),
  ...artikel.map((a) =>
    make(a.kind, a.title, a.excerpt, `/artikel/${a.slug}`, `${a.topic} ${a.body.map((b) => b.text).join(" ")}`),
  ),
  ...referensi.map((r) => make("Referensi", r.title, r.summary, `/referensi#${r.id}`, `${r.author} ${r.type}`)),
  ...kebijakan.map((k) => make("Kebijakan", `${k.code}: ${k.title}`, k.summary, `/kebijakan#${k.id}`, k.relevance)),
  ...perangkat.map((p) => make("Perangkat", p.title, p.summary, `/perangkat/${p.slug}`, "administrasi sekolah format")),
  ...glosarium.map((g) => make("Istilah", g.term, g.meaning, `/glosarium?q=${encodeURIComponent(g.term)}`)),
];

export function search(query: string, limit = 50): Hit[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return index
    .filter((h) => words.every((w) => h.haystack.includes(w)))
    .map((h) => ({ h, score: words.reduce((s, w) => s + (h.title.toLowerCase().includes(w) ? 3 : 1), 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.h);
}

export const suggestions = ["manajemen peserta didik", "kepemimpinan pendidikan", "administrasi sekolah"];
