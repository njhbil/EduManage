import BelumAda from "@/components/BelumAda";
import { tampil } from "@/content/site";
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import ReferenceList from "@/components/ReferenceList";

export const metadata: Metadata = { title: "Referensi Akademik", description: "Buku, jurnal, dan portal bacaan tentang manajemen pendidikan." };

export default function Page() {
  return (
    <>
      <PageHead title="Referensi Akademik">
        Buku, jurnal, dan portal bacaan tentang manajemen pendidikan. Sesuaikan sitasi yang disalin dengan gaya penulisan yang diminta dosen.
      </PageHead>
      <div className="wrap">
        {tampil.referensi ? <ReferenceList /> : <BelumAda apa="Daftar referensi" />}
      </div>
    </>
  );
}
