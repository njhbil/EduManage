import type { Metadata } from "next";
import Link from "next/link";
import ExamCard from "@/components/ExamCard";
import MateriList from "@/components/MateriList";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "Materi Manajemen Pendidikan", description: "Dasar-dasar manajemen pendidikan beserta bidang kajiannya." };

export default function Page() {
  return (
    <>
      <PageHead title="Materi Manajemen Pendidikan">Mulai dari konsep dasar, lalu lanjutkan ke bidang kajiannya. Urutannya disusun agar mudah diikuti.</PageHead>
      <div className="wrap" style={{ maxWidth: 800 }}>
        <MateriList />
        <ExamCard />
        <p className="muted" style={{ marginTop: 20 }}>
          Bertemu istilah baru?{" "}
          <Link href="/glosarium" className="link">
            Buka glosarium
          </Link>
          .
        </p>
      </div>
    </>
  );
}
