import Link from "next/link";
import { materi } from "@/content/materi";

export default function ExamCard() {
  return (
    <div className="exam-card">
      <div>
        <h2>Ujian akhir</h2>
        <p>
          {materi.length * 2} soal acak dari semua materi, lengkap dengan nilai per topik dan pembahasan.
        </p>
        <Link href="/ujian" className="btn sun">
          Ikuti ujian
        </Link>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/edu-senang.svg" alt="" width={130} height={124} loading="lazy" />
    </div>
  );
}
