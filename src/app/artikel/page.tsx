import BelumAda from "@/components/BelumAda";
import { tampil } from "@/content/site";
import type { Metadata } from "next";
import ArticleList from "@/components/ArticleList";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Artikel dan Berita", description: "Tulisan dan kabar seputar pengelolaan lembaga pendidikan." };

export default function Page() {
  return (
    <>
      <PageHead title="Artikel dan Berita">Tulisan dan kabar seputar dunia pendidikan dan cara mengelola lembaga pendidikan.</PageHead>
      <div className="wrap" style={{ maxWidth: 1100 }}>
        {tampil.artikel ? <ArticleList /> : <BelumAda apa="Artikel" />}
      </div>
    </>
  );
}
