"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CaretDownIcon, CaretRightIcon, ListIcon, MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { fitur } from "@/content/fitur";
import Apps from "./Apps";
import { search, suggestions } from "@/lib/search";

const utama = [
  { href: "/", label: "Beranda" },
  { href: "/materi", label: "Materi" },
  { href: "/artikel", label: "Artikel" },
  { href: "/referensi", label: "Referensi" },
  { href: "/ujian", label: "Kuis" },
];
const lainnya = fitur.filter((f) => !utama.some((u) => u.href === f.href));

export default function Header() {
  const path = usePathname();
  const router = useRouter();
  const searchRef = useRef<HTMLDialogElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const hits = search(query, 8);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href)) ? ("page" as const) : undefined;

  function openSearch() {
    setQuery("");
    if (!searchRef.current?.open) searchRef.current?.showModal();
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    searchRef.current?.close();
    menuRef.current?.close();
  }, [path]);

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={34} height={34} />
            EduManage
          </Link>
          <nav className="nav" aria-label="Menu utama">
            {utama.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href)}>
                {n.label}
              </Link>
            ))}
            <button type="button" className={lainnya.some((f) => active(f.href)) ? "nav-more on" : "nav-more"} popoverTarget="lainnya">
              Lainnya
              <CaretDownIcon size={14} aria-hidden="true" />
            </button>
          </nav>
          <div className="header-tools">
            <button type="button" className="icon-btn" onClick={openSearch} aria-label="Buka pencarian">
              <MagnifyingGlassIcon size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn desktop-menu"
              aria-expanded={menuOpen}
              onClick={() => {
                menuRef.current?.showModal();
                setMenuOpen(true);
              }}
              aria-label="Buka menu"
            >
              <ListIcon size={26} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div id="lainnya" popover="auto" className="pop">
        {lainnya.map(({ href, Icon, warna, judul }) => (
          <Link key={href} href={href} aria-current={active(href)} onClick={() => document.getElementById("lainnya")?.hidePopover()}>
            <span className="pop-icon" style={{ background: warna }}>
              <Icon size={18} weight="fill" aria-hidden="true" />
            </span>
            {judul}
          </Link>
        ))}
      </div>

      <dialog ref={menuRef} className="sheet" aria-label="Menu" onClose={() => setMenuOpen(false)} onClick={closeOnBackdrop}>
        <div className="dialog-head">
          <h2 style={{ fontSize: "1.1rem", flex: 1 }}>Menu</h2>
          <button type="button" className="icon-btn" onClick={() => menuRef.current?.close()} aria-label="Tutup menu">
            <XIcon size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="dialog-body">
          <Apps onPick={() => menuRef.current?.close()} />
        </div>
      </dialog>

      <dialog ref={searchRef} className="search-dialog" aria-label="Pencarian" onClick={closeOnBackdrop}>
        <form
          className="dialog-head"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            if (!query.trim()) return;
            searchRef.current?.close();
            router.push(`/cari?q=${encodeURIComponent(query.trim())}`);
          }}
        >
          <MagnifyingGlassIcon size={20} aria-hidden="true" />
          <label htmlFor="quick-search" className="sr">
            Cari materi, artikel, atau referensi
          </label>
          <input id="quick-search" autoFocus autoComplete="off" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Cari materi, artikel, atau referensi" />
          <button type="button" className="icon-btn" onClick={() => searchRef.current?.close()} aria-label="Tutup pencarian">
            <XIcon size={18} aria-hidden="true" />
          </button>
        </form>
        <div className="dialog-body" aria-live="polite">
          {!query.trim() && (
            <div style={{ padding: 12 }}>
              <p className="muted small" style={{ marginBottom: 10 }}>
                Coba kata kunci:
              </p>
              <div className="row">
                {suggestions.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {query.trim() && !hits.length && (
            <p className="muted" style={{ padding: 16 }}>
              Belum ada hasil untuk “{query}”. Coba kata yang lebih umum, misalnya “mutu” atau “rapat”.
            </p>
          )}
          <ul style={{ listStyle: "none" }}>
            {hits.map((h) => (
              <li key={h.href + h.title}>
                <Link href={h.href} className="item" style={{ borderRadius: 12, padding: "10px 12px" }} onClick={() => searchRef.current?.close()}>
                  <span className="item-body">
                    <strong>{h.title}</strong>
                    <span>{h.type}</span>
                  </span>
                  <CaretRightIcon className="chev" size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
