import BelumAda from "@/components/BelumAda";
import { tampil } from "@/content/site";
import type { Metadata } from "next";
import { Suspense } from "react";
import Glossary from "@/components/Glossary";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Glosarium", description: "Penjelasan singkat istilah manajemen pendidikan." };

export default function Page() {
  return (
    <>
      <PageHead title="Glosarium">Penjelasan singkat istilah yang sering muncul saat mempelajari manajemen pendidikan.</PageHead>
      <div className="narrow">
        {tampil.glosarium ? (
          <Suspense fallback={<p className="muted">Memuat istilah...</p>}>
          <Glossary />
        </Suspense>
        ) : (
          <BelumAda apa="Glosarium" />
        )}
      </div>
    </>
  );
}
