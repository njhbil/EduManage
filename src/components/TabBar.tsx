"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpenTextIcon, HouseIcon, ListChecksIcon, MagnifyingGlassIcon, NewspaperIcon } from "@phosphor-icons/react/dist/ssr";

const tabs = [
  { href: "/", label: "Beranda", Icon: HouseIcon },
  { href: "/materi", label: "Materi", Icon: BookOpenTextIcon },
  { href: "/artikel", label: "Artikel", Icon: NewspaperIcon },
  { href: "/ujian", label: "Kuis", Icon: ListChecksIcon },
  { href: "/cari", label: "Cari", Icon: MagnifyingGlassIcon },
];

export default function TabBar() {
  const path = usePathname();
  return (
    <nav className="tabbar no-print" aria-label="Menu cepat ponsel">
      {tabs.map(({ href, label, Icon }) => {
        const on = href === "/" ? path === "/" : path.startsWith(href);
        return (
          <Link key={href} href={href} aria-current={on ? "page" : undefined}>
            <Icon size={24} weight={on ? "fill" : "regular"} aria-hidden="true" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
