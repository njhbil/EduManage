import BelumAda from "@/components/BelumAda";
import { tampil } from "@/content/site";
import type { Metadata } from "next";
import Exam from "@/components/Exam";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Latihan Kuis", description: "Soal acak dari seluruh materi manajemen pendidikan, dengan nilai per topik dan pembahasan." };

export default function Page() {
  return (
    <>
      <PageHead title="Latihan Kuis">Uji pemahamanmu dari semua materi. Nilainya hanya tersimpan di perangkat ini.</PageHead>
      <div className="wrap" style={{ maxWidth: 720 }}>
        {tampil.materi ? <Exam /> : <BelumAda apa="Latihan kuis" />}
      </div>
    </>
  );
}
