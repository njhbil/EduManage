import { tampil } from "@/content/site";
import BelumAda from "@/components/BelumAda";
import type { Metadata } from "next";
import Link from "next/link";
import { CaretRightIcon, NotePencilIcon } from "@phosphor-icons/react/dist/ssr";
import PageHead from "@/components/PageHead";
import { perangkat } from "@/content/perangkat";

export const metadata: Metadata = { title: "Perangkat Administrasi", description: "Format notulen, agenda, laporan, daftar periksa, dan inventaris yang bisa diisi." };

export default function Page() {
  return (
    <>
      <PageHead title="Perangkat Administrasi">Contoh format yang bisa diisi, dicetak, atau diunduh. Sesuaikan dengan aturan di lembaga masing-masing.</PageHead>
      <div className="wrap" style={{ maxWidth: 800 }}>
        {!tampil.perangkat && <BelumAda apa="Perangkat administrasi" />}
        <ul className="group" hidden={!tampil.perangkat}>
          {perangkat.map((p) => (
            <li key={p.slug}>
              <Link href={`/perangkat/${p.slug}`} className="item">
                <span className="tile">
                  <NotePencilIcon size={22} weight="duotone" aria-hidden="true" />
                </span>
                <span className="item-body">
                  <strong>{p.title}</strong>
                  <span>{p.summary}</span>
                </span>
                <CaretRightIcon className="chev" size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
