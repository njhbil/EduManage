import Link from "next/link";
import { mainNav, secondaryNav, site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="" width={36} height={36} />
            <span>
              Edu<b>Manage</b>
            </span>
          </p>
          <p className="muted" style={{ maxWidth: "46ch" }}>
            {site.description} Disusun oleh {site.team.group}, {site.team.program}.
          </p>
        </div>
        <nav aria-label="Peta situs">
          {[...mainNav, ...secondaryNav, { href: "/privasi", label: "Privasi" }].map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
