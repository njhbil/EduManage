import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Galeri", description: "Dokumentasi kegiatan pendidikan." };

export default function Page() {
  return (
    <>
      <PageHead title="Galeri">
        Dokumentasi seminar, lokakarya, pelatihan, diskusi akademik, dan pengembangan kompetensi. Setiap foto disertai keterangan dan sumbernya.
      </PageHead>
      <div className="wrap">
        <Gallery />
      </div>
    </>
  );
}
