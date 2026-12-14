import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Galeri", description: "Foto kegiatan pendidikan di Indonesia." };

export default function Page() {
  return (
    <>
      <PageHead title="Galeri">
        Foto kegiatan pendidikan di Indonesia: seminar, lokakarya, pelatihan, dan diskusi akademik. Diambil dari Wikimedia Commons sebagai ilustrasi, bukan kegiatan Kelompok 10.
      </PageHead>
      <div className="wrap">
        <Gallery />
      </div>
    </>
  );
}
