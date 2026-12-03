"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  CaretRightIcon,
  GraduationCapIcon,
  HouseIcon,
  ListIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  NewspaperIcon,
  NotePencilIcon,
  SunIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import { mainNav, secondaryNav } from "@/content/site";
import { search, suggestions } from "@/lib/search";

const tabs = [
  { href: "/", label: "Beranda", Icon: HouseIcon },
  { href: "/materi", label: "Materi", Icon: GraduationCapIcon },
  { href: "/artikel", label: "Artikel", Icon: NewspaperIcon },
  { href: "/perangkat", label: "Perangkat", Icon: NotePencilIcon },
];

const sheetLinks = [...mainNav.filter((n) => !tabs.some((t) => t.href === n.href)), ...secondaryNav];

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

  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("tema", next);
    } catch {
      /* tema tetap berlaku untuk sesi ini */
    }
  }

  const closeOnBackdrop = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) e.currentTarget.close();
  };

  return (
    <>
      <header className="header">
        <div className="wrap header-row">
          <Link href="/" className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={36} height={36} />
            <span>
              Edu<b>Manage</b>
            </span>
          </Link>
          <nav className="nav" aria-label="Menu utama">
            {mainNav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active(n.href)}>
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="header-tools">
            <button type="button" className="icon-btn" onClick={openSearch} aria-label="Buka pencarian">
              <MagnifyingGlassIcon size={20} aria-hidden="true" />
              <span className="search-label">
                <kbd>Ctrl K</kbd>
              </span>
            </button>
            <button type="button" className="icon-btn" onClick={toggleTheme} aria-label="Ganti mode terang atau gelap">
              <MoonIcon size={20} className="only-light" aria-hidden="true" />
              <SunIcon size={20} className="only-dark" aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-btn desktop-menu"
              onClick={() => {
                menuRef.current?.showModal();
                setMenuOpen(true);
              }}
              aria-label="Menu lainnya"
            >
              <ListIcon size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <nav className="tabbar" aria-label="Menu ponsel">
        {tabs.map(({ href, label, Icon }) => (
          <Link key={href} href={href} aria-current={active(href)}>
            <Icon size={22} weight={active(href) ? "fill" : "regular"} aria-hidden="true" />
            {label}
          </Link>
        ))}
        <button
          type="button"
          aria-expanded={menuOpen}
          onClick={() => {
            menuRef.current?.showModal();
            setMenuOpen(true);
          }}
        >
          <ListIcon size={22} aria-hidden="true" />
          Lainnya
        </button>
      </nav>

      <dialog ref={menuRef} className="sheet" aria-label="Menu lainnya" onClose={() => setMenuOpen(false)} onClick={closeOnBackdrop}>
        <div className="dialog-head">
          <h2 style={{ fontSize: "1.1rem", flex: 1 }}>Menu lainnya</h2>
          <button type="button" className="icon-btn" onClick={() => menuRef.current?.close()} aria-label="Tutup menu">
            <XIcon size={18} aria-hidden="true" />
          </button>
        </div>
        <ul className="dialog-body" style={{ listStyle: "none" }}>
          {sheetLinks.map((n) => (
            <li key={n.href}>
              <Link href={n.href} className="item" style={{ minHeight: 52, padding: "10px 12px", borderRadius: 12 }} onClick={() => menuRef.current?.close()} aria-current={active(n.href)}>
                <span className="item-body">
                  <strong>{n.label}</strong>
                </span>
                <CaretRightIcon className="chev" size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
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
