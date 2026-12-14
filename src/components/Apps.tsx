import Link from "next/link";
import { fitur } from "@/content/fitur";

export default function Apps({ onPick }: { onPick?: () => void }) {
  return (
    <ul className="apps">
      {fitur.map(({ href, Icon, warna, judul }) => (
        <li key={href}>
          <Link href={href} className="app" onClick={onPick}>
            <span className="app-icon" style={{ background: warna }}>
              <Icon size={30} weight="fill" aria-hidden="true" />
            </span>
            {judul}
          </Link>
        </li>
      ))}
    </ul>
  );
}
