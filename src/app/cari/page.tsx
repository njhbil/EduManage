import type { Metadata } from "next";
import { Suspense } from "react";
import PageHead from "@/components/PageHead";
import SearchPage from "@/components/SearchPage";

export const metadata: Metadata = { title: "Pencarian", robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHead title="Pencarian" />
      <div className="narrow">
        <Suspense fallback={<p className="muted">Menyiapkan pencarian...</p>}>
          <SearchPage />
        </Suspense>
      </div>
    </>
  );
}
